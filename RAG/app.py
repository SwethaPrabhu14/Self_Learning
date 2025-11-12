"""
Streamlit + LangChain RAG Resume Search
Single-file Streamlit app: streamlit run streamlit_langchain_rag_resumes.py

Features:
- Upload one or more PDF files (bulk resume PDF or multiple resumes)
- Extract text per page using pdfplumber
- Heuristically split resumes into candidate records (by headings like 'Resume', 'Curriculum Vitae', 'Curriculum Vitae (CV)', 'Curriculum Vitae:')
- Extract candidate metadata (name, email, phone) with regex
- Embed chunks with Sentence-Transformers and store in a FAISS vectorstore (via langchain)
- Provide a search box to find candidates by name or ask freeform questions about a candidate
- If OPENAI_API_KEY is set in environment, answer queries using ChatOpenAI + langchain RetrievalQA; otherwise return retrieved candidate text

Notes & requirements:
- python 3.9+
- pip install -r requirements.txt

requirements.txt (suggested):
langchain
streamlit
sentence-transformers
faiss-cpu
pdfplumber
openai
pypdf
regex

Run:
streamlit run streamlit_langchain_rag_resumes.py

"""

import os
import re
import tempfile
from typing import List, Dict, Any, Tuple

import streamlit as st
import pdfplumber
import numpy as np

from sentence_transformers import SentenceTransformer

# LangChain imports (robust to different langchain versions)
try:
    from langchain.vectorstores import FAISS
except Exception:
    try:
        from langchain.vectorstores.faiss import FAISS
    except Exception:
        FAISS = None

try:
    from langchain.embeddings import SentenceTransformerEmbeddings
except Exception:
    try:
        from langchain.embeddings.sentence_transformer import SentenceTransformerEmbeddings
    except Exception:
        SentenceTransformerEmbeddings = None

try:
    from langchain.docstore.document import Document
except Exception:
    try:
        # newer versions expose Document in schema
        from langchain.schema import Document
    except Exception:
        # lightweight fallback shim so rest of app can import without crashing;
        # downstream code expects Document(page_content=..., metadata=...)
        class Document:
            def __init__(self, page_content: str, metadata: dict = None):
                self.page_content = page_content
                self.metadata = metadata or {}

# LLM (optional)
try:
    from langchain.chat_models import ChatOpenAI
    from langchain.chains import RetrievalQA
except Exception:
    ChatOpenAI = None
    RetrievalQA = None

# --- Fallback lightweight FAISS-backed vectorstore (if LangChain FAISS unavailable) ---
if FAISS is None:
    try:
        import faiss
    except Exception:
        faiss = None

    class _SimpleFAISS:
        """
        Minimal FAISS-backed vectorstore compatible with the small subset of methods
        your app uses: from_documents(...), similarity_search(query, k), as_retriever(...)
        """
        def __init__(self, index, docs, embedding, embeddings_np):
            self._index = index
            self._docs = docs
            self._embedding = embedding
            self._embeddings = embeddings_np

        @classmethod
        def from_documents(cls, documents, embedding):
            # documents: list of Document-like objects (page_content, metadata)
            texts = [getattr(d, "page_content", str(d)) for d in documents]
            embs = embedding.embed_documents(texts)
            arr = np.array(embs, dtype=np.float32)
            if faiss is None:
                raise ImportError("faiss (faiss-cpu) not available. Install with: pip install faiss-cpu")
            dim = arr.shape[1]
            index = faiss.IndexFlatL2(dim)
            index.add(arr)
            return cls(index=index, docs=documents, embedding=embedding, embeddings_np=arr)

        def similarity_search(self, query, k=4):
            qv = np.array([self._embedding.embed_query(query)], dtype=np.float32)
            D, I = self._index.search(qv, k)
            results = []
            for idx in I[0]:
                if idx < 0 or idx >= len(self._docs):
                    continue
                results.append(self._docs[int(idx)])
            return results

        def as_retriever(self, search_kwargs=None):
            search_kwargs = search_kwargs or {}
            k = search_kwargs.get("k", 4)

            class _Retriever:
                def __init__(self, vs, k):
                    self._vs = vs
                    self._k = k

                def get_relevant_documents(self, query):
                    return self._vs.similarity_search(query, k=self._k)

            return _Retriever(self, k)

    # expose same name so rest of app can call FAISS.from_documents(...)
    FAISS = _SimpleFAISS

# Clear, helpful error if FAISS unavailable
if FAISS is None:
    raise ImportError(
        "LangChain FAISS import failed. Install a LangChain version with vectorstores/FAISS "
        "or change to another vectorstore. Example: pip install --upgrade langchain"
    )

# ------------------ Utilities ------------------

EMBED_MODEL_NAME = "all-MiniLM-L6-v2"  # sentence-transformers

EMAIL_RE = re.compile(r"[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+")
PHONE_RE = re.compile(r"(\+?\d[\d\-(). ]{7,}\d)")
NAME_LINE_RE = re.compile(r"^\s*(?:Name[:\-\s]*)?([A-Z][A-Za-z]+(?:\s+[A-Z][A-Za-z]+){0,3})\s*$")

# Very simple heuristics to split bulk PDF into candidate blocks
SPLIT_KEYWORDS = [
    "curriculum vitae",
    "curriculum vitae (cv)",
    "curriculum vitae:c",
    "resume",
    "cv",
    "profile",
]


def extract_text_from_pdf(file_bytes: bytes) -> List[str]:
    """Return list of page texts."""
    texts = []
    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
        tmp.write(file_bytes)
        tmp.flush()
        tmp_path = tmp.name
    try:
        with pdfplumber.open(tmp_path) as pdf:
            for page in pdf.pages:
                text = page.extract_text() or ""
                texts.append(text)
    finally:
        try:
            os.remove(tmp_path)
        except Exception:
            pass
    return texts


def heuristic_split_pages_to_candidates(pages: List[str]) -> List[Tuple[str, Dict[str, Any]]]:
    """Try to split pages into candidate records. Returns list of (text, metadata).
    Each returned chunk is concatenation of consecutive pages until a split keyword appears.
    """
    chunks = []
    cur_pages = []
    for p in pages:
        low = (p or "").lower()
        # if page contains any split keyword and we already have content, start new
        if any(k in low for k in SPLIT_KEYWORDS) and cur_pages:
            chunks.append("\n\n".join(cur_pages))
            cur_pages = [p]
        else:
            cur_pages.append(p)
    if cur_pages:
        chunks.append("\n\n".join(cur_pages))

    # Further split large chunks by double newlines if they seem to include multiple resumes
    final_chunks = []
    for c in chunks:
        parts = re.split(r"\n\s*\n(?=[A-Z])", c)
        if len(parts) > 1:
            for part in parts:
                if len(part.strip()) > 200:
                    final_chunks.append(part)
        else:
            if len(c.strip()) > 100:
                final_chunks.append(c)

    # Attach metadata
    records = []
    for chunk in final_chunks:
        meta = extract_metadata_from_text(chunk)
        records.append((chunk, meta))
    return records


def extract_metadata_from_text(text: str) -> Dict[str, Any]:
    emails = EMAIL_RE.findall(text)
    phones = PHONE_RE.findall(text)
    # Find name: try first lines
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    name = None
    if lines:
        # Look at top 5 lines for a name-like line
        for l in lines[:6]:
            m = NAME_LINE_RE.match(l)
            if m:
                candidate = m.group(1).strip()
                # skip if line contains too many common words
                if len(candidate.split()) <= 4:
                    name = candidate
                    break
        # fallback: take first line up to 4 words
        if not name:
            first = lines[0]
            words = first.split()
            if 1 < len(words) <= 4 and words[0][0].isupper():
                name = " ".join(words[:4])

    return {
        "name": name,
        "emails": list(dict.fromkeys(emails)),
        "phones": list(dict.fromkeys(phones)),
        "short_profile": lines[0] if lines else "",
    }


def chunk_text(text: str, chunk_size: int = 600, overlap: int = 100) -> List[str]:
    words = text.split()
    chunks = []
    i = 0
    while i < len(words):
        chunk = " ".join(words[i:i + chunk_size])
        chunks.append(chunk)
        i += chunk_size - overlap
    return chunks


# ------------------ Streamlit App ------------------

st.set_page_config(page_title="RAG Resume Search (LangChain + Streamlit)", layout="wide")
st.title("RAG Resume Search — LangChain + Streamlit")

st.markdown("Upload a bulk PDF (or multiple PDFs) of resumes. The app will parse, index, and let you search candidates by name or ask questions.")

uploaded_files = st.file_uploader("Upload PDF(s)", type=["pdf"], accept_multiple_files=True)

if 'index' not in st.session_state:
    st.session_state.index = None
if 'docs' not in st.session_state:
    st.session_state.docs = []
if 'metadatas' not in st.session_state:
    st.session_state.metadatas = []

if uploaded_files:
    st.info("Processing uploaded files — this may take a short moment.")
    all_pages = []
    for up in uploaded_files:
        data = up.read()
        pages = extract_text_from_pdf(data)
        all_pages.extend(pages)

    records = heuristic_split_pages_to_candidates(all_pages)

    st.write(f"Found {len(records)} candidate-like blocks (heuristic). Scroll to inspect and adjust if needed.")

    cols = st.columns(2)
    for i, (text, meta) in enumerate(records):
        with cols[i % 2]:
            st.subheader(meta.get('name') or f'Candidate {i+1}')
            st.write("**Emails:**", meta.get('emails'))
            st.write("**Phones:**", meta.get('phones'))
            st.write(st.text_area(f"Candidate text {i+1}", value=text[:2000], height=150))

    if st.button("Index these candidates"):
        # Build embeddings and FAISS index (robust fallback)
        # Prefer LangChain wrapper if available; otherwise use sentence-transformers directly on CPU.
        embeddings = None
        if SentenceTransformerEmbeddings is not None:
            try:
                embeddings = SentenceTransformerEmbeddings(model_name=EMBED_MODEL_NAME)
            except Exception:
                embeddings = None

        if embeddings is None:
            # lightweight fallback adapter using sentence-transformers on CPU
            from sentence_transformers import SentenceTransformer as _STModel

            class _FallbackEmbeddings:
                def __init__(self, model_name=EMBED_MODEL_NAME, device: str = "cpu"):
                    # force CPU to avoid device/meta tensor issues
                    self._model = _STModel(model_name, device=device)

                def embed_documents(self, texts):
                    arr = self._model.encode(texts, show_progress_bar=False, convert_to_numpy=True)
                    return [list(map(float, x)) for x in arr]

                def embed_query(self, text):
                    v = self._model.encode([text], show_progress_bar=False, convert_to_numpy=True)[0]
                    return list(map(float, v))

            embeddings = _FallbackEmbeddings()

        if FAISS is None:
            raise ImportError("FAISS vectorstore unavailable. Install/update langchain or use another vectorstore.")

        docs: List[Document] = []
        metadatas = []
        for (text, meta) in records:
            chunks = chunk_text(text)
            for j, ch in enumerate(chunks):
                md = dict(meta)
                md.update({"chunk_index": j})
                docs.append(Document(page_content=ch, metadata=md))
                metadatas.append(md)

        # Create FAISS vectorstore via LangChain
        vectorstore = FAISS.from_documents(documents=docs, embedding=embeddings)
        st.session_state.index = vectorstore
        st.session_state.docs = docs
        st.session_state.metadatas = metadatas
        st.success("Index built and stored in session.")

# Interaction panel
st.sidebar.header("Search / Chat")
if st.session_state.index is None:
    st.sidebar.info("Index is empty. Upload and index resumes first.")
else:
    query = st.sidebar.text_input("Search name or ask about a candidate (e.g. 'Find John Doe' or 'Show skills of Jane')")
    top_k = st.sidebar.slider("Top K (retrieval)", 1, 8, 3)

    if st.sidebar.button("Run") and query.strip():
        # Simple heuristic: if query contains 'find' or 'show' + name -> treat as name search
        idx = st.session_state.index
        # Use the vectorstore's similarity search
        results = idx.similarity_search(query, k=top_k)

        st.subheader("Retrieval results")
        for r in results:
            md = r.metadata
            st.markdown("---")
            st.write("**Name (detected):**", md.get('name'))
            st.write("**Emails:**", md.get('emails'))
            st.write("**Phones:**", md.get('phones'))
            st.write(r.page_content[:1000])

        # If OpenAI key present, use LangChain RetrievalQA to answer the question using the retriever
        if os.getenv('OPENAI_API_KEY') and ChatOpenAI is not None and RetrievalQA is not None:
            st.info("Answering with LLM (OpenAI) + retrieval...")
            llm = ChatOpenAI(temperature=0, model_name="gpt-4o" if False else "gpt-4o-mini") if 'gpt-4o-mini' in ChatOpenAI.__dict__ else ChatOpenAI(temperature=0)
            # build retriever from vectorstore
            retriever = st.session_state.index.as_retriever(search_kwargs={"k": top_k})
            qa = RetrievalQA.from_chain_type(llm=llm, chain_type="stuff", retriever=retriever)
            answer = qa.run(query)
            st.subheader("LLM Answer")
            st.write(answer)
        else:
            st.info("No OPENAI_API_KEY found or LangChain ChatOpenAI unavailable — showing retrieved context only.")

st.sidebar.markdown("---")
st.sidebar.write("Tips: If automatic name extraction misses names, you can search by email or distinctive keywords (company names, skills). For production, improve splitting logic by using an LLM to segment resumes or include human-in-the-loop verification.")

st.markdown("---")
st.markdown("**Developer notes**: This demo uses heuristic splitting and sentence-transformers embeddings. For higher quality RAG: 1) normalize/clean text, 2) use an LLM to robustly split multi-resume PDFs, 3) persist vectorstore to disk or a managed DB (Milvus, Pinecone, Chroma), 4) enrich metadata with parsed skills, experience, and roles using dedicated parsers or models.")

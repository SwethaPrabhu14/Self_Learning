import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ImageIcon, Send, Check, Copy } from "lucide-react";

// For markdown support (uncomment when packages are installed)
// import ReactMarkdown from 'react-markdown';
// import remarkGfm from 'remark-gfm';

// Custom scrollbar styles
const scrollbarStyles = `
  .ai-chat-scrollbar::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  
  .ai-chat-scrollbar::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 4px;
  }
  
  .ai-chat-scrollbar::-webkit-scrollbar-thumb {
    background: #c0c0c0;
    border-radius: 4px;
  }
  
  .ai-chat-scrollbar::-webkit-scrollbar-thumb:hover {
    background: #a0a0a0;
  }

  .ai-chat-container {
    height: 500px;
    max-height: 500px;
    overflow-y: auto;
    padding-right: 8px;
    margin-bottom: 4px;
  }
`;

// Add the styles to the document
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.innerHTML = scrollbarStyles;
  document.head.appendChild(styleElement);
}

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  bot?: string;
  hasImage?: boolean;
  imageUrl?: string;
}

// Declare the global window interface to add our custom function
declare global {
  interface Window {
    copyCodeBlock: (index: number) => void;
  }
}

// Simple Markdown renderer that works without external libraries
// Replace this with ReactMarkdown when the package is installed
const MarkdownRenderer = ({ children }: { children: string }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const uniqueId = useRef(`markdown-${Math.random().toString(36).substring(2, 9)}`);
  
  // Basic processing to handle some common markdown patterns
  const processText = (text: string) => {
    // For storing code blocks and their languages
    const codeBlocks: Array<{code: string, language: string}> = [];
    
    let processedText = text;
    
    // Extract code blocks first to handle them separately
    processedText = processedText.replace(/```([\w]*)\n([\s\S]*?)```/g, (match, lang, code) => {
      const index = codeBlocks.length;
      const language = lang.trim();
      codeBlocks.push({ code, language });
      
      // Create a code block with syntax highlighting
      let processedCode = code
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      
      // Add language-specific syntax highlighting
      let highlightedCode = processedCode;
      
      if (language === 'python') {
        // Create a temporary representation by tokenizing the code
        const tokens = [];
        let currentIndex = 0;
        
        // Helper to add a token
        const addToken = (type, start, end, content) => {
          tokens.push({ type, start, end, content });
        };
        
        // First pass - identify strings to avoid highlighting color codes inside them
        const stringRegex = /("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g;
        let match;
        while ((match = stringRegex.exec(processedCode)) !== null) {
          addToken('string', match.index, match.index + match[0].length, match[0]);
        }
        
        // Second pass - identify comments
        const commentRegex = /(#.*?)$/gm;
        while ((match = commentRegex.exec(processedCode)) !== null) {
          // Check if this position is already in a string
          if (!tokens.some(t => t.start <= match.index && t.end > match.index)) {
            addToken('comment', match.index, match.index + match[0].length, match[0]);
          }
        }
        
        // Third pass - identify keywords
        const keywordsRegex = /\b(def|class|if|else|elif|for|while|return|import|from|as|try|except|finally|with|in|is|not|and|or|True|False|None)\b/g;
        while ((match = keywordsRegex.exec(processedCode)) !== null) {
          // Check if this position is already in a string or comment
          if (!tokens.some(t => t.start <= match.index && t.end > match.index)) {
            const keyword = match[0];
            if (keyword === 'def' || keyword === 'class') {
              addToken('defclass', match.index, match.index + keyword.length, keyword);
            } else {
              addToken('keyword', match.index, match.index + keyword.length, keyword);
            }
          }
        }
        
        // Fourth pass - identify function calls
        const funcRegex = /\b(\w+)(?=\s*\()/g;
        while ((match = funcRegex.exec(processedCode)) !== null) {
          // Check if this position is already in a token
          if (!tokens.some(t => t.start <= match.index && t.end > match.index)) {
            addToken('function', match.index, match.index + match[0].length, match[0]);
          }
        }
        
        // Fifth pass - identify numbers
        const numberRegex = /\b(\d+)\b/g;
        while ((match = numberRegex.exec(processedCode)) !== null) {
          // Check if this position is already in a token
          if (!tokens.some(t => t.start <= match.index && t.end > match.index)) {
            addToken('number', match.index, match.index + match[0].length, match[0]);
          }
        }
        
        // Sort tokens by start position
        tokens.sort((a, b) => a.start - b.start);
        
        // Build the highlighted code
        let result = '';
        let lastIndex = 0;
        
        for (const token of tokens) {
          // Add any text between the last token and this one
          if (token.start > lastIndex) {
            result += processedCode.substring(lastIndex, token.start);
          }
          
          // Add the highlighted token
          switch (token.type) {
            case 'string':
              result += `<span style="color: #24C285;">${token.content}</span>`;
              break;
            case 'comment':
              result += `<span style="color: #6A9955;">${token.content}</span>`;
              break;
            case 'defclass':
              result += `<span style="color: #1A85FF;">${token.content}</span>`;
              break;
            case 'keyword':
              result += `<span style="color: #CF8E6D;">${token.content}</span>`;
              break;
            case 'function':
              result += `<span style="color: #DCDCAA;">${token.content}</span>`;
              break;
            case 'number':
              result += `<span style="color: #B5CEA8;">${token.content}</span>`;
              break;
            default:
              result += token.content;
          }
          
          lastIndex = token.end;
        }
        
        // Add any remaining text
        if (lastIndex < processedCode.length) {
          result += processedCode.substring(lastIndex);
        }
        
        highlightedCode = result;
      } else if (language === 'javascript' || language === 'js') {
        // Create a temporary representation by tokenizing the code
        const tokens = [];
        let currentIndex = 0;
        
        // Helper to add a token
        const addToken = (type, start, end, content) => {
          tokens.push({ type, start, end, content });
        };
        
        // First pass - identify strings to avoid highlighting color codes inside them
        const stringRegex = /(["'`])(?:\\.|(?!\1)[^\\])*\1/g;
        let match;
        while ((match = stringRegex.exec(processedCode)) !== null) {
          addToken('string', match.index, match.index + match[0].length, match[0]);
        }
        
        // Second pass - identify comments
        const commentRegex = /(\/\/.*?)$|\/\*([\s\S]*?)\*\//gm;
        while ((match = commentRegex.exec(processedCode)) !== null) {
          // Check if this position is already in a string
          if (!tokens.some(t => t.start <= match.index && t.end > match.index)) {
            addToken('comment', match.index, match.index + match[0].length, match[0]);
          }
        }
        
        // Third pass - identify keywords
        const keywordsRegex = /\b(function|class|var|let|const|return|if|else|for|while|do|switch|case|break|continue|new|this|extends|import|export|from|try|catch|finally|throw|async|await|typeof|instanceof)\b/g;
        while ((match = keywordsRegex.exec(processedCode)) !== null) {
          // Check if this position is already in a string or comment
          if (!tokens.some(t => t.start <= match.index && t.end > match.index)) {
            const keyword = match[0];
            if (keyword === 'function' || keyword === 'class') {
              addToken('defclass', match.index, match.index + keyword.length, keyword);
            } else {
              addToken('keyword', match.index, match.index + keyword.length, keyword);
            }
          }
        }
        
        // Fourth pass - identify function calls
        const funcRegex = /\b(\w+)(?=\s*\()/g;
        while ((match = funcRegex.exec(processedCode)) !== null) {
          // Check if this position is already in a token
          if (!tokens.some(t => t.start <= match.index && t.end > match.index)) {
            addToken('function', match.index, match.index + match[0].length, match[0]);
          }
        }
        
        // Fifth pass - identify numbers
        const numberRegex = /\b(\d+)\b/g;
        while ((match = numberRegex.exec(processedCode)) !== null) {
          // Check if this position is already in a token
          if (!tokens.some(t => t.start <= match.index && t.end > match.index)) {
            addToken('number', match.index, match.index + match[0].length, match[0]);
          }
        }
        
        // Sort tokens by start position
        tokens.sort((a, b) => a.start - b.start);
        
        // Build the highlighted code
        let result = '';
        let lastIndex = 0;
        
        for (const token of tokens) {
          // Add any text between the last token and this one
          if (token.start > lastIndex) {
            result += processedCode.substring(lastIndex, token.start);
          }
          
          // Add the highlighted token
          switch (token.type) {
            case 'string':
              result += `<span style="color: #24C285;">${token.content}</span>`;
              break;
            case 'comment':
              result += `<span style="color: #6A9955;">${token.content}</span>`;
              break;
            case 'defclass':
              result += `<span style="color: #1A85FF;">${token.content}</span>`;
              break;
            case 'keyword':
              result += `<span style="color: #CF8E6D;">${token.content}</span>`;
              break;
            case 'function':
              result += `<span style="color: #DCDCAA;">${token.content}</span>`;
              break;
            case 'number':
              result += `<span style="color: #B5CEA8;">${token.content}</span>`;
              break;
            default:
              result += token.content;
          }
          
          lastIndex = token.end;
        }
        
        // Add any remaining text
        if (lastIndex < processedCode.length) {
          result += processedCode.substring(lastIndex);
        }
        
        highlightedCode = result;
      }
      
      const displayLang = language || 'plaintext';
      const isCopied = copiedIndex === index;
      
      return `
        <div class="relative my-4 rounded-md overflow-hidden" id="${uniqueId.current}-block-${index}">
          <div class="flex justify-between items-center bg-[#1E1E1E] text-white px-4 py-2 text-xs">
            <div class="font-mono">${displayLang}</div>
            <button 
              class="copy-code-btn bg-transparent border-none text-gray-400 hover:text-white focus:outline-none flex items-center gap-1 cursor-pointer"
              data-code="${encodeURIComponent(code)}"
              data-index="${index}"
              id="${uniqueId.current}-btn-${index}"
            >
              ${isCopied ? 
                '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg><span>Copied!</span>' : 
                '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg><span>Copy</span>'
              }
            </button>
          </div>
          <pre class="bg-[#1E1E1E] text-white p-4 m-0 overflow-x-auto font-mono text-sm"><code>${highlightedCode}</code></pre>
        </div>
      `;
    });
    
    // Handle inline code with single backtick
    processedText = processedText.replace(/`([^`]+)`/g, '<code class="bg-gray-200 dark:bg-gray-700 px-1 py-0.5 rounded text-sm">$1</code>');
    
    // Handle headers
    processedText = processedText.replace(/^### (.*$)/gm, '<h3 class="text-lg font-bold mt-4 mb-2">$1</h3>');
    processedText = processedText.replace(/^## (.*$)/gm, '<h2 class="text-xl font-bold mt-4 mb-2">$1</h2>');
    processedText = processedText.replace(/^# (.*$)/gm, '<h1 class="text-2xl font-bold mt-4 mb-2">$1</h1>');
    
    // Handle bold
    processedText = processedText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // Handle italic
    processedText = processedText.replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    // Handle links
    processedText = processedText.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">$1</a>');
    
    // Handle lists
    processedText = processedText.replace(/^\s*[\-\*]\s+(.*$)/gm, '<li class="ml-4">$1</li>');
    processedText = processedText.replace(/^\s*\d+\.\s+(.*$)/gm, '<li class="ml-4 list-decimal">$1</li>');
    
    // Handle paragraphs
    processedText = processedText.replace(/\n\n/g, '</p><p class="my-2">');
    
    return processedText;
  };

  // Process the markdown text
  const html = processText(children);
  
  // Script to handle copy buttons
  const scriptContent = `
    document.querySelectorAll('#${uniqueId.current} .copy-code-btn').forEach(button => {
      button.addEventListener('click', function() {
        const code = this.getAttribute('data-code');
        if (code) {
          navigator.clipboard.writeText(decodeURIComponent(code));
          
          // Update button text/icon
          const originalHtml = this.innerHTML;
          this.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg><span>Copied!</span>';
          
          // Revert after 2 seconds
          setTimeout(() => {
            this.innerHTML = originalHtml;
          }, 2000);
        }
      });
    });
  `;
  
  // Apply the script after rendering
  useEffect(() => {
    const script = document.createElement('script');
    script.textContent = scriptContent;
    document.getElementById(uniqueId.current)?.appendChild(script);
    
    return () => {
      document.getElementById(uniqueId.current)?.removeChild(script);
    };
  }, [scriptContent]);
  
  return (
    <div id={uniqueId.current} className="prose prose-sm dark:prose-invert max-w-none">
      <div dangerouslySetInnerHTML={{ __html: `<p>${html}</p>` }} />
    </div>
  );
};

// API keys
const LLAMA_API_KEY = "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";
const DEEPSEEK_API_KEY = "sk-3bd522d602884865a42ceb1b14a03d09";
const QWEN_API_KEY = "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";
const GROK_API_KEY = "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";

const AILearningAssistant = () => {
  const [activeTab, setActiveTab] = useState("llama");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "## How can I assist with your learning today?\nAsk me anything or upload an image for analysis.\n\n```python\n# Example: Check if a string is a palindrome\ndef is_palindrome(s):\n    # Remove spaces and convert to lowercase\n    s = s.replace(\" \", \"\").lower()\n    return s == s[::-1]\n\n# Example usage\ntext = \"A man a plan a canal Panama\"\nif is_palindrome(text):\n    print(\"It's a palindrome!\")\nelse:\n    print(\"Not a palindrome.\")\n```",
      bot: "llama"
    }
  ]);
  const [isThinking, setIsThinking] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSendMessage = async () => {
    if (!input.trim() && !selectedImage) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      bot: activeTab,
      hasImage: !!selectedImage,
      imageUrl: selectedImage || undefined
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    
    // Simulate AI thinking
    setIsThinking(true);
    
    if (activeTab === "llama") {
      try {
        // Prepare conversation history for Llama 4 Maverick
        const conversationHistory = [
          // Add system message for more precise responses
          {
            role: "system",
            content: "You are a precise, knowledgeable AI learning assistant. Provide concise, accurate responses without unnecessary explanations. Focus on delivering factual information directly and efficiently. Format your responses using Markdown for better readability. Use bullet points, headings, code blocks, and other markdown features to structure your content effectively. When including code examples, always specify the language after the opening triple backticks (e.g. ```python) to enable proper syntax highlighting."
          },
          // Map existing messages
          ...messages
            .filter(msg => msg.bot === "llama")
            .map(msg => {
              if (msg.role === "assistant" || !msg.hasImage) {
                return {
                  role: msg.role,
                  content: [{ type: "text", text: msg.content }]
                };
              } else {
                // For user messages with images
                const content: any[] = [];
                if (msg.content.trim()) {
                  content.push({ type: "text", text: msg.content });
                }
                if (msg.imageUrl) {
                  content.push({
                    type: "image_url",
                    image_url: { url: msg.imageUrl }
                  });
                }
                return { role: msg.role, content };
              }
            })
        ];

        // Add the current user message
        const currentContent: any[] = [];
        if (input.trim()) {
          currentContent.push({ type: "text", text: input });
        }
        if (selectedImage) {
          currentContent.push({
            type: "image_url",
            image_url: { url: selectedImage }
          });
        }
        
        conversationHistory.push({
          role: "user",
          content: currentContent
        });
        
        // Make API call to OpenRouter for Llama 4 Maverick
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${LLAMA_API_KEY}`,
            "HTTP-Referer": window.location.origin,
            "X-Title": "Learning Dashboard",
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            "model": "meta-llama/llama-4-maverick",
            "messages": conversationHistory,
            "temperature": 0.2,
            "max_tokens": 800,
            "top_p": 0.9,
            "frequency_penalty": 0.1,
            "presence_penalty": 0.1
          })
        });
        
        if (!response.ok) {
          throw new Error(`API responded with status: ${response.status}`);
        }
        
        const data = await response.json();
        const llamaResponse = data.choices[0].message.content;
        
        // Add assistant message from Llama 4
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: llamaResponse,
          bot: "llama"
        };
        
        setMessages((prev) => [...prev, assistantMessage]);
        // Clear the selected image after sending
        setSelectedImage(null);
      } catch (error) {
        console.error("Error with Llama 4 API:", error);
        
        // More precise error message based on error type
        let errorMessage = "I'm sorry, I encountered an issue processing your request.";
        
        if (error instanceof Error) {
          if (error.message.includes("status: 429")) {
            errorMessage = "Rate limit exceeded. Please try again in a moment.";
          } else if (error.message.includes("status: 401") || error.message.includes("status: 403")) {
            errorMessage = "Authentication error. Please check API configuration.";
          } else if (error.message.includes("status: 5")) {
            errorMessage = "Server error. The AI service is currently unavailable.";
          } else if (error.message.includes("Failed to fetch") || error.message.includes("Network")) {
            errorMessage = "Network error. Please check your internet connection.";
          }
        }
        
        // Fallback response with more precise error message
        const fallbackMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: errorMessage,
          bot: "llama"
        };
        
        setMessages((prev) => [...prev, fallbackMessage]);
      } finally {
        setIsThinking(false);
      }
    } else if (activeTab === "deepseek") {
      try {
        // Prepare conversation history for DeepSeek
        const conversationHistory = [
          // Add system message for precise responses
          {
            role: "system",
            content: "You are a precise AI assistant specialized in mathematics and technical subjects. Provide concise, accurate responses focused on problem-solving. Use mathematical notation where appropriate and explain complex concepts clearly but briefly. Format your responses using Markdown, particularly code blocks for equations and examples. Use headings, bullet points, and other markdown features to organize your explanations. Always specify the language after the opening triple backticks (e.g. ```python) to enable proper syntax highlighting."
          }
        ];
        
        // Add previous messages
        messages
          .filter(msg => msg.bot === "deepseek")
          .forEach(msg => {
            conversationHistory.push({
              role: msg.role,
              content: msg.content
            });
          });
        
        // Add current user message
        conversationHistory.push({
          role: "user",
          content: input
        });
        
        // Make API call to DeepSeek
        const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${DEEPSEEK_API_KEY}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            "model": "deepseek-chat",
            "messages": conversationHistory,
            "temperature": 0.3,
            "max_tokens": 1000
          })
        });
        
        if (!response.ok) {
          throw new Error(`DeepSeek API responded with status: ${response.status}`);
        }
        
        const data = await response.json();
        const deepseekResponse = data.choices[0].message.content;
        
        // Add assistant message from DeepSeek
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: deepseekResponse,
          bot: "deepseek"
        };
        
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (error) {
        console.error("Error with DeepSeek API:", error);
        
        // Error message based on error type
        let errorMessage = "I'm sorry, I encountered an issue processing your request.";
        
        if (error instanceof Error) {
          if (error.message.includes("status: 429")) {
            errorMessage = "Rate limit exceeded. Please try again in a moment.";
          } else if (error.message.includes("status: 401") || error.message.includes("status: 403")) {
            errorMessage = "Authentication error with DeepSeek API.";
          } else if (error.message.includes("status: 5")) {
            errorMessage = "DeepSeek server error. The service is currently unavailable.";
          }
        }
        
        // Fallback response
        const fallbackMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: errorMessage,
          bot: "deepseek"
        };
        
        setMessages((prev) => [...prev, fallbackMessage]);
      } finally {
        setIsThinking(false);
      }
    } else if (activeTab === "qwen") {
      try {
        // Prepare conversation history for Qwen 3
        const conversationHistory = [
          // Add system message for precise responses
          {
            role: "system",
            content: "You are a highly efficient coding assistant powered by Qwen 3. Provide precise, accurate, and concise responses. For programming questions, give clear examples with minimal explanations. Focus on delivering high-quality, actionable code with best practices. Format all code examples in Markdown code blocks with appropriate language tags (e.g. ```python). Use markdown formatting for your entire response, including headings, lists, and emphasis where appropriate. Always specify the language after triple backticks to enable proper syntax highlighting."
          }
        ];
        
        // Add previous messages
        messages
          .filter(msg => msg.bot === "qwen")
          .forEach(msg => {
            conversationHistory.push({
              role: msg.role,
              content: msg.content
            });
          });
        
        // Add current user message
        conversationHistory.push({
          role: "user",
          content: input
        });
        
        // Make API call to OpenRouter for Qwen 3
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${QWEN_API_KEY}`,
            "HTTP-Referer": window.location.origin,
            "X-Title": "Learning Dashboard",
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            "model": "qwen/qwen3-30b-a3b",
            "messages": conversationHistory,
            "temperature": 0.2,
            "max_tokens": 1000,
            "top_p": 0.9,
            "frequency_penalty": 0.1
          })
        });
        
        if (!response.ok) {
          throw new Error(`Qwen API responded with status: ${response.status}`);
        }
        
        const data = await response.json();
        const qwenResponse = data.choices[0].message.content;
        
        // Add assistant message from Qwen
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: qwenResponse,
          bot: "qwen"
        };
        
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (error) {
        console.error("Error with Qwen API:", error);
        
        // Error message based on error type
        let errorMessage = "I'm sorry, I encountered an issue processing your request.";
        
        if (error instanceof Error) {
          if (error.message.includes("status: 429")) {
            errorMessage = "Rate limit exceeded. Please try again in a moment.";
          } else if (error.message.includes("status: 401") || error.message.includes("status: 403")) {
            errorMessage = "Authentication error with Qwen API.";
          } else if (error.message.includes("status: 5")) {
            errorMessage = "Qwen server error. The service is currently unavailable.";
          }
        }
        
        // Fallback response
        const fallbackMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: errorMessage,
          bot: "qwen"
        };
        
        setMessages((prev) => [...prev, fallbackMessage]);
      } finally {
        setIsThinking(false);
      }
    } else if (activeTab === "grok") {
      try {
        // Prepare conversation history for Grok 3 Mini Beta
        const conversationHistory = [
          // Add system message for precise responses
          {
            role: "system",
            content: "You are Grok, an AI assistant by xAI with a precise, direct communication style. Provide concise explanations of complex concepts in simple terms. Balance technical accuracy with accessibility. Offer clear, direct answers without unnecessary elaboration. Format your responses using Markdown for better readability, including headings, lists, and code blocks where appropriate. Use bold or italic text to highlight key terms. When including code examples, always specify the language after triple backticks (e.g. ```python) to enable proper syntax highlighting."
          }
        ];
        
        // Add previous messages
        messages
          .filter(msg => msg.bot === "grok")
          .forEach(msg => {
            conversationHistory.push({
              role: msg.role,
              content: msg.content
            });
          });
        
        // Add current user message
        conversationHistory.push({
          role: "user",
          content: input
        });
        
        // Make API call to OpenRouter for Grok 3 Mini Beta
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${GROK_API_KEY}`,
            "HTTP-Referer": window.location.origin,
            "X-Title": "Learning Dashboard",
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            "model": "x-ai/grok-3-mini-beta",
            "messages": conversationHistory,
            "temperature": 0.1,
            "max_tokens": 800,
            "top_p": 0.9,
            "frequency_penalty": 0.2,
            "presence_penalty": 0.1
          })
        });
        
        if (!response.ok) {
          throw new Error(`Grok API responded with status: ${response.status}`);
        }
        
        const data = await response.json();
        const grokResponse = data.choices[0].message.content;
        
        // Add assistant message from Grok
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: grokResponse,
          bot: "grok"
        };
        
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (error) {
        console.error("Error with Grok API:", error);
        
        // Error message based on error type
        let errorMessage = "I'm sorry, I encountered an issue processing your request.";
        
        if (error instanceof Error) {
          if (error.message.includes("status: 429")) {
            errorMessage = "Rate limit exceeded. Please try again in a moment.";
          } else if (error.message.includes("status: 401") || error.message.includes("status: 403")) {
            errorMessage = "Authentication error with Grok API.";
          } else if (error.message.includes("status: 5")) {
            errorMessage = "Grok server error. The service is currently unavailable.";
          }
        }
        
        // Fallback response
        const fallbackMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: errorMessage,
          bot: "grok"
        };
        
        setMessages((prev) => [...prev, fallbackMessage]);
      } finally {
        setIsThinking(false);
      }
    }
  };

  const getBotName = (botType: string) => {
    switch (botType) {
      case "llama": return "Llama 4";
      case "deepseek": return "DeepSeek R3";
      case "qwen": return "Qwen 3";
      case "grok": return "Grok 3";
      default: return "AI Assistant";
    }
  };

  // Handle tab change and update initial message if needed
  const handleTabChange = (value: string) => {
    setActiveTab(value);
    
    // If there are no messages for the selected tab, add an initial message
    const hasMessages = messages.some(msg => msg.bot === value);
    if (!hasMessages) {
      let initialContent = "## How can I assist with your learning today?\nAsk me anything or upload an image for analysis.\n\n```python\n# Example: Check if a string is a palindrome\ndef is_palindrome(s):\n    # Remove spaces and convert to lowercase\n    s = s.replace(\" \", \"\").lower()\n    return s == s[::-1]\n\n# Example usage\ntext = \"A man a plan a canal Panama\"\nif is_palindrome(text):\n    print(\"It's a palindrome!\")\nelse:\n    print(\"Not a palindrome.\")\n```";
      
      if (value === "deepseek") {
        initialContent = "## Welcome to DeepSeek R3\n\nI'm specialized in mathematics and technical topics. How can I help you solve problems today?\n\n* Mathematical equations\n* Technical concepts\n* Problem-solving techniques\n\n```python\n# Example: Computing factorial\ndef factorial(n):\n    if n == 0 or n == 1:\n        return 1\n    else:\n        return n * factorial(n-1)\n```";
      } else if (value === "qwen") {
        initialContent = "## Qwen 3 Coding Assistant\n\nReady to assist with coding and programming questions. How can I help you build something great today?\n\n```python\n# Example of a simple Python function\ndef greet(name):\n    return f\"Hello, {name}!\"\n\n# Call the function\nresult = greet(\"developer\")\nprint(result)  # Output: Hello, developer!\n```";
      } else if (value === "grok") {
        initialContent = "## Welcome to Grok 3\n\nI'm designed to **explain complex concepts** simply and directly. What would you like me to explain?\n\n1. Science concepts\n2. Technology explanations\n3. Historical contexts\n\n```javascript\n// Example: A simple JavaScript function\nfunction calculateArea(radius) {\n    return Math.PI * radius * radius;\n}\n\nconst area = calculateArea(5);\nconsole.log(`The area is ${area.toFixed(2)} square units`);\n```";
      }
      
      const initialMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content: initialContent,
        bot: value
      };
      setMessages(prev => [...prev, initialMessage]);
    }
  };

  return (
    <Card className="h-full flex flex-col min-h-[600px]">
      <CardHeader className="pb-2">
        <CardTitle>AI Learning Assistant</CardTitle>
        <Tabs defaultValue="llama" value={activeTab} onValueChange={handleTabChange}>
          <TabsList className="grid grid-cols-4">
            <TabsTrigger value="llama">
              Llama 4
            </TabsTrigger>
            <TabsTrigger value="deepseek">DeepSeek R3</TabsTrigger>
            <TabsTrigger value="qwen">Qwen 3</TabsTrigger>
            <TabsTrigger value="grok">Grok 3</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow pt-2 pb-2">
        <div ref={chatContainerRef} className="ai-chat-container ai-chat-scrollbar flex-grow">
          <div className="space-y-4">
            {messages
              .filter(msg => !msg.bot || msg.bot === activeTab)
              .map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted px-4 py-3"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="text-xs font-medium mb-2 text-muted-foreground">
                        {getBotName(message.bot || "llama")}
                      </div>
                    )}
                    {message.role === "assistant" ? (
                      <MarkdownRenderer>{message.content}</MarkdownRenderer>
                    ) : (
                      <div className="text-sm">{message.content}</div>
                    )}
                    {message.hasImage && message.imageUrl && (
                      <div className="mt-2 rounded overflow-hidden">
                        <img 
                          src={message.imageUrl} 
                          alt="User uploaded" 
                          className="max-h-40 max-w-full object-contain"
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            
            {isThinking && (
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-lg p-3 bg-muted px-4 py-3">
                  <div className="text-xs font-medium mb-2 text-muted-foreground">
                    {getBotName(activeTab)}
                  </div>
                  <div className="flex items-center space-x-2 py-2">
                    <div className="h-2 w-2 bg-muted-foreground/60 rounded-full animate-pulse"></div>
                    <div className="h-2 w-2 bg-muted-foreground/60 rounded-full animate-pulse delay-150"></div>
                    <div className="h-2 w-2 bg-muted-foreground/60 rounded-full animate-pulse delay-300"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {selectedImage && (
          <div className="mb-2 p-2 border rounded-lg flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded overflow-hidden mr-2">
                <img src={selectedImage} alt="Selected" className="w-full h-full object-cover" />
              </div>
              <span className="text-sm">Image selected</span>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setSelectedImage(null)}
              className="h-8 w-8 p-0"
            >
              ✕
            </Button>
          </div>
        )}
        
        <div className="flex gap-2 mt-auto">
          <Input
            placeholder={`Ask ${getBotName(activeTab)} a question...`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            disabled={isThinking}
            className="py-2"
          />
          {activeTab === "llama" && (
            <>
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                disabled={isThinking}
              />
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => fileInputRef.current?.click()}
                disabled={isThinking}
                title="Upload an image"
              >
                <ImageIcon className="h-4 w-4" />
              </Button>
            </>
          )}
          <Button onClick={handleSendMessage} disabled={isThinking}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default AILearningAssistant;
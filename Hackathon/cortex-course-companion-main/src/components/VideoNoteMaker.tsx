import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FileText, Download, AlertCircle, Save } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { supabase } from "@/integrations/supabase/client";

// Custom scrollbar styles
const scrollbarStyles = `
  .custom-scrollbar::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  
  .custom-scrollbar::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 4px;
  }
  
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: #c0c0c0;
    border-radius: 4px;
  }
  
  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: #a0a0a0;
  }
`;

// Add the styles to the document
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.innerHTML = scrollbarStyles;
  document.head.appendChild(styleElement);
}

// YouTube API key
const API_KEY = "AIzaSyB5DqQd9pKjjNlKwBMx2iC-aiCHJAcPDJ0";

// DeepSeek API key 
const DEEPSEEK_API_KEY = "sk-3bd522d602884865a42ceb1b14a03d09";

// Predefined explanations for common topics
const conceptExplanations: Record<string, string> = {
  // Web Development
  "html": `HTML (HyperText Markup Language) is the standard markup language for documents designed to be displayed in a web browser. It defines the structure and content of web pages.

Key aspects of HTML:
- Uses tags like <div>, <p>, <h1> to define elements
- Provides semantic meaning to content with tags like <article>, <nav>, <header>
- Forms the foundation that CSS and JavaScript build upon
- HTML5 introduced new semantic elements, multimedia support, and APIs`,

  "css": `CSS (Cascading Style Sheets) is a style sheet language used for describing the presentation of a document written in HTML.

Key aspects of CSS:
- Controls layout, colors, fonts, spacing, and responsiveness
- Uses selectors to target HTML elements
- Supports cascading, inheritance, and specificity rules
- Modern CSS includes Flexbox and Grid for advanced layouts
- CSS animations and transitions enable interactive effects without JavaScript`,
  
  "javascript": `JavaScript is a programming language that enables interactive web pages and is an essential part of web applications.

Key aspects of JavaScript:
- Runs in the browser to create dynamic content
- Can manipulate the DOM (Document Object Model)
- Supports event-driven programming for user interactions
- Modern JavaScript (ES6+) includes features like arrow functions, promises, and classes
- Asynchronous capabilities allow for API calls without blocking the main thread`,
  
  "react": `React is a JavaScript library for building user interfaces, particularly single-page applications.

Key aspects of React:
- Component-based architecture for reusable UI elements
- Uses a virtual DOM for efficient rendering
- Implements unidirectional data flow
- Hooks enable state and lifecycle features in functional components
- JSX allows for combining markup and JavaScript logic`,
  
  "api": `API (Application Programming Interface) allows different software applications to communicate with each other.

Key aspects of APIs:
- RESTful APIs organize resources into endpoints that respond to HTTP methods
- JSON and XML are common data formats for API responses
- Authentication mechanisms protect API resources
- API documentation is crucial for developers to understand endpoints and parameters
- Rate limiting and caching optimize API performance`,

  // Programming concepts  
  "python": `Python is a high-level, interpreted programming language known for its readability and versatility.

Key aspects of Python:
- Simple, readable syntax with significant whitespace
- Dynamically typed with automatic memory management
- Extensive standard library and third-party packages
- Supports multiple programming paradigms (object-oriented, functional, procedural)
- Popular for data science, machine learning, web development, and automation`,

  "algorithms": `Algorithms are step-by-step procedures for solving problems or accomplishing tasks in programming.

Key aspects of algorithms:
- Time complexity measures how runtime grows as input size increases
- Space complexity measures memory usage
- Common algorithms include sorting (quicksort, mergesort), searching (binary search), and graph algorithms
- Algorithm design patterns help solve common problems efficiently
- Optimization balances time complexity, space complexity, and code readability`,

  // Data science
  "machine learning": `Machine Learning is a field of AI that enables systems to learn from data and improve from experience.

Key aspects of Machine Learning:
- Supervised learning uses labeled data to make predictions
- Unsupervised learning identifies patterns in unlabeled data
- Model training involves optimizing parameters to minimize error
- Feature engineering transforms raw data into useful inputs
- Model evaluation uses metrics like accuracy, precision, and recall`,

  "data analysis": `Data Analysis is the process of inspecting, cleaning, transforming, and modeling data to discover useful information.

Key aspects of Data Analysis:
- Data cleaning handles missing values, outliers, and inconsistencies
- Exploratory analysis uses visualization and statistics to understand data
- Statistical methods test hypotheses and quantify relationships
- Data visualization communicates findings effectively
- Domain knowledge guides analysis and interpretation of results`,

  // Cybersecurity
  "cybersecurity": `Cybersecurity involves protecting systems, networks, and programs from digital attacks.

Key aspects of Cybersecurity:
- Threat identification recognizes potential vulnerabilities and attack vectors
- Authentication and authorization control access to systems
- Encryption protects data confidentiality
- Incident response plans address security breaches
- Security frameworks provide structured approaches to protection`,

  // Blockchain
  "blockchain": `Blockchain is a distributed ledger technology that records transactions across multiple computers.

Key aspects of Blockchain:
- Decentralized structure eliminates the need for central authorities
- Cryptographic validation ensures transaction security
- Immutable records cannot be altered once added to the chain
- Smart contracts automate agreements without intermediaries
- Consensus mechanisms like Proof of Work and Proof of Stake validate transactions`
};

// Function to identify topics in text
function identifyTopics(text: string): string[] {
  const topics = Object.keys(conceptExplanations);
  return topics.filter(topic => 
    new RegExp(`\\b${topic}\\b`, 'i').test(text)
  );
}

// Function to generate an educational explanation based on identified topics
function generateExplanation(title: string, description: string, tags: string[] = []): string {
  // Identify topics from various sources
  const titleTopics = identifyTopics(title.toLowerCase());
  const descriptionTopics = identifyTopics(description.toLowerCase());
  const tagTopics = tags.filter(tag => 
    Object.keys(conceptExplanations).some(topic => 
      tag.toLowerCase().includes(topic.toLowerCase())
    )
  );
  
  // Combine all identified topics, remove duplicates
  const allTopics = [...new Set([...titleTopics, ...descriptionTopics, ...tagTopics])];
  
  // If no predefined topics are found, provide a generic explanation
  if (allTopics.length === 0) {
    return generateGenericExplanation(title, description, tags);
  }
  
  // Generate explanations for the identified topics
  let result = `# Video Notes: ${title}\n\n`;
  result += `## Key Concepts Explained\n\n`;
  
  allTopics.forEach(topic => {
    const matchedTopic = Object.keys(conceptExplanations).find(key => 
      topic.toLowerCase().includes(key.toLowerCase())
    );
    
    if (matchedTopic) {
      result += `### ${matchedTopic.charAt(0).toUpperCase() + matchedTopic.slice(1)}\n`;
      result += conceptExplanations[matchedTopic] + "\n\n";
    }
  });
  
  // Add related concepts
  const relatedTopics = Object.keys(conceptExplanations)
    .filter(topic => !allTopics.includes(topic))
    .filter(topic => {
      // Find topics that might be related to our main topics
      return allTopics.some(mainTopic => {
        if (mainTopic === "html" || mainTopic === "css") return topic === "javascript";
        if (mainTopic === "javascript") return topic === "react" || topic === "api";
        if (mainTopic === "python") return topic === "data analysis" || topic === "machine learning";
        if (mainTopic === "machine learning") return topic === "python" || topic === "data analysis";
        return false;
      });
    })
    .slice(0, 2);  // Limit to 2 related topics
  
  if (relatedTopics.length > 0) {
    result += `## Related Concepts\n\n`;
    relatedTopics.forEach(topic => {
      result += `### ${topic.charAt(0).toUpperCase() + topic.slice(1)}\n`;
      result += conceptExplanations[topic] + "\n\n";
    });
  }
  
  // Add practical applications
  result += `## Practical Applications\n\n`;
  if (allTopics.includes("html") || allTopics.includes("css") || allTopics.includes("javascript")) {
    result += `- Build responsive websites that work across different devices\n`;
    result += `- Create interactive web applications with user interfaces\n`;
    result += `- Develop single-page applications for modern web experiences\n`;
  } else if (allTopics.includes("python") || allTopics.includes("data analysis") || allTopics.includes("machine learning")) {
    result += `- Analyze datasets to extract meaningful insights\n`;
    result += `- Build predictive models to forecast future trends\n`;
    result += `- Automate repetitive tasks using scripts\n`;
  } else {
    result += `- Apply these concepts in real-world projects\n`;
    result += `- Solve complex problems in your domain\n`;
    result += `- Stay updated with evolving industry standards\n`;
  }
  
  // Add learning resources
  result += `\n## Further Learning Resources\n\n`;
  if (allTopics.includes("html") || allTopics.includes("css") || allTopics.includes("javascript")) {
    result += `- MDN Web Docs: https://developer.mozilla.org\n`;
    result += `- freeCodeCamp: https://www.freecodecamp.org\n`;
    result += `- CSS-Tricks: https://css-tricks.com\n`;
  } else if (allTopics.includes("python") || allTopics.includes("data analysis") || allTopics.includes("machine learning")) {
    result += `- Python.org: https://www.python.org/doc/\n`;
    result += `- Kaggle: https://www.kaggle.com/learn\n`;
    result += `- Towards Data Science: https://towardsdatascience.com\n`;
  } else {
    result += `- Online documentation and tutorials\n`;
    result += `- Practice platforms relevant to this topic\n`;
    result += `- Community forums for questions and discussions\n`;
  }
  
  return result;
}

// Generate generic explanation when no specific topics are identified
function generateGenericExplanation(title: string, description: string, tags: string[] = []): string {
  const titleWords = title.toLowerCase().split(' ');
  const isHowTo = title.toLowerCase().includes('how to');
  const isTutorial = title.toLowerCase().includes('tutorial');
  const isIntro = titleWords.some(word => ['introduction', 'intro', 'basics', 'fundamentals'].includes(word));
  
  let result = `# Video Notes: ${title}\n\n`;
  
  if (isHowTo) {
    result += `## Step-by-Step Process\n\n`;
    result += `This video demonstrates a practical guide on ${title.replace('How to', '').trim()}. Here's a breakdown of the key steps:\n\n`;
    result += `1. Understanding the prerequisites and setting up the environment\n`;
    result += `2. Breaking down the problem into manageable components\n`;
    result += `3. Implementing the solution with best practices\n`;
    result += `4. Testing and troubleshooting common issues\n`;
    result += `5. Optimizing the solution for better performance\n\n`;
  } else if (isTutorial) {
    result += `## Tutorial Overview\n\n`;
    result += `This tutorial covers comprehensive information about ${title.replace('Tutorial', '').trim()}. Key educational points include:\n\n`;
    result += `- Core concepts and terminology essential for understanding\n`;
    result += `- Practical examples that demonstrate real-world application\n`;
    result += `- Common challenges and their solutions\n`;
    result += `- Best practices recommended by industry experts\n\n`;
  } else if (isIntro) {
    result += `## Fundamental Concepts\n\n`;
    result += `This introductory video explains the foundational aspects of ${titleWords.filter(word => !['introduction', 'intro', 'to', 'the', 'basics', 'fundamentals'].includes(word)).join(' ')}. Key takeaways include:\n\n`;
    result += `- Basic principles and underlying theory\n`;
    result += `- Historical context and evolution of the subject\n`;
    result += `- Current state of the technology/field\n`;
    result += `- Entry points for beginners to start learning\n\n`;
  } else {
    result += `## Key Concepts Covered\n\n`;
    result += `This video explores important aspects of ${title}. Main points include:\n\n`;
    result += `- Theoretical foundation and core principles\n`;
    result += `- Practical implementation and techniques\n`;
    result += `- Advantages and limitations in different contexts\n`;
    result += `- Modern approaches and evolving standards\n\n`;
  }
  
  // Add common topics based on tags
  if (tags.length > 0) {
    result += `## Topic Analysis\n\n`;
    tags.forEach((tag, index) => {
      result += `### ${tag}\n`;
      result += `The video covers important aspects of ${tag}, including conceptual understanding, practical applications, and advanced techniques. Understanding ${tag} allows you to ${['build better solutions', 'solve complex problems', 'implement efficient systems'][index % 3]} in real-world scenarios.\n\n`;
    });
  }
  
  // Add practical applications
  result += `## Practical Applications\n\n`;
  result += `- Apply these concepts in real-world projects\n`;
  result += `- Solve domain-specific problems efficiently\n`;
  result += `- Stay current with industry best practices\n\n`;
  
  // Add learning resources
  result += `## Further Learning Resources\n\n`;
  result += `- Official documentation and guides\n`;
  result += `- Community forums and discussion groups\n`;
  result += `- Practice platforms and exercises\n`;
  result += `- Advanced tutorials for deeper understanding\n`;
  
  return result;
}

// Function to call DeepSeek API with video title
async function callDeepSeekAPI(videoTitle: string): Promise<string> {
  const apiUrl = "https://api.deepseek.com/v1/chat/completions";
  
  const prompt = `Generate concise educational notes for: "${videoTitle}". 
  Create exactly 5 key points about this topic. Be direct and informative.
  
  # ${videoTitle}
  
  ## Key Points:
  1. [Definition and explanation]
  2. [Examples or applications]
  3. [Technical details]
  4. [Best practices]
  5. [Common challenges]`;
  
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15-second timeout
    
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.3, // Lower temperature for faster, more deterministic responses
        max_tokens: 800, // Reduced from 1000
        top_p: 0.95,
        presence_penalty: 0,
        frequency_penalty: 0
      }),
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`API call failed with status: ${response.status}`);
    }
    
    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    if (error.name === 'AbortError') {
      console.error("DeepSeek API call timed out");
      throw new Error("API request timed out. Please try again.");
    }
    console.error("DeepSeek API call failed:", error);
    throw error;
  }
}

const VideoNoteMaker = ({ videoId }: { videoId: string | null }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [notes, setNotes] = useState<string>("");
  const [videoData, setVideoData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [storageMode, setStorageMode] = useState<"supabase" | "local">("supabase");

  // Fetch video metadata when videoId changes
  useEffect(() => {
    if (!videoId) {
      setVideoData(null);
      setNotes("");
      return;
    }

    const fetchVideoData = async () => {
      try {
        // Fetch video details
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&id=${videoId}&key=${API_KEY}`
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch video data: ${response.status}`);
        }

        const data = await response.json();
        if (data.items && data.items.length > 0) {
          setVideoData(data.items[0]);
          setError(null);
          
          // First try to fetch from Supabase, then fall back to localStorage
          await fetchSavedNotes(videoId);
        } else {
          throw new Error("Video not found");
        }
      } catch (err) {
        console.error("Error fetching video data:", err);
        setError("Failed to fetch video information. Please try again later.");
      }
    };

    fetchVideoData();
  }, [videoId]);

  const fetchSavedNotes = async (videoId: string) => {
    try {
      // First try from Supabase
      try {
        const { data, error } = await (supabase as any)
          .from('video_notes')
          .select('notes_content')
          .eq('video_id', videoId)
          .single();
        
        if (!error && data && data.notes_content) {
          setNotes(data.notes_content);
          setStorageMode("supabase");
          return;
        }
      } catch (err) {
        console.log('Supabase storage unavailable, falling back to localStorage');
        setStorageMode("local");
      }
      
      // Fall back to localStorage
      const savedNotes = localStorage.getItem(`video_notes_${videoId}`);
      if (savedNotes) {
        setNotes(savedNotes);
        setStorageMode("local");
      }
    } catch (err) {
      console.error('Error fetching saved notes:', err);
    }
  };

  const analyzeVideoContent = async () => {
    if (!videoData || !videoId) return null;

    try {
      // Extract metadata from the video
      const snippet = videoData.snippet;
      const title = snippet.title;
      const description = snippet.description || "";
      const tags = snippet.tags || [];
      
      // Generate explanation based on identified topics
      return generateExplanation(title, description, tags);
    } catch (err) {
      console.error("Error analyzing content:", err);
      return null;
    }
  };

  const handleGenerateNotes = async () => {
    if (!videoId) return;
    
    setIsGenerating(true);
    setError(null);
    setSaveSuccess(false);
    
    try {
      if (!videoData) {
        throw new Error("Video information not available");
      }
      
      const videoTitle = videoData.snippet?.title || "Unknown Video";
      
      // Call DeepSeek API with the video title
      const generatedNotes = await callDeepSeekAPI(videoTitle);
      
      if (generatedNotes) {
        setNotes(generatedNotes);
      } else {
        throw new Error("Failed to generate notes");
      }
    } catch (err) {
      console.error("Error generating notes:", err);
      setError("Failed to generate notes. Please try again.");
      
      // Fallback to simple notes if we couldn't generate dynamic ones
      if (videoData) {
        const title = videoData.snippet?.title || "Unknown Video";
        setNotes(`# Video Notes: ${title}\n\n*Notes generation failed. Please try again.*`);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!notes || !videoId) return;
    
    setIsSaving(true);
    setSaveSuccess(false);
    setError(null);
    
    try {
      const videoTitle = videoData?.snippet?.title || "Unknown Video";
      
      // First try to save to Supabase
      if (storageMode === "supabase") {
        try {
          const { error: upsertError } = await (supabase as any)
            .from('video_notes')
            .upsert([
              {
                video_id: videoId,
                video_title: videoTitle,
                notes_content: notes,
                last_updated: new Date().toISOString()
              }
            ], { onConflict: 'video_id' });
          
          // If successful, we're done
          if (!upsertError) {
            setSaveSuccess(true);
            // Hide success message after 3 seconds
            setTimeout(() => {
              setSaveSuccess(false);
            }, 3000);
            return;
          }
          
          // If there's a database-related error, switch to localStorage
          console.warn('Supabase save failed, switching to localStorage:', upsertError);
          setStorageMode("local");
        } catch (err) {
          console.warn('Supabase unavailable, switching to localStorage');
          setStorageMode("local");
        }
      }
      
      // Fall back to localStorage
      localStorage.setItem(`video_notes_${videoId}`, notes);
      setSaveSuccess(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setSaveSuccess(false);
      }, 3000);
    } catch (err) {
      console.error("Error saving notes:", err);
      setError("Failed to save notes. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };
  
  const handleDownloadNotes = () => {
    if (!notes) return;
    
    const blob = new Blob([notes], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `video-notes-${videoId || 'untitled'}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Video Note Maker</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          
          {saveSuccess && (
            <Alert variant="default" className="bg-green-50 border-green-200 text-green-800">
              <AlertDescription>
                Notes saved successfully! {storageMode === "local" && "(Using browser storage)"}
              </AlertDescription>
            </Alert>
          )}
          
          <div className="flex gap-2">
            <Button 
              onClick={handleGenerateNotes} 
              disabled={!videoId || isGenerating}
              className="flex-1"
            >
              {isGenerating ? (
                <>
                  <div className="ai-icon-pulse"></div>
                  Analyzing Video Content...
                </>
              ) : (
                <>
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Notes from Video
                </>
              )}
            </Button>
            
            <Button 
              variant="outline" 
              onClick={handleSaveNotes}
              disabled={!notes || isSaving}
            >
              {isSaving ? (
                <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full mr-2"></div>
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              Save
            </Button>

            <Button 
              variant="outline" 
              onClick={handleDownloadNotes}
              disabled={!notes}
            >
              <Download className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="notes-container h-[300px] overflow-auto border rounded-md custom-scrollbar">
            <Textarea
              placeholder="AI-generated notes will appear here..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="font-mono text-sm h-full min-h-full border-0 resize-none focus-visible:ring-0 focus-visible:ring-offset-0"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default VideoNoteMaker;

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, ChevronLeft, Play, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

// YouTube API key
const API_KEY = "AIzaSyB5DqQd9pKjjNlKwBMx2iC-aiCHJAcPDJ0";
// DeepSeek API key
const DEEPSEEK_API_KEY = "sk-3bd522d602884865a42ceb1b14a03d09";

// Custom CSS to hide YouTube branding
const customPlayerStyles = `
  .video-container {
    position: relative;
    overflow: hidden;
    border-radius: 0.5rem;
  }
  
  .video-container iframe {
    position: relative;
    z-index: 1;
  }

  /* Add an overlay to block YouTube logo in bottom right */
  .video-container::after {
    content: '';
    position: absolute;
    bottom: 0;
    right: 0;
    width: 160px;
    height: 60px;
    background-color: #000;
    z-index: 2;
    pointer-events: none;
  }
  
  /* Add an overlay to block "Watch on YouTube" button in bottom left */
  .video-container::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 170px;
    height: 40px;
    background-color: #000;
    z-index: 2;
    pointer-events: none;
  }
`;

// Add the styles to the document
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.innerHTML = customPlayerStyles;
  document.head.appendChild(styleElement);
}

export interface Video {
  id: string;
  title: string;
  thumbnailUrl: string;
  channelTitle: string;
}

interface DistractionFreePlayerProps {
  onVideoSelected?: (videoId: string) => void;
  initialVideoId?: string | null;
}

const DistractionFreePlayer = ({ onVideoSelected, initialVideoId }: DistractionFreePlayerProps) => {
  const [searchInput, setSearchInput] = useState("");
  const [currentVideoId, setCurrentVideoId] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<Video[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isContentEducational, setIsContentEducational] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (initialVideoId) {
      setCurrentVideoId(initialVideoId);
      setShowSearchResults(false);
    }
  }, [initialVideoId]);

  // Effect to hide YouTube branding elements
  useEffect(() => {
    // Function to add message listener
    const setupYouTubeAPI = () => {
      if (!currentVideoId || !iframeRef.current) return;

      // Create a script tag for YouTube iframe API if it doesn't exist
      if (!document.getElementById('youtube-iframe-api')) {
        const tag = document.createElement('script');
        tag.id = 'youtube-iframe-api';
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
      }

      // Add CSS to hide YouTube elements directly to iframe when possible
      try {
        setTimeout(() => {
          if (iframeRef.current && iframeRef.current.contentWindow) {
            const iframeDocument = (iframeRef.current.contentWindow as any).document;
            if (iframeDocument) {
              const styleElement = document.createElement('style');
              styleElement.textContent = `
                .ytp-youtube-button, 
                .ytp-watermark, 
                a.ytp-watermark, 
                .ytp-chrome-bottom .ytp-youtube-button,
                .ytp-button[data-tooltip-target-id="ytp-youtube-button"],
                .ytp-youtube-logo,
                .ytp-large-play-button-bg,
                .ytp-title-channel,
                .ytd-player .ytp-youtube-button { 
                  display: none !important; 
                  opacity: 0 !important; 
                  pointer-events: none !important;
                  visibility: hidden !important;
                  width: 0 !important;
                  height: 0 !important;
                }
                
                /* Prevent YouTube logo clicks from working */
                .ytp-impression-link,
                .ytp-impression-link > div {
                  display: none !important;
                  pointer-events: none !important;
                }
              `;
              iframeDocument.head.appendChild(styleElement);
            }
          }
        }, 2000); // Delay to ensure iframe is loaded
        
        // Try again after a longer delay for late-loading elements
        setTimeout(() => {
          try {
            if (iframeRef.current && iframeRef.current.contentWindow) {
              const iframeWindow = iframeRef.current.contentWindow as any;
              // Try to remove YouTube logo elements directly
              const logoElements = iframeWindow.document.querySelectorAll('.ytp-youtube-button, .ytp-watermark');
              logoElements.forEach((el: any) => {
                el.style.display = 'none';
                el.remove();
              });
            }
          } catch (e) {
            console.log('Could not remove YouTube logo elements');
          }
        }, 4000);
      } catch (e) {
        console.log('Could not access iframe content');
      }
    };

    setupYouTubeAPI();
  }, [currentVideoId]);

  const extractYouTubeVideoId = (url: string): string | null => {
    // Handle different YouTube URL formats
    const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[7].length === 11) ? match[7] : null;
  };

  const checkIfEducational = async (topic: string): Promise<boolean> => {
    try {
      const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${DEEPSEEK_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          "model": "deepseek-chat",
          "messages": [
            {
              "role": "system",
              "content": "You are an educational content filter. Your only task is to determine if a search query is educational in nature. Return only 'true' if it is educational or 'false' if it is not educational. Do not provide any explanations."
            },
            {
              "role": "user",
              "content": `Is the following search query educational? "${topic}"`
            }
          ],
          "temperature": 0.1,
          "max_tokens": 5
        })
      });

      if (!response.ok) {
        console.error("Error with DeepSeek API:", response.status);
        return true; // Default to allowing content if API fails
      }

      const data = await response.json();
      const result = data.choices[0].message.content.toLowerCase().trim();
      return result.includes("true");
    } catch (error) {
      console.error("Error checking if content is educational:", error);
      return true; // Default to allowing content if API fails
    }
  };

  const searchYouTubeVideos = async (query: string): Promise<Video[]> => {
    // Clean the search query and encode it
    const searchQuery = encodeURIComponent(`${query} educational`);
    
    // Call the YouTube API with proper parameters
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=5&q=${searchQuery}&type=video&key=${API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error(`YouTube API responded with status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (!data.items || data.items.length === 0) {
      throw new Error("No videos found for this topic");
    }
    
    // Map the YouTube API response to our Video interface
    return data.items.map((item: any) => ({
      id: item.id.videoId,
      title: item.snippet.title,
      thumbnailUrl: item.snippet.thumbnails.high?.url || 
                  item.snippet.thumbnails.medium?.url || 
                  item.snippet.thumbnails.default?.url,
      channelTitle: item.snippet.channelTitle
    }));
  };

  const handleSearch = async () => {
    if (!searchInput.trim()) {
      return;
    }

    setError(null);
    setIsSearching(true);
    setShowSearchResults(false);
    
    try {
      // Check if input is a URL or a search query
      const videoId = extractYouTubeVideoId(searchInput);
      
      if (videoId) {
        // Input is a URL, directly play the video
        setCurrentVideoId(videoId);
        setShowSearchResults(false);
        if (onVideoSelected) {
          onVideoSelected(videoId);
        }
      } else {
        // Input is a search query, check if it's educational
        const isEducational = await checkIfEducational(searchInput);
        setIsContentEducational(isEducational);
        
        if (!isEducational) {
          setError("This search query doesn't appear to be educational. Please try a learning-related topic.");
          setSearchResults([]);
        } else {
          // Fetch videos from YouTube API
          const videos = await searchYouTubeVideos(searchInput);
          setSearchResults(videos);
          setShowSearchResults(true);
        }
      }
    } catch (err) {
      console.error("Error processing search:", err);
      setError("Failed to process your search. Please try again.");
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleVideoSelect = (video: Video) => {
    setCurrentVideoId(video.id);
    setShowSearchResults(false);
    if (onVideoSelected) {
      onVideoSelected(video.id);
    }
  };

  const handleBackToSearch = () => {
    setCurrentVideoId(null);
    setShowSearchResults(true);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Distraction-Free Learning Player</CardTitle>
      </CardHeader>
      <CardContent>
        {!currentVideoId && (
          <div className="flex gap-2 mb-4">
            <Input
              placeholder="Paste YouTube video URL or search for content"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isSearching}
            />
            <Button onClick={handleSearch} disabled={isSearching}>
              {isSearching ? (
                <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full mr-2"></div>
              ) : (
                <Search className="h-4 w-4 mr-2" />
              )}
              {isSearching ? "Searching..." : "Search"}
            </Button>
          </div>
        )}
        
        {currentVideoId && (
          <>
            <Button 
              variant="ghost" 
              className="mb-4" 
              onClick={handleBackToSearch}
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Back to search results
            </Button>
            <div className="video-container aspect-video w-full rounded-lg overflow-hidden">
              <iframe
                ref={iframeRef}
                src={`https://www.youtube.com/embed/${currentVideoId}?rel=0&modestbranding=1&controls=1&showinfo=0&fs=1&disablekb=1&iv_load_policy=3&color=white&origin=${window.location.origin}&enablejsapi=1&playsinline=1&widget_referrer=${window.location.origin}`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          </>
        )}
        
        {error && (
          <Alert variant="destructive" className="mt-4">
            <AlertCircle className="h-4 w-4 mr-2" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        
        {showSearchResults && searchResults.length > 0 && (
          <div className="mt-4 space-y-4">
            <h3 className="text-lg font-semibold">Educational Videos</h3>
            <div className="grid grid-cols-1 gap-4">
              {searchResults.map((video) => (
                <div 
                  key={video.id} 
                  className="flex items-center p-2 border rounded-md hover:bg-muted/50 cursor-pointer"
                  onClick={() => handleVideoSelect(video)}
                >
                  <div className="w-1/3 aspect-video relative mr-4">
                    <img 
                      src={video.thumbnailUrl} 
                      alt={video.title}
                      className="w-full h-full object-cover rounded-md"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium line-clamp-2">{video.title}</h4>
                    <p className="text-sm text-muted-foreground">{video.channelTitle}</p>
                    <Button size="sm" className="mt-2">
                      <Play className="h-3 w-3 mr-1" />
                      Play Video
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {showSearchResults && searchResults.length === 0 && !error && !isSearching && (
          <p className="text-center text-muted-foreground mt-4">No videos found. Try another search term.</p>
        )}
      </CardContent>
    </Card>
  );
};

export default DistractionFreePlayer;

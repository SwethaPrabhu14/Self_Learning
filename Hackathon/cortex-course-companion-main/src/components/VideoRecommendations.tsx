import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";

export interface Video {
  id: string;
  title: string;
  thumbnailUrl: string;
  channelTitle: string;
}

interface VideoRecommendationsProps {
  topic: string;
}

// YouTube API key
const API_KEY = "AIzaSyB5DqQd9pKjjNlKwBMx2iC-aiCHJAcPDJ0";

const VideoRecommendations = ({ topic }: VideoRecommendationsProps) => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVideos = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        // Clean the topic string for search and encode it
        const searchQuery = encodeURIComponent(`${topic} tutorial`);
        
        console.log(`Fetching videos for topic: ${topic}, query: ${searchQuery}`);
        
        // Call the YouTube API with proper parameters
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=3&q=${searchQuery}&type=video&key=${API_KEY}`
        );
        
        if (!response.ok) {
          console.error(`YouTube API error: ${response.status} ${response.statusText}`);
          throw new Error(`YouTube API responded with status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log("YouTube API response:", data);
        
        if (!data.items || data.items.length === 0) {
          console.warn("No videos found in API response");
          throw new Error("No videos found for this topic");
        }
        
        // Map the YouTube API response to our Video interface
        const fetchedVideos: Video[] = data.items.map((item: any) => ({
          id: item.id.videoId,
          title: item.snippet.title,
          thumbnailUrl: item.snippet.thumbnails.high?.url || 
                      item.snippet.thumbnails.medium?.url || 
                      item.snippet.thumbnails.default?.url,
          channelTitle: item.snippet.channelTitle
        }));
        
        setVideos(fetchedVideos);
      } catch (error) {
        console.error("Error fetching videos:", error);
        setError("Failed to load videos. Using backup content instead.");
        
        // Fall back to mock data if API fails
        const mockVideos: Video[] = [
          {
            id: "a4eav7dFvc8",
            title: `Introduction to ${topic}`,
            thumbnailUrl: `https://picsum.photos/seed/${topic.replace(/\s+/g, '')}1/640/360`,
            channelTitle: "Learning Academy"
          },
          {
            id: "jNQXAC9IVRw",
            title: `${topic} - Complete Tutorial`,
            thumbnailUrl: `https://picsum.photos/seed/${topic.replace(/\s+/g, '')}2/640/360`,
            channelTitle: "Code Masters"
          },
          {
            id: "8jLOx1hD3_o",
            title: `Advanced ${topic} Concepts`,
            thumbnailUrl: `https://picsum.photos/seed/${topic.replace(/\s+/g, '')}3/640/360`,
            channelTitle: "Tech Educators"
          }
        ];
        setVideos(mockVideos);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchVideos();
  }, [topic]);

  const handleWatchVideo = (video: Video) => {
    // Navigate to dashboard with the selected video
    navigate("/dashboard", { state: { videoId: video.id } });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold">Recommended Videos</h3>
      {error && <p className="text-amber-500 text-sm">{error}</p>}
      
      <div className="grid grid-cols-1 gap-4">
        {videos.map((video) => (
          <Card key={video.id} className="overflow-hidden">
            <div className="flex flex-col sm:flex-row">
              <div className="sm:w-1/3 aspect-video relative">
                <img 
                  src={video.thumbnailUrl} 
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <CardContent className="flex-1 p-4">
                <div className="flex flex-col h-full justify-between">
                  <div>
                    <h4 className="font-medium mb-1 line-clamp-2">{video.title}</h4>
                    <p className="text-sm text-muted-foreground">{video.channelTitle}</p>
                  </div>
                  
                  <div className="flex gap-2 mt-4">
                    <Button 
                      onClick={() => handleWatchVideo(video)} 
                      className="flex-1"
                      size="sm"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Watch Video
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => window.open(`https://www.youtube.com/watch?v=${video.id}`, '_blank')}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default VideoRecommendations; 
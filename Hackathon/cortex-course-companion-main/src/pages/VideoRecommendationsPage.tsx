import { useLocation } from "react-router-dom";
import Layout from "@/components/Layout";
import VideoRecommendations from "@/components/VideoRecommendations";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const VideoRecommendationsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { topic } = location.state || { topic: "Programming" };

  return (
    <Layout>
      <section className="w-full py-12">
        <div className="container-app">
          <Button 
            variant="ghost" 
            className="mb-4" 
            onClick={() => navigate(-1)}
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Roadmap
          </Button>
          
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2">Video Resources: {topic}</h1>
            <p className="text-muted-foreground">
              Watch these recommended videos to enhance your understanding of {topic}.
            </p>
          </div>

          <VideoRecommendations topic={topic} />
        </div>
      </section>
    </Layout>
  );
};

export default VideoRecommendationsPage; 
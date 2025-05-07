import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Layout from "@/components/Layout";
import DistractionFreePlayer from "@/components/DistractionFreePlayer";
import AILearningAssistant from "@/components/AILearningAssistant";
import VideoNoteMaker from "@/components/VideoNoteMaker";
import VideoQuiz from "@/components/VideoQuiz";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const DashboardPage = () => {
  const location = useLocation();
  const [currentVideoId, setCurrentVideoId] = useState<string | null>(null);

  useEffect(() => {
    // Check if a video ID was passed through navigation state
    const { videoId } = location.state || {};
    if (videoId) {
      setCurrentVideoId(videoId);
    }
  }, [location.state]);

  const handleVideoSelected = (videoId: string) => {
    setCurrentVideoId(videoId);
  };

  return (
    <Layout>
      <section className="w-full py-8">
        <div className="container-app">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Learning Dashboard</h1>
            <p className="text-muted-foreground">
              Your distraction-free environment for focused learning and AI-powered assistance.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Main Content - Video Player and Notes */}
            <div className="lg:col-span-8 space-y-6">
              <DistractionFreePlayer onVideoSelected={handleVideoSelected} initialVideoId={currentVideoId} />
              
              <Tabs defaultValue="notes">
                <TabsList className="grid grid-cols-2">
                  <TabsTrigger value="notes">Video Notes</TabsTrigger>
                  <TabsTrigger value="quiz">Ask Me a Question</TabsTrigger>
                </TabsList>
                <TabsContent value="notes">
                  <VideoNoteMaker videoId={currentVideoId} />
                </TabsContent>
                <TabsContent value="quiz">
                  <VideoQuiz videoId={currentVideoId} />
                </TabsContent>
              </Tabs>
            </div>
            
            {/* Sidebar - AI Assistant */}
            <div className="lg:col-span-4">
              <AILearningAssistant />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default DashboardPage;

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import LearningRoadmap from "@/components/LearningRoadmap";
import { useCourse } from "@/contexts/CourseContext";
import { generateRoadmapFromCourse, Roadmap } from "@/lib/roadmap";
import { Button } from "@/components/ui/button";

const RoadmapPage = () => {
  const { selectedCourse } = useCourse();
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(10); // Default to 10 hours per week
  const navigate = useNavigate();

  useEffect(() => {
    // If no course is selected, we cannot generate a roadmap
    if (!selectedCourse) {
      return;
    }

    // Generate a dynamic roadmap based on the selected course and hours per week
    const generatedRoadmap = generateRoadmapFromCourse(selectedCourse, hoursPerWeek);
    setRoadmap(generatedRoadmap);
    
    console.log("Generated roadmap:", generatedRoadmap);
  }, [selectedCourse, hoursPerWeek]);

  // If no course is selected, show a message and redirect button
  if (!selectedCourse) {
    return (
      <Layout>
        <section className="w-full py-12 md:py-24">
          <div className="container-app">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-3xl font-bold mb-4">No Course Selected</h1>
              <p className="text-muted-foreground mb-8">
                You need to select a course first before viewing a learning roadmap.
              </p>
              <Button 
                onClick={() => navigate("/recommend")}
                className="mx-auto"
              >
                Find a Course
              </Button>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="w-full py-12 md:py-24">
        <div className="container-app">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Your Learning Roadmap</h1>
            <p className="text-muted-foreground">
              Here's your step-by-step learning path customized for {selectedCourse.title}. 
              Complete the modules in sequence to build your skills progressively.
            </p>
          </div>
          
          {roadmap && (
            <LearningRoadmap
              courseName={roadmap.courseName}
              courseDescription={roadmap.courseDescription}
              estimatedCompletion={roadmap.estimatedCompletion}
              sections={roadmap.sections}
              totalSteps={roadmap.totalSteps}
              hoursPerWeek={roadmap.hoursPerWeek || hoursPerWeek}
              originalCourse={selectedCourse}
            />
          )}
        </div>
      </section>
    </Layout>
  );
};

export default RoadmapPage;

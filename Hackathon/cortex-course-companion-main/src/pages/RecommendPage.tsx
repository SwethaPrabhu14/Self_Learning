import { useState } from "react";
import Layout from "@/components/Layout";
import CourseRecommendationForm from "@/components/CourseRecommendationForm";
import CourseRecommendations, { Course } from "@/components/CourseRecommendations";
import { useToast } from "@/components/ui/use-toast";
import { getCourseRecommendations } from "@/lib/api";
import { useCourse } from "@/contexts/CourseContext";

interface FormData {
  interests: string;
  goals: string;
  skillLevel: string;
  timeCommitment: string;
}

const RecommendPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [recommendedCourses, setRecommendedCourses] = useState<Course[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const { setSelectedCourse } = useCourse();

  const handleSubmit = async (data: FormData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Call the DeepSeek API to get course recommendations
      const courses = await getCourseRecommendations(data);
      setRecommendedCourses(courses);
      setShowResults(true);
      
      console.log("Received recommendations:", courses);
    } catch (err) {
      console.error("Error getting recommendations:", err);
      setError("Failed to get course recommendations. Please try again.");
      toast({
        title: "Error",
        description: "Failed to get course recommendations. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectCourse = (course: Course) => {
    // Store the selected course in the context
    setSelectedCourse(course);
    console.log("Selected course:", course);
    
    toast({
      title: "Course Selected!",
      description: `You've selected ${course.title}. Generating your learning roadmap...`,
      duration: 5000,
    });
    
    // The navigation to roadmap page is handled in the CourseRecommendations component
  };

  return (
    <Layout>
      <section className="w-full py-12 md:py-24">
        <div className="container-app">
          {!showResults ? (
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-10">
                <h1 className="text-3xl font-bold mb-3">Find Your Perfect Course</h1>
                <p className="text-muted-foreground">
                  Our AI will analyze your preferences and goals to recommend the most suitable courses for you.
                </p>
              </div>
              
              <div className="glass-card p-8">
                <CourseRecommendationForm onSubmit={handleSubmit} isLoading={isLoading} />
                {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
              </div>
            </div>
          ) : (
            <CourseRecommendations 
              courses={recommendedCourses} 
              onSelectCourse={handleSelectCourse} 
            />
          )}
        </div>
      </section>
    </Layout>
  );
};

export default RecommendPage;


import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Calendar, Clock, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

export interface Course {
  id: string;
  title: string;
  description: string;
  level: string;
  duration: string;
  rating: number;
  students: string;
  topics: string[];
  platform: string;
  reasons: string[];
}

interface CourseRecommendationsProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
}

const CourseRecommendations = ({ courses, onSelectCourse }: CourseRecommendationsProps) => {
  const navigate = useNavigate();

  const handleSelectCourse = (course: Course) => {
    onSelectCourse(course);
    navigate("/roadmap");
  };

  return (
    <div className="space-y-8">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-2">Your Personalized Course Recommendations</h2>
        <p className="text-muted-foreground">
          Based on your goals and preferences, we've found these courses that might be perfect for you.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="overflow-hidden transition-all hover:shadow-lg">
            <CardHeader className="bg-primary/10">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl">{course.title}</CardTitle>
                  <CardDescription className="mt-1">{course.platform}</CardDescription>
                </div>
                <Badge variant={
                  course.level === "Beginner" ? "outline" :
                  course.level === "Intermediate" ? "secondary" : "default"
                }>
                  {course.level}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <p className="text-sm text-muted-foreground">{course.description}</p>
              
              <div className="flex flex-wrap gap-2">
                {course.topics.map((topic, idx) => (
                  <Badge key={idx} variant="secondary">{topic}</Badge>
                ))}
              </div>
              
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="flex flex-col items-center text-center">
                  <div className="flex items-center text-primary">
                    <Star className="h-4 w-4 mr-1 fill-primary" />
                    <span className="font-semibold">{course.rating}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Rating</p>
                </div>
                
                <div className="flex flex-col items-center text-center">
                  <div className="flex items-center text-primary">
                    <Clock className="h-4 w-4 mr-1" />
                    <span className="font-semibold">{course.duration}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Duration</p>
                </div>
                
                <div className="flex flex-col items-center text-center">
                  <div className="flex items-center text-primary">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span className="font-semibold">{course.students}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Students</p>
                </div>
              </div>
              
              <div className="pt-4 space-y-2">
                <h4 className="text-sm font-semibold">Why this is a good match:</h4>
                <ul className="space-y-1">
                  {course.reasons.map((reason, idx) => (
                    <li key={idx} className="text-sm flex gap-2">
                      <span className="text-primary">•</span>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                onClick={() => handleSelectCourse(course)} 
                className="w-full"
              >
                Select This Course <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CourseRecommendations;

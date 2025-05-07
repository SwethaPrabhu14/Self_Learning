import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, Circle, Info, Book, Award, Download, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { generateRoadmapFromCourse } from "@/lib/roadmap";
import { Course } from "@/components/CourseRecommendations";

interface Module {
  id: string;
  title: string;
  description: string;
  duration: string;
  topics: string[];
  completed: boolean;
  stepNumber?: number;
  prerequisites?: string[];
  learningOutcomes?: string[];
}

interface RoadmapSection {
  id: string;
  title: string;
  description: string;
  modules: Module[];
  order?: number;
}

interface LearningRoadmapProps {
  courseName: string;
  courseDescription: string;
  estimatedCompletion: string;
  sections: RoadmapSection[];
  totalSteps?: number;
  hoursPerWeek?: number;
  originalCourse?: Course;
}

const LearningRoadmap = ({
  courseName,
  courseDescription,
  estimatedCompletion,
  sections,
  totalSteps = 0,
  hoursPerWeek = 10,
  originalCourse
}: LearningRoadmapProps) => {
  const [roadmapSections, setRoadmapSections] = useState<RoadmapSection[]>(sections);
  const [calculatedTotalSteps, setCalculatedTotalSteps] = useState<number>(0);
  const [userHoursPerWeek, setUserHoursPerWeek] = useState<number>(hoursPerWeek);
  const [customEstimatedCompletion, setCustomEstimatedCompletion] = useState<string>(estimatedCompletion);
  const navigate = useNavigate();

  useEffect(() => {
    if (originalCourse && userHoursPerWeek >= 1) {
      const regeneratedRoadmap = generateRoadmapFromCourse(originalCourse, userHoursPerWeek);
      setRoadmapSections(regeneratedRoadmap.sections);
      setCustomEstimatedCompletion(regeneratedRoadmap.estimatedCompletion);
    }
  }, [userHoursPerWeek, originalCourse]);

  useEffect(() => {
    let maxStepNumber = 0;
    
    roadmapSections.forEach(section => {
      section.modules.forEach(module => {
        if (module.stepNumber && module.stepNumber > maxStepNumber) {
          maxStepNumber = module.stepNumber;
        }
      });
    });
    
    setCalculatedTotalSteps(totalSteps > 0 ? totalSteps : maxStepNumber > 0 ? maxStepNumber : roadmapSections.reduce(
      (count, section) => count + section.modules.length, 0
    ));
  }, [roadmapSections, totalSteps]);

  const handleModuleToggle = (sectionId: string, moduleId: string) => {
    setRoadmapSections(prevSections => 
      prevSections.map(section => {
        if (section.id === sectionId) {
          return {
            ...section,
            modules: section.modules.map(module => {
              if (module.id === moduleId) {
                return {
                  ...module,
                  completed: !module.completed
                };
              }
              return module;
            })
          };
        }
        return section;
      })
    );
  };

  const completedModules = roadmapSections.reduce(
    (count, section) => count + section.modules.filter(module => module.completed).length, 0
  );
  
  const totalModules = roadmapSections.reduce(
    (count, section) => count + section.modules.length, 0
  );
  
  const progressPercentage = totalModules > 0 
    ? Math.round((completedModules / totalModules) * 100) 
    : 0;

  const handleHoursChange = (value: number[]) => {
    const newValue = value[0];
    if (newValue >= 1) {
      setUserHoursPerWeek(newValue);
    }
  };

  const handleHoursInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value >= 1) {
      setUserHoursPerWeek(value);
    }
  };

  const downloadRoadmap = () => {
    let roadmapText = `# ${courseName}\n\n`;
    roadmapText += `${courseDescription}\n\n`;
    roadmapText += `Estimated Completion: ${customEstimatedCompletion}\n\n`;
    
    roadmapSections.forEach((section, sectionIndex) => {
      roadmapText += `## Section ${sectionIndex + 1}: ${section.title}\n`;
      roadmapText += `${section.description}\n\n`;
      
      section.modules.forEach((module) => {
        roadmapText += `### Step ${module.stepNumber}: ${module.title}\n`;
        roadmapText += `Duration: ${module.duration}\n`;
        roadmapText += `${module.description}\n\n`;
        
        if (module.topics && module.topics.length > 0) {
          roadmapText += `Topics: ${module.topics.join(', ')}\n`;
        }
        
        if (module.prerequisites && module.prerequisites.length > 0) {
          roadmapText += `Prerequisites: ${module.prerequisites.join(', ')}\n`;
        }
        
        if (module.learningOutcomes && module.learningOutcomes.length > 0) {
          roadmapText += `Learning Outcomes:\n`;
          module.learningOutcomes.forEach((outcome, i) => {
            roadmapText += `- ${outcome}\n`;
          });
        }
        
        roadmapText += '\n';
      });
    });
    
    const blob = new Blob([roadmapText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${courseName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_roadmap.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="bg-muted/50 rounded-lg p-6 border">
        <h1 className="text-2xl font-bold mb-2">{courseName}</h1>
        <p className="text-muted-foreground mb-4">{courseDescription}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Estimated Completion</p>
            <p className="font-medium">{customEstimatedCompletion}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Progress</p>
            <div className="flex items-center">
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
              <span className="ml-2 text-sm font-medium">{progressPercentage}%</span>
            </div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total Steps</p>
            <p className="font-medium">{completedModules} of {calculatedTotalSteps} completed</p>
          </div>
        </div>
        
        <div className="mt-6 border-t pt-4">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <Label htmlFor="hours-per-week" className="text-sm font-medium">
              Hours per week you can commit
            </Label>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-[1fr_100px] gap-4 items-center">
            <div className="flex-1">
              <Slider
                id="hours-slider"
                min={1}
                max={40}
                step={1}
                value={[userHoursPerWeek]}
                onValueChange={handleHoursChange}
              />
            </div>
            <div className="flex items-center">
              <Input
                id="hours-per-week"
                type="number"
                min={1}
                value={userHoursPerWeek}
                onChange={handleHoursInputChange}
                className="w-20 h-8"
              />
              <span className="ml-2 text-sm text-muted-foreground">hrs/week</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Adjust this to see how your learning schedule changes based on your weekly commitment
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2 mt-4">
          <Button asChild variant="outline" size="sm">
            <Link to="/dashboard">
              Start Learning
            </Link>
          </Button>
          <Button 
            variant="secondary" 
            size="sm" 
            onClick={downloadRoadmap}
            className="flex items-center gap-1"
          >
            <Download className="h-4 w-4" />
            Download Roadmap
          </Button>
        </div>
      </div>
      
      <div className="space-y-6">
        {roadmapSections.map((section, sectionIndex) => (
          <Card key={section.id} className="relative border-l-4 border-l-primary">
            <CardHeader>
              <div className="flex items-center">
                <Badge variant="outline" className="mr-2">Section {sectionIndex + 1}</Badge>
                <CardTitle>{section.title}</CardTitle>
              </div>
              <CardDescription>{section.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {section.modules.map((module) => (
                  <div 
                    key={module.id}
                    className={`p-4 border rounded-md flex gap-4 items-start transition-colors ${
                      module.completed ? "bg-muted/30" : ""
                    }`}
                  >
                    <div className="flex-shrink-0 flex flex-col items-center mr-2">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary mb-1 font-semibold text-sm">
                        {module.stepNumber}
                      </div>
                      <button
                        onClick={() => handleModuleToggle(section.id, module.id)}
                        className="mt-1"
                      >
                        {module.completed ? (
                          <CheckCircle className="h-5 w-5 text-primary" />
                        ) : (
                          <Circle className="h-5 w-5 text-muted-foreground" />
                        )}
                      </button>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className={`font-medium ${module.completed ? "line-through opacity-70" : ""}`}>
                          {module.title}
                        </h4>
                        <Badge variant="outline" className="ml-2">
                          {module.duration}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{module.description}</p>
                      
                      <div className="flex flex-wrap gap-1 mb-3">
                        {module.topics.map((topic, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {topic}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="mb-3">
                        <Button 
                          variant="secondary" 
                          size="sm"
                          onClick={() => {
                            const topic = module.title;
                            navigate("/video-recommendations", { state: { topic } });
                          }}
                        >
                          Watch Videos
                        </Button>
                      </div>
                      
                      <Accordion type="single" collapsible className="w-full">
                        {module.prerequisites && module.prerequisites.length > 0 && (
                          <AccordionItem value={`prereq-${module.id}`} className="border-b-0">
                            <AccordionTrigger className="py-2 text-sm font-medium">
                              <div className="flex items-center">
                                <Info className="h-4 w-4 mr-2" />
                                Prerequisites
                              </div>
                            </AccordionTrigger>
                            <AccordionContent>
                              <ul className="list-disc pl-5 text-sm text-muted-foreground">
                                {module.prerequisites.map((prereq, idx) => (
                                  <li key={idx} className="mb-1">{prereq}</li>
                                ))}
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                        )}
                        
                        {module.learningOutcomes && module.learningOutcomes.length > 0 && (
                          <AccordionItem value={`outcomes-${module.id}`} className="border-b-0">
                            <AccordionTrigger className="py-2 text-sm font-medium">
                              <div className="flex items-center">
                                <Award className="h-4 w-4 mr-2" />
                                Learning Outcomes
                              </div>
                            </AccordionTrigger>
                            <AccordionContent>
                              <ul className="list-disc pl-5 text-sm text-muted-foreground">
                                {module.learningOutcomes.map((outcome, idx) => (
                                  <li key={idx} className="mb-1">{outcome}</li>
                                ))}
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                        )}
                      </Accordion>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default LearningRoadmap;

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Play, Code, CheckCircle, Clock } from 'lucide-react';

const lessons = [
  {
    id: 1,
    title: "Variables and Data Types",
    language: "JavaScript",
    difficulty: "Beginner",
    duration: "15 min",
    completed: true,
    description: "Learn about JavaScript variables, numbers, strings, and booleans"
  },
  {
    id: 2,
    title: "Functions and Scope",
    language: "JavaScript", 
    difficulty: "Beginner",
    duration: "20 min",
    completed: true,
    description: "Understand how to create and use functions in JavaScript"
  },
  {
    id: 3,
    title: "Arrays and Objects",
    language: "JavaScript",
    difficulty: "Intermediate",
    duration: "25 min",
    completed: false,
    description: "Work with arrays and objects to store and manipulate data"
  },
  {
    id: 4,
    title: "Python Basics",
    language: "Python",
    difficulty: "Beginner", 
    duration: "18 min",
    completed: false,
    description: "Introduction to Python syntax and basic programming concepts"
  },
  {
    id: 5,
    title: "React Components",
    language: "React",
    difficulty: "Intermediate",
    duration: "30 min",
    completed: false,
    description: "Build reusable UI components with React"
  }
];

const languages = ["All", "JavaScript", "Python", "React", "TypeScript"];

export const LearnSection: React.FC = () => {
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  
  const filteredLessons = selectedLanguage === "All" 
    ? lessons 
    : lessons.filter(lesson => lesson.language === selectedLanguage);

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-ken-primary to-ken-secondary bg-clip-text text-transparent">
          Interactive Learning
        </h2>
        <p className="text-muted-foreground">
          Learn programming with hands-on coding exercises and real-time feedback
        </p>
      </div>

      <Tabs value={selectedLanguage} onValueChange={setSelectedLanguage} className="mb-8">
        <TabsList className="grid w-full grid-cols-5 lg:w-fit lg:mx-auto">
          {languages.map((lang) => (
            <TabsTrigger key={lang} value={lang} className="text-xs lg:text-sm">
              {lang}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLessons.map((lesson) => (
          <Card key={lesson.id} className="group hover:shadow-[var(--shadow-elevated)] transition-all duration-300 hover:-translate-y-1">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <Badge variant="outline" className="mb-2">
                  {lesson.language}
                </Badge>
                {lesson.completed && (
                  <CheckCircle className="h-5 w-5 text-ken-success" />
                )}
              </div>
              <CardTitle className="text-lg line-clamp-2">{lesson.title}</CardTitle>
              <CardDescription className="line-clamp-2">
                {lesson.description}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Badge 
                  variant={lesson.difficulty === 'Beginner' ? 'secondary' : 'default'}
                  className="text-xs"
                >
                  {lesson.difficulty}
                </Badge>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {lesson.duration}
                </div>
              </div>
              
              <Button 
                className={`w-full transition-all duration-200 ${
                  lesson.completed 
                    ? 'bg-ken-success hover:bg-ken-success/90' 
                    : 'bg-gradient-to-r from-ken-primary to-ken-secondary hover:from-ken-primary-glow hover:to-ken-accent'
                }`}
              >
                {lesson.completed ? (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Review
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Start Lesson
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="text-center mt-12">
        <Card className="max-w-md mx-auto bg-gradient-to-br from-ken-primary/5 to-ken-secondary/5 border-ken-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 justify-center">
              <Code className="h-5 w-5" />
              Ready for Advanced Topics?
            </CardTitle>
            <CardDescription>
              Unlock more advanced lessons and coding challenges
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full bg-gradient-to-r from-ken-primary to-ken-secondary">
              Upgrade to Pro
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
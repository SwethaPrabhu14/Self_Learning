import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Clock, Users, Star, ShoppingCart } from 'lucide-react';

const courses = [
  {
    id: 1,
    title: "JavaScript Fundamentals",
    description: "Master the basics of JavaScript with hands-on coding exercises",
    price: "$49",
    duration: "6 hours",
    students: 1234,
    rating: 4.8,
    level: "Beginner",
    image: "🟨"
  },
  {
    id: 2,
    title: "React Development",
    description: "Build modern web applications with React and hooks",
    price: "$89",
    duration: "12 hours", 
    students: 856,
    rating: 4.9,
    level: "Intermediate",
    image: "⚛️"
  },
  {
    id: 3,
    title: "Python for Beginners",
    description: "Learn Python programming from scratch with practical projects",
    price: "$59",
    duration: "8 hours",
    students: 2156,
    rating: 4.7,
    level: "Beginner",
    image: "🐍"
  },
  {
    id: 4,
    title: "Advanced TypeScript",
    description: "Deep dive into TypeScript with advanced patterns and practices",
    price: "$99",
    duration: "10 hours",
    students: 432,
    rating: 4.9,
    level: "Advanced",
    image: "🔷"
  }
];

export const ShopSection: React.FC = () => {
  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-ken-primary to-ken-secondary bg-clip-text text-transparent">
          Programming Courses
        </h2>
        <p className="text-muted-foreground">
          Level up your coding skills with our comprehensive courses
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="group hover:shadow-[var(--shadow-elevated)] transition-all duration-300 hover:-translate-y-1">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="text-4xl mb-2">{course.image}</div>
                <Badge variant={course.level === 'Beginner' ? 'secondary' : course.level === 'Intermediate' ? 'default' : 'destructive'}>
                  {course.level}
                </Badge>
              </div>
              <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
              <CardDescription className="line-clamp-2">
                {course.description}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {course.duration}
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {course.students.toLocaleString()}
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{course.rating}</span>
                </div>
                <span className="text-2xl font-bold text-ken-primary">{course.price}</span>
              </div>
              
              <div className="flex gap-2">
                <Button size="sm" className="flex-1 bg-gradient-to-r from-ken-primary to-ken-secondary hover:from-ken-primary-glow hover:to-ken-accent">
                  <Play className="h-4 w-4 mr-2" />
                  Start Learning
                </Button>
                <Button size="sm" variant="outline">
                  <ShoppingCart className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="text-center mt-12">
        <p className="text-muted-foreground mb-4">
          Want to see more courses? Browse our full catalog
        </p>
        <Button size="lg" variant="outline" className="bg-gradient-to-r from-ken-primary/10 to-ken-secondary/10 border-ken-primary/20">
          View All Courses
        </Button>
      </div>
    </div>
  );
};
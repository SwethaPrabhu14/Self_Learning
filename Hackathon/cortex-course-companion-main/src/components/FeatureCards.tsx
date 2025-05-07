
import { BookOpen, Youtube, Brain, Calendar, FileText } from "lucide-react";

const features = [
  {
    icon: <Brain className="h-8 w-8 text-primary" />,
    title: "AI Course Recommender",
    description: "Get personalized course suggestions based on your interests, goals, and skill level."
  },
  {
    icon: <Calendar className="h-8 w-8 text-primary" />,
    title: "Learning Roadmaps",
    description: "Receive structured learning paths with milestones and task breakdowns for your selected course."
  },
  {
    icon: <Youtube className="h-8 w-8 text-primary" />,
    title: "Distraction-Free Learning",
    description: "Watch educational content in our focused viewer that eliminates distractions."
  },
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: "Multi-AI Learning Assistant",
    description: "Get help with specialized AI tutors for different subjects during your learning journey."
  },
  {
    icon: <FileText className="h-8 w-8 text-primary" />,
    title: "Smart Note Maker",
    description: "Convert video lectures into structured notes automatically using AI summarization."
  }
];

const FeatureCards = () => {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container-app px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Features That Make Learning <span className="gradient-text">Effortless</span>
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Our AI-powered tools help you discover, plan, and excel in your learning journey.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="glass-card p-6 flex flex-col items-center text-center space-y-4 transition-all duration-200 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="p-3 rounded-full bg-muted">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;

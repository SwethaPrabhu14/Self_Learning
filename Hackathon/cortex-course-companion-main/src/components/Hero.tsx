
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Hero = () => {
  const { user } = useAuth();

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-muted/50 to-background">
      <div className="container-app px-4 md:px-6 flex flex-col items-center text-center gap-4">
        <div className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
            Learn Smarter with <span className="gradient-text">AI-Powered</span> Course Discovery
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
            Your personalized learning companion that finds the perfect courses, creates roadmaps,
            and helps you learn without distractions.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 min-[400px]:flex-row justify-center pt-4">
          <Button asChild size="lg" className="gap-1">
            <Link to="/recommend">
              <div className="ai-icon-pulse"></div>
              Find Your Perfect Course
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to={user ? "/dashboard" : "/auth"}>
              {user ? "Explore Learning Tools" : "Get Started"}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

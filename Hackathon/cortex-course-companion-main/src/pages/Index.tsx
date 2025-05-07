
import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import FeatureCards from "@/components/FeatureCards";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <FeatureCards />
      
      {/* How It Works Section */}
      <section className="w-full py-12 md:py-24 bg-muted/50">
        <div className="container-app px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                How CortexCourse Works
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                A simple three-step process to transform your learning experience
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">1</div>
              <h3 className="text-xl font-bold mt-4">Tell Us Your Goals</h3>
              <p className="text-muted-foreground">Share your interests, skill level, and learning goals with our AI system.</p>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">2</div>
              <h3 className="text-xl font-bold mt-4">Get Personalized Suggestions</h3>
              <p className="text-muted-foreground">Receive AI-curated course recommendations tailored to your specific needs.</p>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">3</div>
              <h3 className="text-xl font-bold mt-4">Start Your Learning Journey</h3>
              <p className="text-muted-foreground">Use our advanced tools to learn efficiently with a structured roadmap and AI support.</p>
            </div>
          </div>
          
          <div className="flex justify-center mt-12">
            <Button asChild size="lg" className="gap-1">
              <Link to="/recommend">
                Get Started Now <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* Testimonial Section */}
      <section className="w-full py-12 md:py-24">
        <div className="container-app px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Transforming Learning Experiences
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Join thousands of students who've revolutionized their education journey
              </p>
            </div>
          </div>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="glass-card p-6">
              <p className="italic text-muted-foreground mb-4">
                "The course recommendation was spot on. It's like the AI knew exactly what would work for my learning style and career goals."
              </p>
              <p className="font-semibold">Michael T.</p>
              <p className="text-sm text-muted-foreground">Software Engineering Student</p>
            </div>
            
            <div className="glass-card p-6">
              <p className="italic text-muted-foreground mb-4">
                "The distraction-free learning environment helped me stay focused and complete courses that I had given up on before."
              </p>
              <p className="font-semibold">Sarah K.</p>
              <p className="text-sm text-muted-foreground">Data Science Professional</p>
            </div>
            
            <div className="glass-card p-6">
              <p className="italic text-muted-foreground mb-4">
                "The AI tutors explained complex concepts in ways I could easily understand. It's like having expert teachers available 24/7."
              </p>
              <p className="font-semibold">David L.</p>
              <p className="text-sm text-muted-foreground">Business Student</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 bg-gradient-to-b from-background to-muted/50">
        <div className="container-app px-4 md:px-6">
          <div className="flex flex-col items-center gap-4 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Ready to Transform Your Learning?
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Start your personalized learning journey today with our AI-powered education platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 min-[400px]:flex-row pt-4">
              <Button asChild size="lg" className="gap-1">
                <Link to="/recommend">
                  <div className="ai-icon-pulse"></div>
                  Find Your Perfect Course
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;

import { Button } from "@/components/ui/button";
import { ChevronDown, Github, Linkedin, Instagram, MessageCircle } from "lucide-react";
import type { SVGProps } from "react";
import heroImage from "@/assets/hero-bg.jpg";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useNavigate } from "react-router-dom";

const WhatsappIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
  </svg>
);

const HeroSection = () => {
  const navigate = useNavigate();

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
      
      {/* Content */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Right: Text Content */}
          <div className="text-center lg:text-left lg:order-2 animate-fade-in">
            <h1 className="mb-6">
              <span className="block text-2xl sm:text-3xl font-semibold hero-text mb-2 animate-slide-in-left">Hi, I'm</span>
              <span className="block text-4xl sm:text-4xl lg:text-4xl font-bold hero-text animate-fade-in" style={{ animationDelay: '0.2s' }}>Swetha Prabakaran</span>
            </h1>
            
            <p className="text-lg sm:text-xl lg:text-2xl text-white mb-8 animate-slide-in-left" style={{ animationDelay: '0.4s' }}>
              Python Developer with Frontend Expertise
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-12 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <Button 
                size="lg" 
                className="px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-primary hover:bg-primary/90 ring-2 ring-primary/50 hover:ring-primary"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get In Touch
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="px-8 py-6 text-lg rounded-xl border-2 hover:bg-accent transition-all duration-300 hover:scale-105"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View My Work
              </Button>
              <Button 
                variant="secondary" 
                size="lg" 
                className="px-8 py-6 text-lg rounded-xl hover:bg-secondary/80 transition-all duration-300 hover:scale-105"
                onClick={() => navigate('/resume')}
              >
                View Resume
              </Button>            </div>
            
            {/* Social Links */}
            <div className="flex gap-6 justify-center mb-16 animate-fade-in" style={{ animationDelay: '0.8s' }}>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-accent transition-all duration-300 hover:scale-110 hover:rotate-12" aria-label="WhatsApp">
                <a href="https://wa.me/9123578642" target="_blank" rel="noreferrer">
                  <WhatsappIcon className="h-6 w-6" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-accent transition-all duration-300 hover:scale-110 hover:rotate-12" aria-label="Instagram">
                <a href="https://www.instagram.com/sweyyy.16_" target="_blank" rel="noreferrer">
                  <Instagram className="h-6 w-6" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-accent transition-all duration-300 hover:scale-110 hover:rotate-12" aria-label="Message">
                <a href="sms:9123578642" target="_blank" rel="noreferrer">
                  <MessageCircle className="h-6 w-6" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-accent transition-all duration-300 hover:scale-110 hover:rotate-12" aria-label="LinkedIn">
                <a href="https://www.linkedin.com/in/swethaprabhu14" target="_blank" rel="noreferrer">
                  <Linkedin className="h-6 w-6" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-accent transition-all duration-300 hover:scale-110 hover:rotate-12" aria-label="GitHub">
                <a href="https://github.com/SwethaPrabhu14" target="_blank" rel="noreferrer">
                  <Github className="h-6 w-6" />
                </a>
              </Button>
            </div>
          </div>

          {/* Left: Profile Image */}
          <div className="flex justify-center lg:justify-start lg:order-1">
            <div className="relative">
              <div className="p-1 rounded-full bg-gradient-to-tr from-primary to-purple-400 shadow-[0_20px_40px_-12px_rgba(99,102,241,0.35)]">
                <Avatar className="h-48 w-48 sm:h-56 sm:w-56 ring-2 ring-primary/30">
                  <AvatarImage className="object-cover object-center" src="/profile.jpeg" alt="Swetha Prabakaran" />
                  <AvatarFallback className="text-3xl">Swetha Prabhu</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={scrollToAbout}
            className="rounded-full hover:bg-accent transition-colors"
          >
            <ChevronDown className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
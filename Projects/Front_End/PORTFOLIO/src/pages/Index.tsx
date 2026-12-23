import Navigation from "@/components/Portfolio/Navigation";
import HeroSection from "@/components/Portfolio/HeroSection";
import AboutSection from "@/components/Portfolio/AboutSection";
import SkillsSection from "@/components/Portfolio/SkillsSection";
import ProjectsSection from "@/components/Portfolio/ProjectsSection";
import ContactSection from "@/components/Portfolio/ContactSection";
import Achievements from "@/components/Portfolio/AchievementsSection";
import { Github, Linkedin, Instagram, MessageCircle } from "lucide-react";
import type { SVGProps } from "react";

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

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main id="home">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <Achievements />
        <ContactSection />
      </main>
      
      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col items-center gap-6">
          
          {/* Name & Tagline */}
          <div className="text-center">
            <h3 className="text-lg font-semibold">Swetha Prabakaran</h3>
            <p className="text-sm text-primary-foreground/80">
              Python Enthusiast | Frontend Developer | Building Real-World Smart Solutions.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            <a href="#home" className="hover:underline">Home</a>
            <a href="#about" className="hover:underline">About</a>
            <a href="#skills" className="hover:underline">Skills</a>
            <a href="#projects" className="hover:underline">Projects</a>
            <a href="#achievements" className="hover:underline">Achievements</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6">
            <a href="https://wa.me/919123578642" target="_blank" rel="noreferrer" className="hover:text-accent">
              <WhatsappIcon className="h-6 w-6" />
            </a>
            <a href="https://www.instagram.com/iam.swethaa" target="_blank" rel="noreferrer" className="hover:text-accent">
              <Instagram className="h-6 w-6" />
            </a>
            <a href="sms:9123578642" target="_blank" rel="noreferrer" className="hover:text-accent">
              <MessageCircle className="h-6 w-6" />
            </a>
            <a href="https://www.linkedin.com/in/swethaprabhu14" target="_blank" rel="noreferrer" className="hover:text-accent">
              <Linkedin className="h-6 w-6" />
            </a>
            <a href="https://github.com/SwethaPrabhu14" target="_blank" rel="noreferrer" className="hover:text-accent">
              <Github className="h-6 w-6" />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-primary-foreground/70 mt-4">
            © {new Date().getFullYear()} Swetha Prabakaran. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
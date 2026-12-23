import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Github, Linkedin, Instagram, MessageCircle } from "lucide-react";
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

const ContactSection = () => {
  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6 text-primary" />,
      label: "Email",
      value: "prabhuswetha331@gmail.com",
      href: "mailto:prabhuswetha331@gmail.com"
    },
    {
      icon: <Phone className="h-6 w-6 text-primary" />,
      label: "Phone",
      value: "+91 91235 78642",
      href: "tel:+919123578642"
    },
    {
      icon: <MapPin className="h-6 w-6 text-primary" />,
      label: "Location",
      value: "11/35, 3 Nethaji Nagar, Panruti - Cuddalore, Tamil Nadu, 607106",
      href: "https://maps.google.com/?q=11/35,+3+Nethaji+Nagar,+Panruti,+Cuddalore,+Tamil+Nadu+607106"
    }
  ];

  const socialLinks = [
    {
      icon: <WhatsappIcon className="h-6 w-6" />,
      label: "WhatsApp",
      href: "https://wa.me/919123578642",
      username: "+91 91235 78642"
    },
    {
      icon: <Instagram className="h-6 w-6" />,
      label: "Instagram",
      href: "https://www.instagram.com/iam.swethaa",
      username: "@iam.swethaa"
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      label: "Message",
      href: "sms:9123578642",
      username: "+91 91235 78642"
    },
    {
      icon: <Linkedin className="h-6 w-6" />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/swethaprabhu14",
      username: "Swetha Prabakaran"
    },
    {
      icon: <Github className="h-6 w-6" />,
      label: "GitHub",
      href: "https://github.com/SwethaPrabhu14",
      username: "@SwethaPrabhu14"
    }
  ];

  return (
    <section id="contact" className="py-12 px-4 sm:px-6 lg:px-8 lg:py-14 bg-gradient-to-b from-background via-accent/20 to-background relative">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">
            Get In <span className="hero-text">Touch</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto">
            Have an Idea or Project in mind? Let’s Collaborate and Build Something Amazing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Left: Contact Info & Social */}
          <div className="space-y-5 animate-fade-in">
            <Card className="p-5 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl">
              <CardContent className="space-y-4">
                {contactInfo.map((info, index) => (
                  <a key={index} href={info.href} target="_blank" rel="noreferrer" className="flex items-center gap-4 group animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      <p className="font-semibold text-lg group-hover:text-primary transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </a>
                ))}
              </CardContent>
            </Card>

            <Card className="p-5 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl">
              <CardContent className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-accent transition-all duration-300 group hover:scale-105 animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 group-hover:rotate-12">
                      {social.icon}
                    </div>
                    <p className="text-sm font-medium text-center">{social.label}</p>
                  </a>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right: Contact Form */}
          <Card className="p-5 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <form 
              action="https://formsubmit.co/prabhuswetha331@gmail.com" 
              method="POST" 
              className="space-y-4"
            >
              {/* Protect from spam */}
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_next" value="https://yourwebsite.com/thanks" />

              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">Name</label>
                <Input id="name" name="name" placeholder="Your name" required className="transition-all duration-300 focus:ring-2 focus:ring-primary/20" />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <Input id="email" name="email" type="email" placeholder="your.email@example.com" required className="transition-all duration-300 focus:ring-2 focus:ring-primary/20" />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <Textarea id="message" name="message" placeholder="Tell me about your project..." required rows={4} className="resize-none transition-all duration-300 focus:ring-2 focus:ring-primary/20" />
              </div>
              <Button type="submit" className="w-full py-6 text-lg font-semibold rounded-xl hover:scale-105 transition-all duration-300">
                Send Message
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
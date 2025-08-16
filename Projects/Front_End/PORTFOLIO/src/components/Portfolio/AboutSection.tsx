import { Card, CardContent } from "@/components/ui/card";
import { Code, Brain, Layout, Terminal } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: <Code className="h-8 w-8 text-primary" />,
      title: "Programming & Problem-Solving",
      description:
        "Proficient in Python with strong debugging skills and algorithmic thinking to build efficient solutions."
    },
    {
      icon: <Brain className="h-8 w-8 text-primary" />,
      title: "AI & Emerging Technologies",
      description:
        "Hands-on experience with AI tools like Cursor AI, DeepSeek API, and OpenCV to create innovative solutions."
    },
    {
      icon: <Layout className="h-8 w-8 text-primary" />,
      title: "Front-End Development",
      description:
        "Skilled in HTML, CSS, JavaScript, and React.js for building responsive and user-friendly web applications."
    },
    {
      icon: <Terminal className="h-8 w-8 text-primary" />,
      title: "Tools & Platforms",
      description:
        "Experienced with Git & GitHub, VS Code, Linux OS, and Microsoft Office for productive development workflows."
    }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            About <span className="hero-text">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-1xl mx-auto leading-relaxed">
            As a developer driven by curiosity and precision, I specialize in Python, AI tools, and front-end technologies. I enjoy turning challenges into elegant solutions that combine innovation with usability.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold mb-4">My Journey</h3>
            <p className="text-muted-foreground leading-relaxed">
              From my school days, I have always been passionate about problem-solving and logical thinking, which earned me recognition as a Maths Olympiad Gold Medalist. This early achievement inspired me to pursue Computer Science, where I could combine creativity with technology. At IFET College of Engineering, I began exploring AI, IoT, and Web Development, applying my knowledge to projects that solve real-world problems such as AI-based product verification and intelligent vehicle safety systems.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Alongside academics, I have actively participated in coding contests, hackathons, and technical events, winning prizes and gaining hands-on experience. I have also strengthened my foundation through certifications in Python, JavaScript, Cybersecurity, and Data Science. Each milestone — from learning new tools to debugging complex challenges — has shaped me into a resilient, adaptable, and innovation-driven developer ready to make an impact in the tech world.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="card-elegant p-6 text-center">
                <CardContent className="p-0">
                  <div className="mb-4 flex justify-center">
                    {feature.icon}
                  </div>
                  <h4 className="font-semibold mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
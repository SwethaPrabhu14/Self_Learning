import { Card, CardContent } from "@/components/ui/card";
import { Code, Brain, Layout, Terminal } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: <Code className="h-8 w-8 text-primary" />,
      title: "Programming & Problem-Solving",
      description:
        "Proficient in Python with Strong Debugging Skills and Algorithmic thinking to Build Efficient Solutions."
    },
    {
      icon: <Brain className="h-8 w-8 text-primary" />,
      title: "AI/ML Emerging Technologies",
      description:
        "Knowledge in AI/ML Concepts and Algorithms, with Knowledge of Generative AI Technologies and their Application in Building Intelligent, Scalable, and Innovative Solutions."
    },
    {
      icon: <Layout className="h-8 w-8 text-primary" />,
      title: "Front-End Development",
      description:
        "Skilled in HTML, CSS, JavaScript, and React.js for Building Responsive and User-Friendly Web Applications."
    },
    {
      icon: <Terminal className="h-8 w-8 text-primary" />,
      title: "Tools & Platforms",
      description:
        "Experienced with Git & GitHub, VS Code, Linux & Windows OS, and Microsoft Office for Productive Development workflows."
    }
  ];

  return (
    <section id="about" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center sm:mb-12">
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl lg:text-4xl">
            About <span className="hero-text">Me</span>
          </h2>
          <p className="mx-auto max-w-3xl text-[17px] leading-7 text-muted-foreground">
            As a Software developer driven by Curiosity, Creativity, and a Strong Passion for Building Meaningful Digital Experiences.
          </p>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="animate-fade-in rounded-3xl border border-border/60 bg-gradient-to-br from-background/90 to-accent/20 p-6 shadow-sm sm:p-8">
            <h3 className="mb-4 text-[22px] font-semibold text-foreground">My Journey</h3>
            <div className="space-y-3 text-[15px] leading-6 text-muted-foreground text-justify">
              <p>
                From my Early Academic years, I have Consistently maintained Strong Academic Performaner. Driven by a Deep Interest in Logical Thinking and Problem-Solving, which Earned me Recognition as a Maths Olympiad Prize winner. This Passion Naturally Extended into Coding, where I Actively Participated in Coding Contest and Secured Second Prize for my Debugging and Problem-Solving abilities. I further Strengthened my Skills by Practicing on Platforms like GeeksforGeeks, HackerRank, and LeetCode. Building a Solid foundation in Algorithms, Critical-Thinking, and Efficient Coding Practices. Alongside this I Engaged in Paper Presentations, Hackathons, and Technical events. Enhancing Both my Technical Expertise and My Ability to Perform in Competitive Environments.              </p>
              <p>
                Currently, I am focused on developing an "AI-driven IoT framework for Vehicle Safety and Health Monitoring System", a Project that reflects my interest in Creating Intelligent and Impactful Systems. By integrating AI with real-time data-I aim to Predict Potential Faults, Enhanced Safety, and Delivers Smart Monitoring Solutions. Through Continuous learning, Hands-on Experience, and Consistent Dedication. I am growing as a Resilient and Innovation-driven developer, Committed to Building Scalable Solutions that make a meaningful impact in the Tech Industry.              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group rounded-2xl border border-border/60 bg-background/80 p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <CardContent className="p-0">
                  <div className="mb-3 flex justify-center">
                    <div className="rounded-full bg-primary/10 p-2 transition-colors duration-300 group-hover:bg-primary/20">
                      {feature.icon}
                    </div>
                  </div>
                  <h4 className="mb-2 text-[15px] font-semibold text-foreground">{feature.title}</h4>
                  <p className="text-sm leading-6 text-muted-foreground">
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
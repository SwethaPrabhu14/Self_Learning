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
      title: "AI & Emerging Technologies",
      description:
        "Hands-on Experience with AI tools like Cursor AI, DeepSeek API, and OpenCV to Create Innovative Solutions."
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
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            About <span className="hero-text">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-1xl mx-auto leading-relaxed">
            As a Software Developer driven by Curiosity and Precision. I Specialize in Python, AI tools, and Frontend Technologies. I Enjoy Turning Challenges into Elegant Solutions that Combine Innovation with Usability.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-2xl font-semibold mb-4">My Journey</h3>
            <p className="text-muted-foreground leading-relaxed text-justify">
              From my Early Academic years, I have Consistently maintained Strong Academic performaner. Driven by a Deep Interest in Logical Thinking and Problem-Solving, which Earned me Recognition as a Maths Olympiad Prize winner. This Passion Naturally Extended into Coding, where I Actively Participated in Coding Contest and Secured Second Prize for my Debugging and Problem-Solving abilities. I further Strengthened my Skills by Practicing on Platforms like GeeksforGeeks, HackerRank, and LeetCode. Building a Solid foundation in Algorithms, Critical-Thinking, and Efficient Coding Practices. Alongside this I Engaged in Paper Presentations, Hackathons, and Technical events. Enhancing Both my Technical Expertise and My Ability to Perform in Competitive Environments.
            </p>
            <p className="text-muted-foreground leading-relaxed text-justify">
              Currently, I am focused on developing an "AI-driven IoT framework for Vehicle Safety and Health Monitoring System", a Project that reflects my interest in Creating Intelligent and Impactful Systems. By integrating AI with real-time data-I aim to Predict Potential Faults, Enhanced Safety, and Delivers Smart Monitoring Solutions. Through Continuous learning, Hands-on Experience, and Consistent Dedication. I am growing as a Resilient and Innovation-driven developer, Committed to Building Scalable Solutions that make a meaningful impact in the Tech Industry.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="card-elegant p-6 text-center animate-fade-in hover:scale-105 transition-all duration-300" style={{ animationDelay: `${index * 0.2}s` }}>
                <CardContent className="p-0">
                  <div className="mb-4 flex justify-center group">
                    <div className="p-2 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                      {feature.icon}
                    </div>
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
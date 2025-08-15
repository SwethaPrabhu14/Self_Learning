import { Card, CardContent } from "@/components/ui/card";
import { Code, Palette, Smartphone, Users } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: <Code className="h-8 w-8 text-primary" />,
      title: "Clean Code",
      description: "Writing maintainable, scalable code with best practices and modern patterns."
    },
    {
      icon: <Palette className="h-8 w-8 text-primary" />,
      title: "Creative Design", 
      description: "Crafting beautiful user interfaces that are both functional and visually appealing."
    },
    {
      icon: <Smartphone className="h-8 w-8 text-primary" />,
      title: "Responsive",
      description: "Building applications that work seamlessly across all devices and screen sizes."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "User Focused",
      description: "Prioritizing user experience and accessibility in every project I create."
    }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            About <span className="hero-text">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm a passionate developer with over 5 years of experience building web applications. 
            I love turning complex problems into simple, beautiful solutions that users enjoy.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold mb-4">My Journey</h3>
            <p className="text-muted-foreground leading-relaxed">
              Started my journey in web development during college, where I discovered my passion 
              for creating digital experiences. Since then, I've worked with startups and 
              established companies, helping them bring their ideas to life.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I specialize in modern JavaScript frameworks, particularly React and Node.js, 
              and I'm always excited to learn new technologies and tackle challenging projects.
            </p>
            <div className="pt-4">
              <h4 className="font-semibold mb-2">When I'm not coding:</h4>
              <ul className="text-muted-foreground space-y-1">
                <li>• Reading tech blogs and staying updated with industry trends</li>
                <li>• Contributing to open source projects</li>
                <li>• Playing guitar and exploring new music</li>
                <li>• Hiking and outdoor photography</li>
              </ul>
            </div>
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
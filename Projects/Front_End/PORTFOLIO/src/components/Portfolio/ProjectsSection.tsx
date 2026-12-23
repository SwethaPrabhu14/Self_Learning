import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Globe, Cpu } from "lucide-react";

const ProjectsSection = () => {
  const projects = [
    {
      category: "AI & IoT",
      icon: <Cpu className="h-5 w-5" />,
      title: "AI-Driven IoT Framework for Vehicle Safety and Health Monitoring System",
      description:
        "Developed an AI-driven IoT Framework for Real-Time Vehicle Safety and Health monitoring System. It analyzes Sensor data to detect Fuel leakage, Overheating, Speed anomalies, and Electrical faults, with Predictive alerts and an Interactive Dashboard.",
      technologies: [
        "Python",
        "AI/ML Algorithms",
        "IoT Simulation",
        "React.js",
        "Interactive Dashboard",
      ],
    },
    {
      category: "Web Development",
      icon: <Globe className="h-5 w-5" />,
      title: "E-Commerce Learning Website",
      description:
        "Developed a Responsive E-Commerce Learning Platform during a 24-hour National-Level Hackathon, along with Personal and Client-based Projects such as GYM and Cab booking websites, a Calculator, Portfolio, and To-do application.",
      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React.js",
        "DeepSeek API",
      ],
    },
    {
      category: "Deep Learning",
      icon: <Brain className="h-5 w-5" />,
      title: "Advanced Deep Learning for Authentic Product Verification",
      description:
        "Developed a Deep Learning-based Product Verification System using CNN Algorithms to analyze Product Images, Identify Counterfeit Products, and Support Accurate and Reliable Product Authentication.",
      technologies: [
        "Python",
        "Deep Learning (CNN)",
        "REST API",
        "Postman",
      ],
    },
  ];

  const experiences = [
    {
      title: "Web Development and Hosting",
      organization: "Techcellent Solutions, Puducherry",
      duration: "1 Month | 28 Dec 2024 - 23 Jan 2025",
      description:
        "Completed one-month In-plant Training in Web development and Hosting. Gained Practical exposure to Web development Concepts, Website hosting Processes, and Modern web technologies.",
    },
    {
      title: "Build & Fly Your Own Drone",
      organization: "AIC-PEC Foundation & IFET College of Engineering",
      duration: "2 Days | 03 July 2024 - 06 July 2024",
      description:
        "Explored Drone Design and Development Concepts, Including UAV Components, Hardware integration, Flight control mechanisms, and Fundamental drone technology.",
    },
    {
      title: "Build & Develop Your Own Arduino",
      organization: "Atal Incubation Centre-PEC Foundation",
      duration: "2 Days | 16 May 2025 - 17 May 2025",
      description:
        "Gained Hands-on Experience in Arduino-based Embedded Systems, Microcontroller Programming, Electronic Circuit design, and Sensor interfacing.",
    },
  ];

  return (
    <section
      id="projects"
      className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-accent/10 to-background"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 text-center sm:mb-12">
          <h2 className="mb-2 text-2xl font-bold sm:text-3xl lg:text-4xl">
            My <span className="hero-text">Featured</span> Projects
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Selected Projects Demonstrating my Experience in Software Development, Artificial Intelligence, IoT, and Responsive web applications.
          </p>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {projects.map((project, idx) => (
            <Card
              key={idx}
              className="group flex min-h-[20rem] flex-col overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-background/95 to-accent/25 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl animate-fade-in"
              style={{ animationDelay: `${idx * 0.2}s` }}
            >
              <CardHeader className="px-6 pb-4 pt-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-105 group-hover:bg-primary/15">
                    {project.icon}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                      {project.category}
                    </span>
                    <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-muted-foreground">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
                <CardTitle className="text-lg font-semibold leading-7 text-foreground sm:text-xl">
                  {project.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col px-6 pb-6 pt-0">
                <p className="mb-5 flex-1 text-sm leading-7 text-muted-foreground sm:text-[15px]">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech, i) => (
                    <Badge
                      key={i}
                      variant="outline"
                      className="rounded-full border-primary/20 px-2 py-0.5 text-[10px] transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mb-8 text-center sm:mb-10">
          <h3 className="mb-3 text-xl font-bold sm:text-2xl">
            Internship/ In-Plant Training/ Workshop Experience
          </h3>
          <p className="mx-auto max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Practical Learning Experiences that Strengthened my Technical and Hands-on Skills.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {experiences.map((experience, index) => (
            <Card
              key={experience.title}
              className="group rounded-2xl border border-border/60 bg-gradient-to-br from-background/90 to-accent/20 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-lg animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-right text-[11px] font-medium text-muted-foreground">
                  {experience.duration}
                </span>
              </div>
              <h4 className="mb-2 text-lg font-semibold leading-7 text-foreground">
                {experience.title}
              </h4>
              <p className="mb-4 text-sm font-medium leading-6 text-primary">
                {experience.organization}
              </p>
              <p className="text-sm leading-7 text-muted-foreground">
                {experience.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
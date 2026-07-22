import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Advanced Deep Learning for Authentic Product Verification",
      description:
        "Designed and Developed a Deep learning-based System to Verify Product authenticity by Analyzing visual features from Product images, helping detect Counterfeit Products and improve Verification Accuracy.",
      image: "DeepLearning.jpeg",
      technologies: [
        "Python",
        "Deep Learning Algorithms (CNN)",
        "REST API",
        " Postman",
      ],
    },
    {
      title: "E-Commerce Learning Website",
      description:
        "Developed Multiple Responsive Web applications including an E-Commerce learning Platform during a 24hrs-Hackathon, Client-based Web projects and Personal Projects such as a Gym and Cab Booking Website, Calculator, Portfolio, and To-Do Application enhancing Practical experience in Modern Web development.",
      image: "E-Commerce.jpeg",
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "React.js",
        "DeepSeek API",
      ],
    },
    {
      title:
        "AI-Driven IoT Framework for Vehicle Safety and Health Monitoring System",
      description:
        "Developed an AI-driven IoT System to monitor Vehicle Health and Safety in Real-Time. The System Collects Sensor data to detect issues such as Fuel Leakage, Overheating, Speed anomalies, and Electrical faults, While Providing Predictive alerts and Live monitoring through a Dashboard. ",
      image: "Iot.jpeg",
      technologies: ["Python", "Machine Learning Algorithms", "IoT Simulation", "React.js", "Interactive Dashboard"],
    },
  ];

  const certificates = [
    { title: "HackerRank - Python Gold Badge", image: "/Certificates/GoldBadge.jpeg" },
    { title: "Cisco Certificate in Introduction to Data Science", image: "/Certificates/DataScience.jpeg" },
    { title: "Cisco Certificate in Introduction to Cybersecurity", image: "/Certificates/Cybersecurity.jpeg" },
    { title: "Certificate of Python in HackerRank", image: "/Certificates/Python(Basic).jpeg" },
    { title: "Certificate of Problem Solving in Python in HackerRank", image: "/Certificates/ProblemSolving.jpeg" },
    { title: "Certificate of HTML, CSS in Guvi", image: "/Certificates/HTML&CSS.jpeg" },
    { title: "Certificate of JavaScript in Guvi", image: "/Certificates/Javascript.jpeg" },
    { title: "Gold Medalist - SOF International Mathematics Olympiad (Dec 2014)", image: "/Certificates/MathsOlympiad.jpeg" },
    { title: "2nd Prize - Mysticode Code Debugging at SRM Valliammai Engineering College", image: "/Certificates/Mysticode.jpeg" },
    { title: "Certificate of Participation - Coding Contest, SRM Institute of Technology", image: "/Certificates/CodingContest.jpeg" },
    { title: "Certificate of Participation - Paper Presentation at CIT", image: "/Certificates/PaperPresentation.jpeg" },
    { title: "Certificate of Participation - Hack the Vault Hackathon at Nandha College", image: "/Certificates/Hackathon.jpeg" },
    { title: "Certificate of Participation - Hackzilla Hackathon at KPR College", image: "/Certificates/Hackathon2.jpeg" },
    { title: "Certificate of Participation - Drone Technology at PEC College", image: "/Certificates/Drone.jpeg" },
    { title: "Arduino Programming Training - PEC College", image: "/Certificates/Arudino.jpeg" },
    { title: "Certificate of Participation - Web Development & Hosting Internship at Techcellent Solutions", image: "/Certificates/Internship.jpeg" },
  ];

  return (
    <section
      id="projects"
      className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-accent/10 to-background"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center sm:mb-10">
          <h2 className="mb-2 text-2xl font-bold sm:text-3xl lg:text-4xl">
            My <span className="hero-text">Project</span> Works
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-muted-foreground">
           Showcase of Projects reflecting my Experience in Development, Artificial Intelligence, and Problem-Solving.
          </p>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {projects.map((project, idx) => (
            <Card
              key={idx}
              className="group overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-background/90 to-accent/20 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg animate-fade-in"
              style={{ animationDelay: `${idx * 0.2}s` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-950/5">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
              </div>
              <CardHeader className="px-3 pb-2 pt-3">
                <CardTitle className="text-sm font-semibold text-center text-foreground sm:text-base">
                  {project.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-3 pb-3 pt-0">
                <p className="mb-2 text-xs leading-relaxed text-muted-foreground text-justify">
                  {project.description}
                </p>
                <div className="flex flex-wrap justify-center gap-1">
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

        <div className="mb-6 text-center sm:mb-8">
          <h3 className="mb-2 text-xl font-bold sm:text-2xl">Certificates & Recognitions</h3>
          <p className="mx-auto max-w-2xl text-sm text-muted-foreground">
            Milestones and Achievements that reflect my Growth and Dedication.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {certificates.map((cert, i) => (
            <Card
              key={i}
              className="group overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-background/90 to-accent/20 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg animate-fade-in"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-950/5">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
              </div>
              <CardContent className="px-3 py-2.5 text-center">
                <p className="text-[11px] font-medium leading-tight text-foreground sm:text-xs">
                  {cert.title}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <a
            href="/Certificates/My_Certification.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition duration-300 hover:bg-primary/90"
          >
            View All Certificates (PDF)
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Advanced Deep Learning for Authentic Product Verification",
      description:
        "Designed and Developed a Deep Learning-Based System to Verify Product Authenticity by Analyzing Visual features from Product Images, Helping detect Counterfeit Products and Improve Verification Accuracy.",
      image: "DeepLearning.jpeg",
      technologies: [
        "Python",
        "OpenCV",
        "Deep Learning Algorithms",
      ],
    },
    {
      title: "E-Commerce Learning Website",
      description:
        "Developed Multiple Responsive Web Applications including an E-Commerce Learning Patform during a Hackathon, Client-based Web Projects, and Personal Projects such as a Calculator, Gym Website, Cab Booking Website, Food Stall Website, Portfolio, and To-Do Application. Enhancing Practical Experience in Modern Web development.",
      image: "E-Commerce.jpeg",
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "React.js",
        "Cursor AI",
        "DeepSeek API",
      ],
    },
    {
      title:
        "AI-Driven IoT Framework for Vehicle Safety and Health Monitoring System",
      description:
        "Developed an AI-Driven IoT System to Monitor Vehicle Health and Safety in Real-Time. The System Collects Sensor Data to Detect Issues Such as Fuel leakage, Overheating, Speed anomalies, and Electrical faults. While Providing Predictive Alerts and Live Monitoring through a Cloud-Based Dashboard.",
      image: "Iot.jpeg",
      technologies: ["AI Algorithms", "IoT Sensors", "Arduino", "React.js", "Cloud Dashboard"],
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
      className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-accent/10 to-background"
    >
      <div className="max-w-6xl mx-auto">
        {/* -------- Projects Section -------- */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            My <span className="hero-text">Project</span> Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {projects.map((project, idx) => (
            <Card
              key={idx}
              className="card-elegant overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 rounded-xl hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${idx * 0.2}s` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-xl bg-slate-950/5">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <CardHeader className="p-3">
                <CardTitle className="text-lg font-semibold text-center">
                  {project.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-3">
                <p className="text-muted-foreground mb-3 text-xs leading-relaxed text-justify">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1 justify-center">
                  {project.technologies.map((tech, i) => (
                    <Badge
                      key={i}
                      variant="outline"
                      className="text-[10px] px-2 py-0.5 hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* -------- Certificates Section -------- */}
        <div className="text-center mb-8">
          <h3 className="text-4xl font-bold mb-1">Certificates & Recognitions</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {certificates.map((cert, i) => (
            <Card
              key={i}
              className="overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 rounded-xl hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="relative w-full aspect-[4/3] group overflow-hidden rounded-t-xl bg-slate-950/5">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-contain rounded-t-xl transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <CardContent className="p-3 text-center">
                <p className="font-medium text-xs sm:text-sm leading-tight">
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
            className="inline-block mt-4 px-4 py-2 bg-primary text-white rounded-lg shadow hover:bg-primary/90 transition"
          >
            View All Certificates (PDF)
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
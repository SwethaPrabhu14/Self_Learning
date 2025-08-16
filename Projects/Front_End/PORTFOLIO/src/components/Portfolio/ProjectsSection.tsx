import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Advanced Deep Learning for Product Verification",
      description:
        "Developed a deep-learning system with Python & OpenCV for product authenticity verification, along with Python-based Student Management and AQI Prediction projects.",
      image: "/public/DeepLearning.jpeg",
      technologies: [
        "Python",
        "OpenCV",
        "Deep Learning",
        "Data Analytics",
        "Machine Learning",
      ],
    },
    {
      title: "E-Commerce Learning Website",
      description:
        "Developed multiple front-end projects (Calculator, To-do app, GYM & Cab websites) and built an AI-powered e-commerce site using Cursor AI and DeepSeek API.",
      image: "/public/E-Commerce.jpeg",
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
        "AI & IoT-Based Intelligent Vehicle Safety & Health Monitoring System",
      description:
        "Designed a vehicle safety and health monitoring system with Arduino, GPS, sensors, React.js & Firebase for real-time alerts on faults, speed violation, fuel leaks and temperature anomalies.",
      image: "/public/Iot.jpeg",
      technologies: ["Arduino UNO", "Sensors", "GPS", "React.js", "Firebase"],
    },
  ];

  const certificates = [
    { title: "HackerRank Python Gold Badge", image: "/Certificates/GoldBadge.jpeg" },
    { title: "Cisco Certificate in Introduction to Data Science", image: "/Certificates/DataScience.jpeg" },
    { title: "Cisco Certificate in Introduction to Cybersecurity", image: "/Certificates/Cybersecurity.jpeg" },
    { title: "Certificate of Python in HackerRank", image: "/Certificates/Python(Basic).jpeg" },
    { title: "Certificate of Problem Solving in Python in HackerRank", image: "/Certificates/ProblemSolving.jpeg" },
    { title: "Certificate of HTML, CSS in Guvi", image: "/Certificates/HTML&CSS.jpeg" },
    { title: "Certificate of JavaScript in Guvi", image: "/Certificates/Javascript.jpeg" },
    { title: "Gold Medalist - SOF International Mathematics Olympiad (Dec 2014)", image: "/Certificates/MathsOlympiad.jpeg" },
    { title: "2nd Prize - Mysticode Code Debugging at SRM Valliammai Engg. College", image: "/Certificates/Mysticode.jpeg" },
    { title: "Certificate of Participation - Coding Contest, SRM Institute of Technology", image: "/Certificates/CodingContest.jpeg" },
    { title: "Certificate of Participation - Paper Presentation at CIT", image: "/Certificates/PaperPresentation.jpeg" },
    { title: "Certificate of Participation - Hack the Vault Hackathon at Nandha College", image: "/Certificates/Hackathon.jpeg" },
    { title: "Certificate of Participation - Drone Technology at PEC College", image: "/Certificates/Drone.jpeg" },
    { title: "Certificate of Participation - Web Development & Hosting Internship at Techcellent Solutions", image: "/Certificates/Internship.jpeg" },
    { title: "Arduino Programming Training - PEC College", image: "/Certificates/Arudino.jpeg" },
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
              className="card-elegant overflow-hidden shadow-md hover:shadow-lg transition rounded-xl"
            >
              <div className="relative h-32">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader className="p-3">
                <CardTitle className="text-lg font-semibold text-center">
                  {project.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-3">
                <p className="text-muted-foreground mb-3 text-xs leading-relaxed text-center">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1 justify-center">
                  {project.technologies.map((tech, i) => (
                    <Badge
                      key={i}
                      variant="outline"
                      className="text-[10px] px-2 py-0.5"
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

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 mb-8">
          {certificates.map((cert, i) => (
            <Card
              key={i}
              className="overflow-hidden shadow-md hover:shadow-lg transition rounded-xl"
            >
              <div className="relative w-full h-44 group">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover rounded-md transition-transform duration-300 group-hover:scale-105"
                />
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
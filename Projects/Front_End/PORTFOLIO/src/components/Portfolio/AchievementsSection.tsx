import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";

const achievements = [
  { category: "Technical", title: "HackerRank - Python Gold Badge", image: "/Certificates/GoldBadge.jpeg" },
  { category: "Technical", title: "Cisco - Introduction to Data Science", image: "/Certificates/DataScience.jpeg" },
  { category: "Technical", title: "Cisco - Introduction to Cybersecurity", image: "/Certificates/Cybersecurity.jpeg" },
  { category: "Technical", title: "HackerRank - Python (Basic)", image: "/Certificates/Python(Basic).jpeg" },
  { category: "Technical", title: "HackerRank - Problem Solving (Basic)", image: "/Certificates/ProblemSolving.jpeg" },
  { category: "Technical", title: "GUVI - HTML & CSS", image: "/Certificates/HTML&CSS.jpeg" },
  { category: "Technical", title: "GUVI - JavaScript", image: "/Certificates/Javascript.jpeg" },
  { category: "Awards", title: "SOF - International Mathematics Olympiad (Gold Medal)", image: "/Certificates/MathsOlympiad.jpeg" },
  { category: "Awards", title: "Second Prize - Mysticode (Code Debugging)", image: "/Certificates/Mysticode.jpeg" },
  { category: "Competitions", title: "Coding Contest Participation", image: "/Certificates/CodingContest.jpeg" },
  { category: "Competitions", title: "Paper Presentation Participation", image: "/Certificates/PaperPresentation.jpeg" },
  { category: "Hackathons", title: "HacktheVault 2025 : 24-hour National-Level Hackathon", image: "/Certificates/Hackathon.jpeg" },
  { category: "Hackathons", title: "Hackzilla : 24-hour Hackathon", image: "/Certificates/Hackathon2.jpeg" },
  { category: "Workshops", title: "Build & Fly Your Own Drone - Workshop", image: "/Certificates/Drone.jpeg" },
  { category: "Workshops", title: "Build & Develop Your Own Arduino - Workshop", image: "/Certificates/Arudino.jpeg" },
  { category: "Training", title: "Web Development & Hosting - Internship / In-Plant Training", image: "/Certificates/Internship.jpeg" },
];

const Achievements = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const visibleAchievements =
    activeFilter === "All"
      ? achievements
      : achievements.filter((achievement) => achievement.category === activeFilter);

  return (
    <section
      id="achievements"
      className="bg-gradient-to-b from-background via-accent/10 to-background px-4 py-14 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center sm:mb-10">
          <h2 className="mb-3 text-3xl font-bold sm:text-4xl">
            My <span className="hero-text">Achievements</span> &amp; Recognition
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            A Collection of Certifications, Awards, Hackathons, and Technical Workshops that Highlight my Continuous learning and Growth.
          </p>
        </div>

        <div className="mx-auto mb-7 flex w-full max-w-2xl flex-wrap justify-center gap-2" aria-label="Filter achievements">
          {["All", "Technical", "Awards", "Competitions", "Hackathons", "Workshops", "Training"].map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`rounded-full border px-3 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                activeFilter === filter
                  ? "border-primary bg-primary text-primary-foreground shadow-md"
                  : "border-border/70 bg-background/70 text-muted-foreground hover:border-primary/40 hover:bg-accent hover:text-foreground"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {visibleAchievements.map((achievement, index) => (
            <Card
              key={achievement.title}
              className="group overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-background/90 to-accent/20 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-accent/20">
                <img
                  src={achievement.image}
                  alt={achievement.title}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
              <CardContent className="min-h-24 px-4 py-4 text-center">
                <span className="mb-2 inline-flex rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-primary">
                  {achievement.category}
                </span>
                <p className="text-xs font-medium leading-5 text-foreground sm:text-sm">
                  {achievement.title}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="/Certificates/My_Certification.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg"
          >
            View My Certificates
          </a>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
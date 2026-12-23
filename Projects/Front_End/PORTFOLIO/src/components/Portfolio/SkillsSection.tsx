import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart3,
  Brain,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  FileText,
  GitBranch,
  MessageCircle,
  Monitor,
  Palette,
  Presentation,
  Search,
  Sparkles,
  TerminalSquare,
  TimerReset,
  Users,
  WandSparkles,
} from "lucide-react";

const SKILL_GROUPS = [
  {
    type: "technical",
    title: "Programming Languages",
    items: [
      { label: "Python", icon: <Code2 className="h-4 w-4" /> },
      { label: "SQL", icon: <Database className="h-4 w-4" /> },
    ],
  },
  {
    type: "technical",
    title: "AI & Machine Learning",
    items: [
      { label: "AI Concepts", icon: <Brain className="h-4 w-4" /> },
      { label: "Generative AI Tools", icon: <Sparkles className="h-4 w-4" /> },
      { label: "Machine Learning Algorithms", icon: <WandSparkles className="h-4 w-4" /> },
    ],
  },
  {
    type: "technical",
    title: "Front-end Development",
    items: [
      { label: "HTML5", icon: <Code2 className="h-4 w-4" /> },
      { label: "CSS3", icon: <Palette className="h-4 w-4" /> },
      { label: "JavaScript", icon: <Code2 className="h-4 w-4" /> },
      { label: "React.js", icon: <Cpu className="h-4 w-4" /> },
    ],
  },
  {
    type: "technical",
    title: "MS Office & Data Visualization",
    items: [
      { label: "MS Word", icon: <FileText className="h-4 w-4" /> },
      { label: "MS Excel", icon: <FileSpreadsheet className="h-4 w-4" /> },
      { label: "MS PowerPoint", icon: <Presentation className="h-4 w-4" /> },
      { label: "MS Power BI", icon: <BarChart3 className="h-4 w-4" /> },
    ],
  },
  {
    type: "technical",
    title: "Database Management System",
    items: [
      { label: "MySQL", icon: <Database className="h-4 w-4" /> },
      { label: "MongoDB", icon: <Database className="h-4 w-4" /> },
    ],
  },
  {
    type: "technical",
    title: "Operating System",
    items: [
      { label: "Linux", icon: <Monitor className="h-4 w-4" /> },
      { label: "Windows", icon: <Monitor className="h-4 w-4" /> },
    ],
  },
  {
    type: "technical",
    title: "Tools & Technologies Used",
    items: [
      { label: "Git", icon: <GitBranch className="h-4 w-4" /> },
      { label: "GitHub", icon: <GitBranch className="h-4 w-4" /> },
      { label: "Visual Studio Code", icon: <TerminalSquare className="h-4 w-4" /> },
    ],
  },
  {
    type: "soft",
    title: "Soft Skills",
    items: [
      { label: "Problem-Solving & Analytical Thinking", icon: <Brain className="h-4 w-4" /> },
      { label: "Effective Communication", icon: <MessageCircle className="h-4 w-4" /> },
      { label: "Teamwork & Collaboration", icon: <Users className="h-4 w-4" /> },
      { label: "Quick Learning & Adaptability", icon: <WandSparkles className="h-4 w-4" /> },
      { label: "Time Management", icon: <TimerReset className="h-4 w-4" /> },
      { label: "Leadership & Decision-Making", icon: <Users className="h-4 w-4" /> },
    ],
  },
];

const SkillsSection = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleGroups = SKILL_GROUPS.map((group) => ({
    ...group,
    items: group.title.toLowerCase().includes(normalizedQuery)
      ? group.items
      : group.items.filter((item) =>
          item.label.toLowerCase().includes(normalizedQuery)
        ),
  })).filter(
    (group) =>
      (activeFilter === "all" || group.type === activeFilter) &&
      (normalizedQuery === "" ||
        group.title.toLowerCase().includes(normalizedQuery) ||
        group.items.length > 0)
  );
  const visibleSkillCount = visibleGroups.reduce(
    (total, group) => total + group.items.length,
    0
  );

  return (
    <section id="skills" className="bg-accent/30 px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">
            My <span className="hero-text">Skills</span>
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            A Focused Collection of my Technical Capabilities and Professional Strengths.
          </p>
        </div>

        <Card className="card-elegant overflow-hidden border-border/70">
          <CardHeader className="border-b border-border/60 bg-gradient-to-r from-primary/10 via-background to-accent/30 px-4 py-5 sm:px-6">
            <CardTitle className="mx-auto mb-4 text-center text-lg font-semibold text-primary sm:text-xl">
              Technical Skills & Professional Strengths
            </CardTitle>
            <div
              className="mx-auto flex w-full max-w-md rounded-xl border border-border/70 bg-background/70 p-1"
              aria-label="Filter skills"
            >
              {[
                { value: "all", label: "All Skills" },
                { value: "technical", label: "Technical" },
                { value: "soft", label: "Soft Skills" },
              ].map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  aria-pressed={activeFilter === filter.value}
                  className={`flex-1 rounded-lg px-2 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                    activeFilter === filter.value
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
            <div className="relative mx-auto mt-3 w-full max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search a skill or category..."
                aria-label="Search skills"
                className="h-11 w-full rounded-xl border border-border/70 bg-background/80 pl-10 pr-4 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-primary/60 focus:ring-2 focus:ring-primary/15"
              />
            </div>
          </CardHeader>
          <CardContent className="px-3 py-4 sm:px-5 sm:py-6">
            {visibleGroups.length > 0 ? (
              <>
                <p className="mb-3 text-xs font-medium text-muted-foreground sm:text-sm">
                  Showing {visibleSkillCount} {visibleSkillCount === 1 ? "skill" : "skills"}
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
              {visibleGroups.map((group, groupIndex) => (
                <div
                  key={group.title}
                  className="group relative flex min-h-44 flex-col overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-background/95 to-accent/25 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl animate-fade-in"
                  style={{ animationDelay: `${groupIndex * 0.07}s` }}
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/80 via-primary/30 to-transparent opacity-80" />
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h3 className="text-sm font-semibold leading-5 text-foreground sm:text-base">
                      {group.title}
                    </h3>
                    <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary">
                      {group.items.length}
                    </span>
                  </div>
                  <div className="grid flex-1 gap-2">
                    {group.items.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-2.5 rounded-xl border border-border/50 bg-background/75 px-3 py-2.5 text-xs font-medium text-foreground shadow-sm transition-all duration-300 hover:border-primary/40 hover:bg-primary/5 hover:text-primary hover:shadow-md sm:text-sm"
                      >
                        <span className="shrink-0 rounded-lg bg-primary/10 p-2 text-primary transition-all duration-300 group-hover:bg-primary/15 group-hover:scale-105">
                          {item.icon}
                        </span>
                        <span className="leading-5">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
                </div>
              </>
            ) : (
              <div className="rounded-2xl border border-dashed border-border/70 bg-accent/20 px-4 py-10 text-center">
                <Search className="mx-auto mb-3 h-7 w-7 text-muted-foreground" />
                <p className="font-semibold text-foreground">No matching skills found</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try another name or choose “All Skills”.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default SkillsSection;
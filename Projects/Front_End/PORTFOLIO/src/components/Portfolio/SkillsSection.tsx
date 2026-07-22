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
  Sparkles,
  TerminalSquare,
  TimerReset,
  Users,
  WandSparkles,
} from "lucide-react";

const SKILL_GROUPS = [
  {
    title: "Programming Languages",
    items: [
      { label: "Python", icon: <Code2 className="h-4 w-4" /> },
      { label: "SQL", icon: <Database className="h-4 w-4" /> },
    ],
  },
  {
    title: "Frontend Development",
    items: [
      { label: "HTML", icon: <Code2 className="h-4 w-4" /> },
      { label: "CSS", icon: <Palette className="h-4 w-4" /> },
      { label: "React.js", icon: <Cpu className="h-4 w-4" /> },
      { label: "Generative AI Tools", icon: <Sparkles className="h-4 w-4" /> },
    ],
  },
  {
    title: "MS Office & Data Visualization",
    items: [
      { label: "MS Word", icon: <FileText className="h-4 w-4" /> },
      { label: "MS Excel", icon: <FileSpreadsheet className="h-4 w-4" /> },
      { label: "MS PowerPoint", icon: <Presentation className="h-4 w-4" /> },
      { label: "Power BI", icon: <BarChart3 className="h-4 w-4" /> },
    ],
  },
  {
    title: "Database Management System",
    items: [
      { label: "MySQL", icon: <Database className="h-4 w-4" /> },
      { label: "MongoDB", icon: <Database className="h-4 w-4" /> },
    ],
  },
  {
    title: "Operating System",
    items: [
      { label: "Linux", icon: <Monitor className="h-4 w-4" /> },
      { label: "Windows", icon: <Monitor className="h-4 w-4" /> },
    ],
  },
  {
    title: "Tools & Technologies Used",
    items: [
      { label: "Git", icon: <GitBranch className="h-4 w-4" /> },
      { label: "GitHub", icon: <GitBranch className="h-4 w-4" /> },
      { label: "Visual Studio Code", icon: <TerminalSquare className="h-4 w-4" /> },
    ],
  },
  {
    title: "Soft Skills",
    items: [
      { label: "Communication", icon: <MessageCircle className="h-4 w-4" /> },
      { label: "Teamwork", icon: <Users className="h-4 w-4" /> },
      { label: "Problem Solving", icon: <Brain className="h-4 w-4" /> },
      { label: "Time Management", icon: <TimerReset className="h-4 w-4" /> },
      { label: "Adaptability", icon: <WandSparkles className="h-4 w-4" /> },
      { label: "Quick Learning", icon: <Sparkles className="h-4 w-4" /> },
    ],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-12 px-4 sm:px-6 lg:px-8 bg-accent/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">
            My <span className="hero-text">Skills</span>
          </h2>
        </div>

        <Card className="card-elegant mb-8 overflow-hidden border-border/70">
          <CardHeader className="border-b border-border/60 bg-gradient-to-r from-primary/10 via-background to-background px-3 py-4 sm:px-5">
            <CardTitle className="text-lg text-center font-semibold text-primary max-w-3xl mx-auto sm:text-xl">
              Technical Skills & Tools
            </CardTitle>
          </CardHeader>
          <CardContent className="px-3 py-3 sm:px-5 sm:py-4">
            <div className="space-y-2.5">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="group grid gap-2.5 rounded-2xl border border-border/60 bg-gradient-to-br from-background/90 to-accent/20 p-2.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:grid-cols-[180px_1fr] md:p-3"
                >
                  <div className="flex items-center rounded-xl bg-primary/10 px-2.5 py-2 text-xs font-semibold text-primary transition-all duration-300 group-hover:bg-primary/20 sm:text-sm">
                    {group.title}
                  </div>
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-2 rounded-xl border border-border/60 bg-background/80 px-2.5 py-2 text-xs font-medium text-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-primary/5 hover:text-primary sm:text-sm"
                      >
                        <span className="rounded-full bg-primary/10 p-1.5 text-primary transition-all duration-300 group-hover:bg-primary/20">
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default SkillsSection;
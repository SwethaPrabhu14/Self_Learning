import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Bug, Globe, Database, FileText, FileSpreadsheet, Presentation, Github, Terminal, Cpu } from "lucide-react";

const LOGO = {
  python: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  html: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  css: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  javascript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  reactjs: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  nodejs: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  mysql: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  mongodb: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  powerbi: "https://img.icons8.com/color/48/power-bi.png",
  git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  github: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  vscode: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
  linux: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
  windows: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg",
};

const RAW_SKILLS_IN_ORDER = [
  { key: "python", label: "Python", logo: LOGO.python },
  { key: "problem-solving", label: "Problem Solving", icon: <Brain className="h-10 w-10" /> },
  { key: "debugging", label: "Debugging", icon: <Bug className="h-10 w-10" /> },
  { key: "ai-tools", label: "AI Tools", icon: <Brain className="h-10 w-10" /> },
  { key: "ai-ml-ds", label: "AI - Machine Learning & Deep learning", icon: <Cpu className="h-10 w-10" /> },
  { key: "html", label: "HTML", logo: LOGO.html },
  { key: "css", label: "CSS", logo: LOGO.css },
  { key: "javascript", label: "JavaScript", logo: LOGO.javascript },
  { key: "reactjs", label: "React.js", logo: LOGO.reactjs },
  { key: "nodejs", label: "Node.js", logo: LOGO.nodejs },
  { key: "web-hosting", label: "Web Hosting", icon: <Globe className="h-10 w-10" /> },
  { key: "sql-mysql", label: "SQL(MySQL)", logo: LOGO.mysql },
  { key: "nosql-mongodb", label: "NoSQL (Mongo DB)", logo: LOGO.mongodb },
  { key: "ms-excel", label: "MS Excel", icon: <FileSpreadsheet className="h-10 w-10" /> },
  { key: "ms-word", label: "MS Word", icon: <FileText className="h-10 w-10" /> },
  { key: "ms-ppt", label: "MS PowerPoint", icon: <Presentation className="h-10 w-10" /> },
  { key: "ms-powerbi", label: "MS PowerBI", logo: LOGO.powerbi },
  { key: "git-and-github", label: "Git and Github", icon: <Github className="h-10 w-10" /> },
  { key: "linux", label: "Linux", logo: LOGO.linux },
  { key: "windows", label: "Windows", logo: LOGO.windows },
  { key: "visual-studio-code", label: "Visual Studio Code", logo: LOGO.vscode },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-accent/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            My <span className="hero-text">Skills</span>
          </h2>
        </div>

        <Card className="card-elegant mb-10">
          <CardHeader>
            <CardTitle className="text-2xl text-center font-semibold text-primary max-w-3xl mx-auto">Technologies and Tools I Used</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3 sm:gap-6">
              {RAW_SKILLS_IN_ORDER.map((s, index) => (
                <div 
                  key={s.key} 
                  className="flex flex-col items-center gap-2 sm:gap-3 rounded-xl border p-4 sm:p-6 bg-background/50 hover:bg-background/80 transition-all duration-300 hover:scale-105 group animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative">
                    {s.logo ? (
                      <img src={s.logo} alt={s.label} className="h-8 w-8 sm:h-12 sm:w-12 object-contain group-hover:scale-110 transition-transform duration-300" loading="lazy" />
                    ) : (
                      <div className="h-8 w-8 sm:h-12 sm:w-12 flex items-center justify-center text-muted-foreground group-hover:text-primary transition-colors duration-300">
                        {s.icon ?? <Terminal className="h-6 w-6 sm:h-10 sm:w-10" />}
                      </div>
                    )}
                    <div className="absolute inset-0 rounded-full bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <span className="text-center font-medium text-xs sm:text-sm group-hover:text-primary transition-colors duration-300">{s.label}</span>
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
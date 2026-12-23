import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Eye, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Resume = () => {
  const navigate = useNavigate();

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Swetha_New.pdf';
    link.download = 'Swetha_Prabakaran_Resume.pdf';
    link.click();
  };

  const handleView = () => {
    window.open('/Swetha_New.pdf', '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">My Resume</h1>
            <p className="text-lg text-muted-foreground">
              Download or View my resume below.
            </p>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <span className="text-lg font-semibold">Swetha Prabakaran - Resume</span>
                <div className="flex flex-wrap gap-2">
                  <Button onClick={handleView} variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View
                  </Button>
                  <Button onClick={handleDownload} size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-[3/4] w-full">
                <iframe
                  src="/Swetha_New.pdf"
                  className="w-full h-full border rounded-lg"
                  title="Resume Preview"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Resume Highlights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Technical Skills</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Programming Languages : Python, SQL</li>
                    <li>• AI & Machine Learning : AI Concepts, Generative AI Tools, Machine Learning Algorithms</li>
                    <li>• Front-end development : HTML5, CSS3, JavaScript, React.js</li>
                    <li>• MS Office and Data Visualization : MS Word, MS Excel, MS PowerPoint and MS Power BI</li>
                    <li>• Database Management System : MySQL, MongoDB</li>
                    <li>• Operating System : Linux, Windows</li>
                    <li>• Tools & Technologies Used : Git and GitHub, Visual Studio Code</li>
                    <li>• SOFT SKILLS : Problem-Solving and Analytical Thinking, Effective Communication, Teamwork and Collaboration, Quick Learning and Adaptability, Time Management, Leadership and Decision-Making</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Career Interests</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Software Development</li>
                    <li>• Python Development</li>
                    <li>• Frontend Development</li>
                    <li>• Artificial Intelligence</li>
                    <li>• Machine Learning</li>
                  </ul>
                </div>
              </div>
              <div className="pt-4 border-t">
                <p className="text-sm text-muted-foreground">
                  For the latest version of my resume, Please download using the button above.
                  Last updated: {new Date().toLocaleDateString()}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Resume;
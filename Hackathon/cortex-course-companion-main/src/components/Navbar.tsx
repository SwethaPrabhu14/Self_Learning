import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { BookOpen, LogIn, User } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

const Navbar = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogout = async () => {
    await signOut();
    toast({
      title: "Logged out successfully",
      description: "You've been signed out of your account.",
    });
    navigate("/");
  };

  const handleAuthClick = () => {
    navigate("/auth");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container-app flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <div className="rounded-full bg-primary p-1">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold">
              Cortex<span className="text-primary">Course</span>
            </span>
          </Link>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">
            Home
          </Link>
          <Link to="/recommend" className="text-sm font-medium hover:text-primary transition-colors">
            Find Courses
          </Link>
          <Link to="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">
            Learning Dashboard
          </Link>
        </nav>
        
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-2">
                <User className="h-4 w-4" />
                <span className="truncate max-w-32">{user.email?.split('@')[0]}</span>
              </Button>
              <Button onClick={handleLogout} className="hidden md:flex">
                Logout
              </Button>
            </div>
          ) : (
            <Button onClick={handleAuthClick} className="hidden md:flex items-center gap-2">
              <LogIn className="h-4 w-4" />
              Sign In
            </Button>
          )}
          
          {user ? null : (
            <Button variant="outline" onClick={handleAuthClick} size="icon" className="md:hidden">
              <LogIn className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;

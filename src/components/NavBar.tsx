
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LayoutDashboard, BarChart } from "lucide-react";

export const NavBar = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-teal-light to-purple-light rounded-md p-1">
              <div className="bg-background rounded-sm p-0.5">
                <span className="text-2xl font-bold text-gradient">F</span>
              </div>
            </div>
            <span className="font-semibold text-lg hidden sm:inline-block">FutureFlow Careers</span>
          </Link>
        </div>
        
        <nav className="flex items-center gap-3">
          <Link to="/">
            <Button variant="ghost" size="sm" className="hidden sm:flex items-center gap-1">
              <LayoutDashboard className="h-4 w-4" />
              <span>Home</span>
            </Button>
          </Link>
          <Link to="/insights">
            <Button variant="ghost" size="sm" className="hidden sm:flex items-center gap-1">
              <BarChart className="h-4 w-4" />
              <span>Data Insights</span>
            </Button>
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
};

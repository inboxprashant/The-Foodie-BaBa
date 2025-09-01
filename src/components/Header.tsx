import { Button } from "@/components/ui/button";
import { Search, Menu, Heart, User } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-card shadow-card sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 gradient-hero rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">FB</span>
            </div>
            <h1 className="text-2xl font-heading font-bold text-foreground">
              The Foodie BaBa
            </h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </a>
            <a href="/recipes" className="text-foreground hover:text-primary transition-colors">
              Recipes
            </a>
            <a href="/blog" className="text-foreground hover:text-primary transition-colors">
              Blog
            </a>
            <a href="/about" className="text-foreground hover:text-primary transition-colors">
              About
            </a>
          </nav>

          {/* Search & Actions */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center bg-muted rounded-full px-4 py-2">
              <Search className="w-4 h-4 text-muted-foreground mr-2" />
              <input
                type="text"
                placeholder="Search recipes..."
                className="bg-transparent outline-none text-sm"
              />
            </div>
            
            <Button variant="ghost" size="icon">
              <Heart className="w-5 h-5" />
            </Button>
            
            <Button variant="hero" size="sm">
              <User className="w-4 h-4 mr-2" />
              Sign In
            </Button>
            
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
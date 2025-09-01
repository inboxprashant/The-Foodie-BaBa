import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Users, Heart } from "lucide-react";

interface RecipeCardProps {
  title: string;
  image: string;
  cookTime: string;
  servings: number;
  difficulty: string;
  author: string;
  liked?: boolean;
}

const RecipeCard = ({ 
  title, 
  image, 
  cookTime, 
  servings, 
  difficulty, 
  author, 
  liked = false 
}: RecipeCardProps) => {
  return (
    <Card className="group overflow-hidden shadow-card hover:shadow-warm transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <Button 
            variant={liked ? "accent" : "ghost"} 
            size="icon"
            className="bg-white/80 backdrop-blur-sm hover:bg-white"
          >
            <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
          </Button>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-medium">
            {difficulty}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-heading font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {cookTime}
            </span>
            <span className="flex items-center">
              <Users className="w-4 h-4 mr-1" />
              {servings}
            </span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">by {author}</span>
          <Button variant="hero" size="sm">
            View Recipe
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default RecipeCard;
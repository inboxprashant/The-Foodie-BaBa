import Header from "@/components/Header";
import RecipeCard from "@/components/RecipeCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChefHat, Users, BookOpen, Search } from "lucide-react";
import heroImage from "@/assets/hero-cooking.jpg";
import pastaImage from "@/assets/pasta-recipe.jpg";
import saladImage from "@/assets/salad-recipe.jpg";
import cakeImage from "@/assets/cake-recipe.jpg";

const featuredRecipes = [
  {
    title: "Creamy Tomato Pasta",
    image: pastaImage,
    cookTime: "25 min",
    servings: 4,
    difficulty: "Easy",
    author: "Chef Maria",
    liked: true
  },
  {
    title: "Fresh Garden Salad",
    image: saladImage,
    cookTime: "10 min",
    servings: 2,
    difficulty: "Easy",
    author: "Chef John"
  },
  {
    title: "Chocolate Berry Cake",
    image: cakeImage,
    cookTime: "45 min",
    servings: 8,
    difficulty: "Medium",
    author: "Chef Sarah"
  }
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
            Welcome to <span className="gradient-hero bg-clip-text text-transparent">The Foodie BaBa</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Discover, share, and create amazing recipes from around the world. 
            Join our community of passionate food lovers!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" className="text-lg px-8">
              <Search className="w-5 h-5 mr-2" />
              Explore Recipes
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 bg-white/10 border-white/30 text-white hover:bg-white hover:text-foreground">
              Share Your Recipe
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold mb-4">
              Why Choose <span className="text-primary">Foodie BaBa</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your ultimate destination for culinary inspiration and community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 text-center shadow-card hover:shadow-warm transition-all duration-300">
              <div className="w-16 h-16 gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                <ChefHat className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-3">Expert Recipes</h3>
              <p className="text-muted-foreground">
                Curated recipes from professional chefs and passionate home cooks worldwide
              </p>
            </Card>

            <Card className="p-6 text-center shadow-card hover:shadow-warm transition-all duration-300">
              <div className="w-16 h-16 gradient-fresh rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-3">Community Driven</h3>
              <p className="text-muted-foreground">
                Connect with fellow food enthusiasts, share experiences, and learn together
              </p>
            </Card>

            <Card className="p-6 text-center shadow-card hover:shadow-warm transition-all duration-300">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-3">Learning Hub</h3>
              <p className="text-muted-foreground">
                Access cooking tips, techniques, and culinary knowledge from our blog
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold mb-4">
              Featured <span className="text-primary">Recipes</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Try these popular recipes loved by our community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {featuredRecipes.map((recipe, index) => (
              <RecipeCard
                key={index}
                title={recipe.title}
                image={recipe.image}
                cookTime={recipe.cookTime}
                servings={recipe.servings}
                difficulty={recipe.difficulty}
                author={recipe.author}
                liked={recipe.liked}
              />
            ))}
          </div>

          <div className="text-center">
            <Button variant="outline" size="lg">
              View All Recipes
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-12 h-12 gradient-hero rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">FB</span>
              </div>
              <h3 className="text-2xl font-heading font-bold">The Foodie BaBa</h3>
            </div>
            <p className="text-white/80 mb-6">
              Your culinary journey starts here. Join thousands of food lovers sharing their passion.
            </p>
            <p className="text-white/60 text-sm">
              © 2024 The Foodie BaBa. Made with ❤️ by Prashant Kumar for food lovers everywhere.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
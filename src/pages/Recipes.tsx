import Header from "@/components/Header";
import RecipeCard from "@/components/RecipeCard";
import pastaImage from "@/assets/pasta-recipe.jpg";
import saladImage from "@/assets/salad-recipe.jpg";
import cakeImage from "@/assets/cake-recipe.jpg";

const recipesData = [
  {
    title: "Creamy Tomato Pasta",
    image: pastaImage,
    cookTime: "25 min",
    servings: 4,
    difficulty: "Easy",
    author: "Chef Maria"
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

const Recipes = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-heading font-bold mb-4">
            Discover Amazing <span className="text-primary">Recipes</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our collection of delicious recipes from around the world, 
            crafted by passionate home cooks and professional chefs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipesData.map((recipe, index) => (
            <RecipeCard
              key={index}
              title={recipe.title}
              image={recipe.image}
              cookTime={recipe.cookTime}
              servings={recipe.servings}
              difficulty={recipe.difficulty}
              author={recipe.author}
              liked={index === 0}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Recipes;
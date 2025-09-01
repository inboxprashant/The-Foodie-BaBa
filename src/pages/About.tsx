import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users, Target, Heart, Award } from "lucide-react";

const About = () => {
  const stats = [
    { number: "10K+", label: "Active Users" },
    { number: "5K+", label: "Recipes Shared" },
    { number: "50K+", label: "Reviews & Ratings" },
    { number: "100+", label: "Countries" }
  ];

  const values = [
    {
      icon: <Heart className="w-8 h-8 text-accent" />,
      title: "Passion for Food",
      description: "We believe food brings people together and creates lasting memories through shared experiences."
    },
    {
      icon: <Users className="w-8 h-8 text-secondary" />,
      title: "Community First",
      description: "Our platform thrives on the contributions and interactions of our amazing cooking community."
    },
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: "Quality Content",
      description: "Every recipe is carefully curated and tested to ensure the best cooking experience for everyone."
    },
    {
      icon: <Award className="w-8 h-8 text-accent" />,
      title: "Continuous Learning",
      description: "We're committed to helping home cooks grow their skills and explore new culinary horizons."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
            About The Foodie BaBa
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Born from a passion for culinary excellence, The Foodie BaBa is more than just a recipe platform – 
            it's a vibrant community where food lovers unite to share, discover, and celebrate the art of cooking.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-8">
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              To democratize cooking by making authentic, delicious recipes accessible to everyone, 
              regardless of their skill level. We believe that great food should bring joy, foster connections, 
              and create unforgettable moments around the dinner table.
            </p>
            <div className="gradient-card rounded-2xl p-8 shadow-card">
              <p className="text-xl font-medium text-foreground italic">
                "Every dish tells a story, every recipe builds a bridge between cultures, 
                and every shared meal strengthens the bonds that connect us all."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-heading font-bold text-foreground text-center mb-12">
            Our Community Impact
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="p-6 text-center shadow-card hover:shadow-warm transition-all duration-300">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-heading font-bold text-foreground text-center mb-12">
            What We Stand For
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="p-8 shadow-card hover:shadow-warm transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {value.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Join Community Section */}
      <section className="py-16 gradient-fresh">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-heading font-bold text-white mb-6">
            Ready to Join Our Culinary Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Become part of a community that celebrates food, culture, and the joy of cooking together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="shadow-warm">
              Start Cooking Today
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              Explore Recipes
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            © 2024 The Foodie BaBa. Made with ❤️ by Prashant Kumar for food lovers everywhere.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default About;
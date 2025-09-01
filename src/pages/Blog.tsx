import Header from "@/components/Header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, User } from "lucide-react";

const blogPosts = [
  {
    title: "10 Essential Cooking Tips for Beginners",
    excerpt: "Master the basics of cooking with these fundamental techniques that every home cook should know.",
    author: "Chef Alex",
    date: "March 15, 2024",
    readTime: "5 min read"
  },
  {
    title: "The History of Italian Cuisine",
    excerpt: "Discover the rich history and regional variations of Italian cooking traditions passed down through generations.",
    author: "Maria Romano",
    date: "March 12, 2024",
    readTime: "8 min read"
  },
  {
    title: "Seasonal Cooking: Spring Ingredients Guide",
    excerpt: "Learn how to make the most of fresh spring produce with our comprehensive guide to seasonal cooking.",
    author: "Chef David",
    date: "March 10, 2024",
    readTime: "6 min read"
  }
];

const Blog = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-heading font-bold mb-4">
            Culinary <span className="text-primary">Blog</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover cooking tips, culinary history, and inspiration from our community of food enthusiasts.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {blogPosts.map((post, index) => (
            <Card key={index} className="p-6 shadow-card hover:shadow-warm transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-start justify-between">
                <div className="flex-1">
                  <h2 className="text-2xl font-heading font-semibold mb-3 hover:text-primary cursor-pointer transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center space-x-6 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {post.author}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {post.date}
                    </span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <div className="md:ml-6">
                  <Button variant="hero">
                    Read More
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Blog;
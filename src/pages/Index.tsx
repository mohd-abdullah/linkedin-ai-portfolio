
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LinkedInAuth from "@/components/LinkedInAuth";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Users, Zap } from "lucide-react";
import { PortfolioTemplate } from "@/types/portfolio";
import TemplateCard from "@/components/TemplateCard";

const Index = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<PortfolioTemplate>("classic");
  const navigate = useNavigate();

  // Handle scroll events for navbar transparency effect
  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    });
  }
  
  // Helper for scroll-to sections
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Template showcase data
  const templates = [
    {
      id: "classic",
      title: "Classic",
      description: "Traditional layout with clean sections for experience, education, and skills.",
      thumbnail: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      id: "modern",
      title: "Modern",
      description: "Contemporary design with timeline-based layout and sidebar elements.",
      thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      id: "minimal",
      title: "Minimal",
      description: "Elegant, minimalist design focusing on typography and whitespace.",
      thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      id: "creative",
      title: "Creative",
      description: "Bold, expressive layout with decorative elements and gradients.",
      thumbnail: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    }
  ];

  const handleTemplateSelect = (template: PortfolioTemplate) => {
    setSelectedTemplate(template);
  };

  const handleViewDemo = () => {
    navigate(`/portfolio/demo?template=${selectedTemplate}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-background/80 backdrop-blur-md shadow-sm" 
            : "bg-transparent"
        }`}
      >
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-display font-semibold tracking-tight">
              Portfolio AI
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <Button 
              variant="ghost" 
              className="text-sm font-medium"
              onClick={() => scrollTo("templates")}
            >
              Templates
            </Button>
            <Button 
              variant="ghost" 
              className="text-sm font-medium"
              onClick={() => scrollTo("features")}
            >
              Features
            </Button>
            <Button 
              variant="ghost" 
              className="text-sm font-medium"
              onClick={() => scrollTo("how-it-works")}
            >
              How It Works
            </Button>
            <LinkedInAuth variant="default" />
          </nav>
          
          <Button 
            size="icon" 
            variant="ghost" 
            className="md:hidden"
            onClick={() => scrollTo("cta")}
          >
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative flex items-center justify-center min-h-screen bg-background pt-16">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-muted/20 to-background"></div>
        </div>
        
        <div className="container relative z-10 px-4 py-32 md:py-40 flex flex-col items-center text-center">
          <div className="animate-slide-down max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Transform Your LinkedIn Profile Into a Stunning Portfolio
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Create a beautiful, professional portfolio in seconds by connecting your LinkedIn profile. Showcase your experience, skills, and achievements.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <LinkedInAuth className="min-w-[220px]" />
              <Button 
                variant="outline" 
                size="lg" 
                className="min-w-[220px]"
                onClick={() => scrollTo("templates")}
              >
                Browse Templates <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        
        {/* Decorative element */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent"></div>
      </section>

      {/* Templates Showcase Section */}
      <section id="templates" className="py-24 bg-background">
        <div className="container px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Choose Your Template</h2>
            <p className="text-muted-foreground">
              Select from our professionally designed templates to showcase your skills and experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {templates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template.id as PortfolioTemplate}
                title={template.title}
                description={template.description}
                thumbnail={template.thumbnail}
                isActive={selectedTemplate === template.id}
                onSelect={handleTemplateSelect}
              />
            ))}
          </div>
          
          <div className="flex justify-center">
            <Button 
              size="lg" 
              onClick={handleViewDemo}
              className="px-8"
            >
              Preview Selected Template <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-muted/30">
        <div className="container px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Features</h2>
            <p className="text-muted-foreground">
              Everything you need to showcase your professional journey in a beautiful, modern portfolio.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="h-6 w-6" />}
              title="Instant Portfolio"
              description="Connect with LinkedIn and get a beautifully designed portfolio in seconds. No manual data entry required."
            />
            <FeatureCard 
              icon={<Sparkles className="h-6 w-6" />}
              title="Modern Design"
              description="Elegant, minimalist design that puts your professional achievements front and center."
            />
            <FeatureCard 
              icon={<Users className="h-6 w-6" />}
              title="Highlight Your Experience"
              description="Showcase your work history, education, and skills in a compelling format that stands out."
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-background">
        <div className="container px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">How It Works</h2>
            <p className="text-muted-foreground">
              Three simple steps to create your professional portfolio
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <StepCard 
              number={1}
              title="Connect LinkedIn"
              description="Click the 'Connect with LinkedIn' button and authorize access to your profile."
            />
            <StepCard 
              number={2}
              title="Review & Edit"
              description="We'll generate your portfolio automatically. Review and make any desired changes."
            />
            <StepCard 
              number={3}
              title="Share Your Portfolio"
              description="Get a unique link to your portfolio that you can share with potential employers."
            />
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section id="cta" className="py-24 bg-muted/30">
        <div className="container px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Ready to Create Your Portfolio?
            </h2>
            <p className="text-muted-foreground mb-8">
              Transform your LinkedIn profile into a stunning portfolio in seconds.
            </p>
            <LinkedInAuth className="mx-auto" />
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Portfolio AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Helper components
const FeatureCard = ({ 
  icon, 
  title, 
  description 
}: { 
  icon: React.ReactNode;
  title: string;
  description: string;
}) => {
  return (
    <div className="relative group overflow-hidden rounded-xl p-6 hover-lift">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="relative z-10">
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
          {icon}
        </div>
        <h3 className="mb-2 text-xl font-medium">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </div>
  );
};

const StepCard = ({ 
  number, 
  title, 
  description 
}: { 
  number: number;
  title: string;
  description: string;
}) => {
  return (
    <div className="relative p-6 rounded-xl bg-background shadow-sm hover-lift">
      <div className="absolute top-6 right-6 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium">
        {number}
      </div>
      <h3 className="mb-2 text-xl font-medium">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
};

export default Index;

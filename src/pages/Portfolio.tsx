
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { fetchLinkedInData, LinkedInData } from "@/services/linkedin";
import LoadingState from "@/components/LoadingState";
import ProfileCard from "@/components/ProfileCard";
import ExperienceSection from "@/components/ExperienceSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import { ArrowLeft, Download, Mail, Printer } from "lucide-react";

const Portfolio = () => {
  const params = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<LinkedInData | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const height = document.body.scrollHeight - window.innerHeight;
      const progress = height ? (scrollY / height) * 100 : 0;
      setScrollProgress(progress);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      
      try {
        // For demo purposes, we'll just fetch the mock data 
        // In a real app, we would fetch the specific user's data using the ID
        const data = await fetchLinkedInData("demo");
        setData(data);
      } catch (error) {
        console.error("Error fetching portfolio data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchData();
  }, [params.id]);
  
  // Functions for portfolio actions
  const handlePrint = () => {
    window.print();
  };
  
  const handleContact = () => {
    if (data?.profile.email) {
      window.location.href = `mailto:${data.profile.email}`;
    }
  };
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingState message="Loading portfolio..." />
      </div>
    );
  }
  
  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Portfolio not found</h1>
          <p className="text-muted-foreground mb-6">
            The portfolio you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate("/")}>
            Return to Home
          </Button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-background relative">
      {/* Progress bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-primary z-50 transition-all duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />
      
      {/* Header */}
      <header className="sticky top-0 bg-background/80 backdrop-blur-md z-40 border-b">
        <div className="container flex h-16 items-center justify-between">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate("/")} 
            className="print:hidden"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          
          <h1 className="font-display font-semibold text-lg hidden sm:block">
            {data.profile.firstName} {data.profile.lastName}'s Portfolio
          </h1>
          
          <div className="flex items-center gap-2 print:hidden">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={handlePrint}
            >
              <Printer className="h-5 w-5" />
            </Button>
            
            {data.profile.email && (
              <Button 
                variant="default"
                size="sm"
                onClick={handleContact}
                className="gap-1.5"
              >
                <Mail className="h-4 w-4" />
                <span>Contact</span>
              </Button>
            )}
          </div>
        </div>
      </header>
      
      <main className="container py-8 md:py-16 px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Profile section */}
          <section className="mb-12 animate-fade-in">
            <ProfileCard profile={data.profile} />
          </section>
          
          {/* Experience section */}
          <section className="mb-12 animate-slide-up" style={{ animationDelay: "100ms" }}>
            <ExperienceSection experiences={data.experiences} />
          </section>
          
          {/* Education section */}
          <section className="mb-12 animate-slide-up" style={{ animationDelay: "200ms" }}>
            <EducationSection education={data.education} />
          </section>
          
          {/* Skills section */}
          <section className="mb-12 animate-slide-up" style={{ animationDelay: "300ms" }}>
            <SkillsSection skills={data.skills} />
          </section>
          
          {/* Contact section */}
          <section className="print:hidden animate-slide-up" style={{ animationDelay: "400ms" }}>
            <div className="bg-muted/30 rounded-lg p-8 text-center">
              <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
              <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
                Interested in working together? Feel free to reach out to discuss opportunities.
              </p>
              {data.profile.email && (
                <Button onClick={handleContact}>
                  <Mail className="mr-2 h-4 w-4" />
                  Contact Me
                </Button>
              )}
            </div>
          </section>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="py-8 border-t print:hidden">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Portfolio AI
            </p>
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigate("/")}
              >
                Create Your Portfolio
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;

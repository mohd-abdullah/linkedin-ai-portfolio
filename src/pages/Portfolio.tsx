
import { useEffect, useState } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { fetchLinkedInData, LinkedInData } from "@/services/linkedin";
import { enhanceLinkedInProfile, EnhancementOptions } from "@/services/gemini";
import LoadingState from "@/components/LoadingState";
import TemplatePreview from "@/components/TemplatePreview";
import { ArrowLeft, Download, Mail, Printer, Sparkles, LayoutGrid, Briefcase, GraduationCap, Code, FileText } from "lucide-react";
import { PortfolioSettings, defaultPortfolioSettings } from "@/types/portfolio";
import html2pdf from 'html2pdf.js';
import { toast } from "sonner";

const Portfolio = () => {
  const params = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [data, setData] = useState<LinkedInData | null>(null);
  const [originalData, setOriginalData] = useState<LinkedInData | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [portfolioSettings, setPortfolioSettings] = useState<PortfolioSettings>(defaultPortfolioSettings);
  const [enhancementCount, setEnhancementCount] = useState(0);
  const [activeSection, setActiveSection] = useState("intro");
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const height = document.body.scrollHeight - window.innerHeight;
      const progress = height ? (scrollY / height) * 100 : 0;
      setScrollProgress(progress);
      
      // Update active section based on scroll position
      const sections = ["intro", "experience", "education", "skills", "projects", "posts", "contact"];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  useEffect(() => {
    // Parse query parameters to get template and other settings
    const template = searchParams.get('template') as PortfolioSettings['template'] || defaultPortfolioSettings.template;
    const hideExperience = searchParams.get('hideExperience') === 'true';
    const hideEducation = searchParams.get('hideEducation') === 'true';
    const hideSkills = searchParams.get('hideSkills') === 'true';
    
    setPortfolioSettings({
      ...defaultPortfolioSettings,
      template,
      showExperience: !hideExperience,
      showEducation: !hideEducation,
      showSkills: !hideSkills,
    });
  }, [searchParams]);
  
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      
      try {
        // For demo purposes, we'll just fetch the mock data 
        // In a real app, we would fetch the specific user's data using the ID
        const data = await fetchLinkedInData("demo");
        setData(data);
        setOriginalData(JSON.parse(JSON.stringify(data))); // Store original data
      } catch (error) {
        console.error("Error fetching portfolio data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchData();
  }, [params.id]);
  
  // Function to scroll to a section
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  // Functions for portfolio actions
  const handlePrint = () => {
    window.print();
  };
  
  const handleContact = () => {
    if (data?.profile.email) {
      window.location.href = `mailto:${data.profile.email}`;
    }
  };
  
  const handleDownloadPDF = () => {
    if (!data) return;
    
    toast.info("Preparing PDF download...");
    
    const content = document.getElementById('portfolio-content');
    if (!content) {
      toast.error("Could not generate PDF. Please try again.");
      return;
    }
    
    // Create a clone of the content to manipulate for PDF
    const clonedContent = content.cloneNode(true) as HTMLElement;
    
    // Remove any elements with print:hidden class
    const printHiddenElements = clonedContent.querySelectorAll('.print\\:hidden');
    printHiddenElements.forEach(element => {
      element.remove();
    });
    
    const options = {
      margin: 10,
      filename: `${data.profile.firstName}_${data.profile.lastName}_Portfolio.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    
    // Generate and download PDF
    html2pdf().from(clonedContent).set(options).save().then(() => {
      toast.success("PDF downloaded successfully!");
    }).catch(err => {
      console.error("PDF generation error:", err);
      toast.error("Failed to generate PDF. Please try again.");
    });
  };

  // New function to handle AI enhancement
  const handleEnhanceWithAI = async () => {
    if (!data || isEnhancing) return;
    
    setIsEnhancing(true);
    setEnhancementCount(prev => prev + 1);
    
    try {
      // Create enhancement options that change based on the number of times enhanced
      // This creates a different enhancement experience each time
      const enhancementOptions: EnhancementOptions = {
        // Cycle through different enhancement combinations
        enhanceSummary: enhancementCount % 4 !== 0, // 3 out of 4 times
        enhanceExperience: enhancementCount % 3 !== 0, // 2 out of 3 times
        enhanceSkills: enhancementCount % 2 === 0, // Every other time
      };
      
      toast.info(
        `AI Enhancement #${enhancementCount + 1}: ${
          Object.entries(enhancementOptions)
            .filter(([_, value]) => value)
            .map(([key]) => key.replace('enhance', ''))
            .join(', ')
        }`
      );
      
      const enhancedData = await enhanceLinkedInProfile(
        // Use original data as the base each time to avoid compounding enhancements
        originalData ? JSON.parse(JSON.stringify(originalData)) : data, 
        enhancementOptions
      );
      
      setData(enhancedData);
    } catch (error) {
      console.error("Error enhancing portfolio:", error);
      toast.error("Failed to enhance portfolio with AI");
    } finally {
      setIsEnhancing(false);
    }
  };
  
  const handleResetToOriginal = () => {
    if (originalData) {
      setData(JSON.parse(JSON.stringify(originalData)));
      toast.success("Portfolio reset to original data");
    }
  };
  
  if (isLoading || isEnhancing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingState message={isEnhancing ? "AI is enhancing your portfolio..." : "Loading portfolio..."} />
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
            
            <Button 
              variant="ghost" 
              size="icon"
              onClick={handleDownloadPDF}
            >
              <Download className="h-5 w-5" />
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
      
      {/* Section Navigation */}
      <div className="sticky top-16 bg-background/80 backdrop-blur-md z-30 border-b print:hidden">
        <div className="container overflow-x-auto">
          <div className="flex space-x-1 py-2">
            <Button 
              variant={activeSection === "intro" ? "default" : "ghost"} 
              size="sm" 
              onClick={() => scrollToSection("intro")}
              className="flex items-center gap-1.5"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Intro</span>
            </Button>
            
            {portfolioSettings.showExperience && (
              <Button 
                variant={activeSection === "experience" ? "default" : "ghost"} 
                size="sm" 
                onClick={() => scrollToSection("experience")}
                className="flex items-center gap-1.5"
              >
                <Briefcase className="h-3.5 w-3.5" />
                <span>Experience</span>
              </Button>
            )}
            
            {portfolioSettings.showEducation && (
              <Button 
                variant={activeSection === "education" ? "default" : "ghost"} 
                size="sm" 
                onClick={() => scrollToSection("education")}
                className="flex items-center gap-1.5"
              >
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Education</span>
              </Button>
            )}
            
            {portfolioSettings.showSkills && (
              <Button 
                variant={activeSection === "skills" ? "default" : "ghost"} 
                size="sm" 
                onClick={() => scrollToSection("skills")}
                className="flex items-center gap-1.5"
              >
                <Code className="h-3.5 w-3.5" />
                <span>Skills</span>
              </Button>
            )}
            
            <Button 
              variant={activeSection === "projects" ? "default" : "ghost"} 
              size="sm" 
              onClick={() => scrollToSection("projects")}
              className="flex items-center gap-1.5"
            >
              <Code className="h-3.5 w-3.5" />
              <span>Projects</span>
            </Button>
            
            <Button 
              variant={activeSection === "posts" ? "default" : "ghost"} 
              size="sm" 
              onClick={() => scrollToSection("posts")}
              className="flex items-center gap-1.5"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Posts</span>
            </Button>
            
            <Button 
              variant={activeSection === "contact" ? "default" : "ghost"} 
              size="sm" 
              onClick={() => scrollToSection("contact")}
              className="flex items-center gap-1.5"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Contact</span>
            </Button>
          </div>
        </div>
      </div>
      
      <main className="container py-8 md:py-16 px-4 md:px-8">
        {/* AI Enhancement Actions */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="default"
              onClick={handleEnhanceWithAI}
              disabled={isEnhancing}
              className="relative overflow-hidden group"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 group-hover:animate-shimmer"></span>
              <Sparkles className="mr-2 h-4 w-4" />
              Enhance with AI
            </Button>
            
            {enhancementCount > 0 && (
              <Button
                variant="outline"
                onClick={handleResetToOriginal}
                className="gap-1.5"
              >
                Reset to Original
              </Button>
            )}
          </div>
          
          {enhancementCount > 0 && (
            <div className="text-sm text-muted-foreground">
              <span className="font-medium">AI Enhanced</span> · {enhancementCount} time{enhancementCount !== 1 && 's'}
            </div>
          )}
        </div>
        
        <div id="portfolio-content">
          <TemplatePreview 
            data={data}
            settings={portfolioSettings}
            onContact={handleContact}
          />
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

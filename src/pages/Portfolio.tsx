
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProfileCard from "@/components/ProfileCard";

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
  const [activeTab, setActiveTab] = useState("intro");
  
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
        
        <div id="portfolio-content" className="mb-12">
          <div className="mb-12">
            <ProfileSectionTabs data={data} settings={portfolioSettings} onContact={handleContact} />
          </div>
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

// New component for the tabbed sections
const ProfileSectionTabs = ({ 
  data, 
  settings, 
  onContact 
}: { 
  data: LinkedInData; 
  settings: PortfolioSettings; 
  onContact: () => void;
}) => {
  return (
    <Tabs defaultValue="intro" className="max-w-5xl mx-auto">
      <TabsList className="mb-8 grid grid-cols-3 md:grid-cols-7 w-full">
        <TabsTrigger value="intro" className="flex items-center gap-2">
          <LayoutGrid className="h-4 w-4" />
          <span className="hidden md:inline">Introduction</span>
          <span className="md:hidden">Intro</span>
        </TabsTrigger>
        
        {settings.showExperience && (
          <TabsTrigger value="experience" className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            <span className="hidden md:inline">Experience</span>
            <span className="md:hidden">Work</span>
          </TabsTrigger>
        )}
        
        {settings.showEducation && (
          <TabsTrigger value="education" className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            <span className="hidden md:inline">Education</span>
            <span className="md:hidden">Edu</span>
          </TabsTrigger>
        )}
        
        {settings.showSkills && (
          <TabsTrigger value="skills" className="flex items-center gap-2">
            <Code className="h-4 w-4" />
            <span className="hidden md:inline">Skills</span>
            <span className="md:hidden">Skills</span>
          </TabsTrigger>
        )}
        
        <TabsTrigger value="projects" className="flex items-center gap-2">
          <Code className="h-4 w-4" />
          <span className="hidden md:inline">Projects</span>
          <span className="md:hidden">Projects</span>
        </TabsTrigger>
        
        <TabsTrigger value="posts" className="flex items-center gap-2">
          <FileText className="h-4 w-4" />
          <span className="hidden md:inline">Recent Posts</span>
          <span className="md:hidden">Posts</span>
        </TabsTrigger>
        
        <TabsTrigger value="contact" className="flex items-center gap-2">
          <Mail className="h-4 w-4" />
          <span className="hidden md:inline">Contact</span>
          <span className="md:hidden">Contact</span>
        </TabsTrigger>
      </TabsList>
      
      {/* Introduction Tab */}
      <TabsContent value="intro" className="animate-fade-in focus:outline-none">
        <div className="flex items-center gap-2 mb-6">
          <div className="bg-primary/10 p-2 rounded-full">
            <LayoutGrid className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">Introduction</h2>
        </div>
        <div className="bg-card rounded-lg p-6 border">
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            {data.profile.profilePicture && (
              <img 
                src={data.profile.profilePicture} 
                alt={`${data.profile.firstName} ${data.profile.lastName}`}
                className="rounded-full h-32 w-32 object-cover border-4 border-background shadow-sm"
              />
            )}
            <div className="space-y-4 text-center md:text-left">
              <div>
                <h1 className="text-3xl font-bold">{data.profile.firstName} {data.profile.lastName}</h1>
                {data.profile.headline && (
                  <p className="text-lg text-muted-foreground mt-1">{data.profile.headline}</p>
                )}
              </div>
              
              {data.profile.summary && (
                <div className="max-w-3xl">
                  <p className="text-muted-foreground whitespace-pre-line">{data.profile.summary}</p>
                </div>
              )}
              
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {data.profile.location && (
                  <div className="text-sm text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">
                    {data.profile.location.city && data.profile.location.country
                      ? `${data.profile.location.city}, ${data.profile.location.country}`
                      : data.profile.location.city || data.profile.location.country}
                  </div>
                )}
                
                {data.profile.industry && (
                  <div className="text-sm text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">
                    {data.profile.industry}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </TabsContent>
      
      {/* Experience Tab */}
      {settings.showExperience && (
        <TabsContent value="experience" className="animate-fade-in focus:outline-none">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-primary/10 p-2 rounded-full">
              <Briefcase className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Experience</h2>
          </div>
          <div className="bg-card rounded-lg p-6 border">
            {data.experiences.length > 0 ? (
              <div className="space-y-8">
                {data.experiences.map((exp) => (
                  <div key={exp.id} className="border-b last:border-0 pb-8 last:pb-0">
                    <div className="flex items-start gap-4">
                      <div className="hidden sm:flex h-12 w-12 flex-shrink-0 items-center justify-center rounded bg-secondary">
                        {exp.companyLogo ? (
                          <img 
                            src={exp.companyLogo} 
                            alt={exp.companyName}
                            className="h-8 w-8 object-contain"
                          />
                        ) : (
                          <span className="text-xl font-semibold">
                            {exp.companyName.charAt(0)}
                          </span>
                        )}
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold">{exp.title}</h3>
                        <p className="text-muted-foreground">{exp.companyName}</p>
                        
                        <div className="text-sm text-muted-foreground">
                          {exp.startDate?.year && (
                            <>
                              {exp.startDate.month}/{exp.startDate.year} - 
                              {exp.current ? ' Present' : exp.endDate ? ` ${exp.endDate.month}/${exp.endDate.year}` : ''}
                            </>
                          )}
                          {exp.locationName && ` • ${exp.locationName}`}
                        </div>
                        
                        {exp.description && (
                          <p className="text-muted-foreground whitespace-pre-line mt-2">
                            {exp.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No experience information available.</p>
              </div>
            )}
          </div>
        </TabsContent>
      )}
      
      {/* Education Tab */}
      {settings.showEducation && (
        <TabsContent value="education" className="animate-fade-in focus:outline-none">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-primary/10 p-2 rounded-full">
              <GraduationCap className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Education</h2>
          </div>
          <div className="bg-card rounded-lg p-6 border">
            {data.education.length > 0 ? (
              <div className="space-y-8">
                {data.education.map((edu) => (
                  <div key={edu.id} className="border-b last:border-0 pb-8 last:pb-0">
                    <div className="flex items-start gap-4">
                      <div className="hidden sm:flex h-12 w-12 flex-shrink-0 items-center justify-center rounded bg-secondary">
                        <GraduationCap className="h-6 w-6 text-primary" />
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold">{edu.schoolName}</h3>
                        
                        {(edu.degree || edu.fieldOfStudy) && (
                          <p className="text-muted-foreground">
                            {edu.degree}{edu.degree && edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : edu.fieldOfStudy}
                          </p>
                        )}
                        
                        <div className="text-sm text-muted-foreground">
                          {edu.startDate?.year && (
                            <>
                              {edu.startDate.year}
                              {edu.endDate ? ` - ${edu.endDate.year}` : ''}
                            </>
                          )}
                        </div>
                        
                        {edu.description && (
                          <p className="text-muted-foreground whitespace-pre-line mt-2">
                            {edu.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No education information available.</p>
              </div>
            )}
          </div>
        </TabsContent>
      )}
      
      {/* Skills Tab */}
      {settings.showSkills && (
        <TabsContent value="skills" className="animate-fade-in focus:outline-none">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-primary/10 p-2 rounded-full">
              <Code className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Skills</h2>
          </div>
          <div className="bg-card rounded-lg p-6 border">
            {data.skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill) => (
                  <div 
                    key={skill.id} 
                    className={`px-4 py-2 rounded-full text-sm font-medium
                      ${skill.proficiency === "AI Suggested" 
                        ? "bg-primary/10 text-primary border border-primary/20" 
                        : "bg-secondary text-secondary-foreground"}`}
                  >
                    {skill.name}
                    {skill.proficiency === "AI Suggested" && (
                      <Sparkles className="ml-1 h-3 w-3 inline text-primary" />
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No skills information available.</p>
              </div>
            )}
          </div>
        </TabsContent>
      )}
      
      {/* Projects Tab */}
      <TabsContent value="projects" className="animate-fade-in focus:outline-none">
        <div className="flex items-center gap-2 mb-6">
          <div className="bg-primary/10 p-2 rounded-full">
            <Code className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">Projects</h2>
        </div>
        <div className="bg-card rounded-lg p-8 border text-center">
          <h3 className="text-xl font-medium mb-2">Portfolio Projects</h3>
          <p className="text-muted-foreground mb-4">
            This section can be used to showcase your projects and portfolio work.
          </p>
          <div className="text-sm text-muted-foreground">
            This is a placeholder section. In a full implementation, this would display actual projects.
          </div>
        </div>
      </TabsContent>
      
      {/* Recent Posts Tab */}
      <TabsContent value="posts" className="animate-fade-in focus:outline-none">
        <div className="flex items-center gap-2 mb-6">
          <div className="bg-primary/10 p-2 rounded-full">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">Recent Posts</h2>
        </div>
        <div className="bg-card rounded-lg p-8 border text-center">
          <h3 className="text-xl font-medium mb-2">Latest Articles & Updates</h3>
          <p className="text-muted-foreground mb-4">
            This section can be used to showcase your recent blog posts, articles, or updates.
          </p>
          <div className="text-sm text-muted-foreground">
            This is a placeholder section. In a full implementation, this would display actual blog posts.
          </div>
        </div>
      </TabsContent>
      
      {/* Contact Tab */}
      <TabsContent value="contact" className="animate-fade-in focus:outline-none print:hidden">
        <div className="flex items-center gap-2 mb-6">
          <div className="bg-primary/10 p-2 rounded-full">
            <Mail className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">Contact</h2>
        </div>
        <div className="bg-card rounded-lg p-8 border text-center">
          <h3 className="text-xl font-medium mb-2">Get in Touch</h3>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Interested in working together? Feel free to reach out to discuss opportunities.
          </p>
          {data.profile.email && (
            <Button onClick={onContact}>
              <Mail className="mr-2 h-4 w-4" />
              Contact Me
            </Button>
          )}
        </div>
      </TabsContent>
    </Tabs>
  );
};

export default Portfolio;

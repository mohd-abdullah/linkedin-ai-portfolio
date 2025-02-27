
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { ArrowLeft, Copy, Download, ExternalLink, Printer, Share2, Sparkles } from "lucide-react";
import { getAuthCodeFromUrl, fetchLinkedInData, LinkedInData } from "@/services/linkedin";
import { enhanceLinkedInProfile, EnhancementOptions } from "@/services/gemini";
import LoadingState from "@/components/LoadingState";
import PortfolioSettingsPanel from "@/components/PortfolioSettingsPanel";
import TemplatePreview from "@/components/TemplatePreview";
import { PortfolioSettings, defaultPortfolioSettings } from "@/types/portfolio";
import html2pdf from 'html2pdf.js';

const Dashboard = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [linkedInData, setLinkedInData] = useState<LinkedInData | null>(null);
  const [originalData, setOriginalData] = useState<LinkedInData | null>(null);
  const [portfolioUrl, setPortfolioUrl] = useState<string>("");
  const [portfolioSettings, setPortfolioSettings] = useState<PortfolioSettings>(defaultPortfolioSettings);
  const [enhancementOptions, setEnhancementOptions] = useState<EnhancementOptions>({
    enhanceSummary: true,
    enhanceExperience: true,
    enhanceSkills: true
  });
  
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      
      try {
        // Check if we have a code from LinkedIn OAuth redirect
        const code = getAuthCodeFromUrl();
        
        if (!code) {
          // If no code, redirect to homepage
          toast.error("LinkedIn authentication failed. Please try again.");
          navigate("/");
          return;
        }
        
        // Fetch LinkedIn data
        const data = await fetchLinkedInData(code);
        setLinkedInData(data);
        setOriginalData(JSON.parse(JSON.stringify(data))); // Keep a copy of original data
        
        // Generate portfolio URL
        const userId = data.profile.id;
        setPortfolioUrl(`${window.location.origin}/portfolio/${userId}`);
        
        toast.success("Portfolio generated successfully!");
      } catch (error) {
        console.error("Error fetching LinkedIn data:", error);
        toast.error("Failed to generate portfolio. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchData();
  }, [navigate]);

  const handleEnhancePortfolio = async () => {
    if (!linkedInData) return;
    
    setIsEnhancing(true);
    try {
      const enhancedData = await enhanceLinkedInProfile(linkedInData, enhancementOptions);
      setLinkedInData(enhancedData);
    } catch (error) {
      console.error("Error enhancing portfolio:", error);
      toast.error("Failed to enhance portfolio with AI");
    } finally {
      setIsEnhancing(false);
    }
  };
  
  const handleResetToOriginal = () => {
    if (originalData) {
      setLinkedInData(JSON.parse(JSON.stringify(originalData)));
      toast.success("Portfolio reset to original data");
    }
  };
  
  const handleToggleEnhancementOption = (option: keyof EnhancementOptions) => {
    setEnhancementOptions(prev => ({
      ...prev,
      [option]: !prev[option]
    }));
  };
  
  const handleCopyLink = () => {
    navigator.clipboard.writeText(portfolioUrl);
    toast.success("Portfolio link copied to clipboard");
  };
  
  const handleViewPortfolio = () => {
    if (linkedInData) {
      const searchParams = new URLSearchParams();
      searchParams.append('template', portfolioSettings.template);
      
      // Add other settings as needed
      if (!portfolioSettings.showExperience) searchParams.append('hideExperience', 'true');
      if (!portfolioSettings.showEducation) searchParams.append('hideEducation', 'true');
      if (!portfolioSettings.showSkills) searchParams.append('hideSkills', 'true');
      
      const queryString = searchParams.toString();
      navigate(`/portfolio/${linkedInData.profile.id}${queryString ? `?${queryString}` : ''}`);
    }
  };
  
  const handleSettingsChange = (newSettings: PortfolioSettings) => {
    setPortfolioSettings(newSettings);
  };

  const handleContact = () => {
    if (linkedInData?.profile.email) {
      window.location.href = `mailto:${linkedInData.profile.email}`;
    }
  };
  
  const handlePrint = () => {
    window.print();
  };
  
  const handleDownloadPDF = () => {
    if (!linkedInData) return;
    
    toast.info("Preparing PDF download...");
    
    const content = document.getElementById('portfolio-preview');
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
      filename: `${linkedInData.profile.firstName}_${linkedInData.profile.lastName}_Portfolio.pdf`,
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
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingState message="Generating your portfolio..." />
      </div>
    );
  }
  
  if (!linkedInData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Something went wrong</CardTitle>
            <CardDescription>
              We couldn't fetch your LinkedIn data. Please try again.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button onClick={() => navigate("/")} className="w-full">
              Return to Home
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }
  
  if (isEnhancing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingState message="AI is enhancing your portfolio..." />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-muted/30 pb-16">
      {/* Header */}
      <header className="bg-background border-b sticky top-0 z-10">
        <div className="container flex h-16 items-center justify-between">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => navigate("/")}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          
          <h1 className="font-display font-semibold text-lg">
            Portfolio Dashboard
          </h1>
          
          <div className="flex items-center gap-2">
            <Button 
              variant="outline"
              size="sm"
              className="gap-1.5"
              onClick={handleDownloadPDF}
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Download PDF</span>
            </Button>
            
            <Button 
              size="sm"
              className="gap-1.5"
              onClick={handleViewPortfolio}
            >
              <ExternalLink className="h-4 w-4" />
              <span className="hidden sm:inline">View</span>
            </Button>
          </div>
        </div>
      </header>
      
      <main className="container py-8">
        <Tabs defaultValue="customize">
          <TabsList className="mb-6">
            <TabsTrigger value="customize">Customize</TabsTrigger>
            <TabsTrigger value="enhance">AI Enhance</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>
          
          <TabsContent value="customize" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Settings column */}
              <div className="md:col-span-1">
                <div className="sticky top-24 space-y-6">
                  <PortfolioSettingsPanel 
                    settings={portfolioSettings}
                    onSettingsChange={handleSettingsChange}
                  />
                  
                  <Card>
                    <CardHeader>
                      <CardTitle>Share Your Portfolio</CardTitle>
                      <CardDescription>
                        Your portfolio is now live and ready to share.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={portfolioUrl}
                          readOnly
                          className="flex-1 rounded-md border bg-background px-3 py-2 text-sm"
                        />
                        <Button 
                          size="icon" 
                          variant="ghost"
                          onClick={handleCopyLink}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-2">
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={handleViewPortfolio}
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        View Portfolio
                      </Button>
                      
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={handleDownloadPDF}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download PDF
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              </div>
              
              {/* Preview column */}
              <div className="md:col-span-2">
                <div className="bg-background border rounded-lg p-6 shadow-sm">
                  <div className="border-b pb-4 mb-6">
                    <h2 className="text-xl font-semibold">Template Preview</h2>
                    <p className="text-muted-foreground">This is how your portfolio will look with the selected template.</p>
                  </div>
                  
                  <div className="transform scale-[0.85] origin-top">
                    <TemplatePreview 
                      data={linkedInData}
                      settings={portfolioSettings}
                      onContact={handleContact}
                    />
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="enhance" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* AI Enhancement Settings */}
              <div className="md:col-span-1">
                <div className="sticky top-24 space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Sparkles className="h-5 w-5 mr-2 text-primary" />
                        AI Enhancement
                      </CardTitle>
                      <CardDescription>
                        Use Gemini AI to enhance your portfolio content
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label htmlFor="summary-enhancement">
                              Enhance Summary
                            </Label>
                            <p className="text-xs text-muted-foreground">
                              Make your profile summary more professional and engaging
                            </p>
                          </div>
                          <Switch
                            id="summary-enhancement"
                            checked={enhancementOptions.enhanceSummary}
                            onCheckedChange={() => handleToggleEnhancementOption("enhanceSummary")}
                          />
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label htmlFor="experience-enhancement">
                              Enhance Experience
                            </Label>
                            <p className="text-xs text-muted-foreground">
                              Improve job descriptions with action verbs and achievements
                            </p>
                          </div>
                          <Switch
                            id="experience-enhancement"
                            checked={enhancementOptions.enhanceExperience}
                            onCheckedChange={() => handleToggleEnhancementOption("enhanceExperience")}
                          />
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label htmlFor="skills-enhancement">
                              Suggest Additional Skills
                            </Label>
                            <p className="text-xs text-muted-foreground">
                              AI will suggest relevant skills based on your experience
                            </p>
                          </div>
                          <Switch
                            id="skills-enhancement"
                            checked={enhancementOptions.enhanceSkills}
                            onCheckedChange={() => handleToggleEnhancementOption("enhanceSkills")}
                          />
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-2">
                      <Button 
                        className="w-full"
                        onClick={handleEnhancePortfolio}
                      >
                        <Sparkles className="mr-2 h-4 w-4" />
                        Enhance with AI
                      </Button>
                      
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={handleResetToOriginal}
                      >
                        Reset to Original
                      </Button>
                    </CardFooter>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle>How AI Enhancement Works</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                        <li>We analyze your LinkedIn profile data</li>
                        <li>Gemini AI enhances content to sound more professional</li>
                        <li>You can compare original vs. enhanced versions</li>
                        <li>Accept or reject changes at any time</li>
                      </ol>
                      <div className="mt-4 p-2 bg-muted/50 rounded-md">
                        <p className="text-xs text-muted-foreground">
                          Note: AI enhancement keeps your core information intact while improving phrasing
                          and presentation. No fictional details are added.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
              
              {/* Before/After Preview */}
              <div className="md:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Preview Enhancements</CardTitle>
                    <CardDescription>
                      See how AI will enhance your portfolio content
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Summary comparison */}
                    <div className="space-y-2">
                      <h3 className="text-sm font-medium">Profile Summary</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-3 bg-muted/30 rounded-md">
                          <div className="text-xs font-medium mb-1 text-muted-foreground">Original</div>
                          <p className="text-sm">
                            {originalData?.profile.summary || "No summary provided."}
                          </p>
                        </div>
                        <div className="p-3 bg-primary/5 rounded-md border border-primary/10">
                          <div className="text-xs font-medium mb-1 text-primary">AI Enhanced</div>
                          <p className="text-sm">
                            {linkedInData.profile.summary || "No summary provided."}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Experience comparison */}
                    <div className="space-y-2">
                      <h3 className="text-sm font-medium">Experience Description (Latest Role)</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-3 bg-muted/30 rounded-md">
                          <div className="text-xs font-medium mb-1 text-muted-foreground">Original</div>
                          <p className="text-sm">
                            {originalData?.experiences[0]?.description || "No description provided."}
                          </p>
                        </div>
                        <div className="p-3 bg-primary/5 rounded-md border border-primary/10">
                          <div className="text-xs font-medium mb-1 text-primary">AI Enhanced</div>
                          <p className="text-sm">
                            {linkedInData.experiences[0]?.description || "No description provided."}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Skills comparison */}
                    <div className="space-y-2">
                      <h3 className="text-sm font-medium">Skills</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-3 bg-muted/30 rounded-md">
                          <div className="text-xs font-medium mb-1 text-muted-foreground">Original</div>
                          <div className="flex flex-wrap gap-1">
                            {originalData?.skills.map(skill => (
                              <Badge key={skill.id} variant="secondary" className="text-xs">
                                {skill.name}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="p-3 bg-primary/5 rounded-md border border-primary/10">
                          <div className="text-xs font-medium mb-1 text-primary">AI Enhanced</div>
                          <div className="flex flex-wrap gap-1">
                            {linkedInData.skills.map(skill => (
                              <Badge 
                                key={skill.id} 
                                variant={skill.proficiency === "AI Suggested" ? "outline" : "secondary"} 
                                className={`text-xs ${skill.proficiency === "AI Suggested" ? "border-primary/50" : ""}`}
                              >
                                {skill.name}
                                {skill.proficiency === "AI Suggested" && (
                                  <Sparkles className="ml-1 h-3 w-3 text-primary" />
                                )}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="preview" className="animate-fade-in">
            <div className="bg-background rounded-lg border shadow-sm p-6 md:p-12">
              <div className="flex justify-end mb-6 print:hidden">
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={handlePrint}
                  >
                    <Printer className="mr-2 h-4 w-4" />
                    Print
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={handleDownloadPDF}
                  >
                    <Download className="mr-2 h-4 w-4" />
                    PDF
                  </Button>
                </div>
              </div>
              
              <div id="portfolio-preview">
                <TemplatePreview 
                  data={linkedInData}
                  settings={portfolioSettings}
                  onContact={handleContact}
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Dashboard;


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { ArrowLeft, Copy, ExternalLink, Share2 } from "lucide-react";
import { getAuthCodeFromUrl, fetchLinkedInData, LinkedInData } from "@/services/linkedin";
import LoadingState from "@/components/LoadingState";
import ProfileCard from "@/components/ProfileCard";
import ExperienceSection from "@/components/ExperienceSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";

const Dashboard = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [linkedInData, setLinkedInData] = useState<LinkedInData | null>(null);
  const [portfolioUrl, setPortfolioUrl] = useState<string>("");
  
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
  
  const handleCopyLink = () => {
    navigator.clipboard.writeText(portfolioUrl);
    toast.success("Portfolio link copied to clipboard");
  };
  
  const handleViewPortfolio = () => {
    if (linkedInData) {
      navigate(`/portfolio/${linkedInData.profile.id}`);
    }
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
              variant="secondary"
              size="sm"
              className="gap-1.5"
              onClick={handleCopyLink}
            >
              <Copy className="h-4 w-4" />
              <span className="hidden sm:inline">Copy Link</span>
            </Button>
            
            <Button 
              size="sm"
              className="gap-1.5"
              onClick={handleViewPortfolio}
            >
              <ExternalLink className="h-4 w-4" />
              <span>View Portfolio</span>
            </Button>
          </div>
        </div>
      </header>
      
      <main className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile column */}
          <div className="md:col-span-1">
            <div className="sticky top-24 space-y-6">
              <ProfileCard profile={linkedInData.profile} />
              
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
                <CardFooter className="flex justify-between">
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={handleViewPortfolio}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Portfolio
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
          
          {/* Content column */}
          <div className="md:col-span-2">
            <Tabs defaultValue="preview">
              <TabsList className="mb-6">
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="customize">Customize</TabsTrigger>
              </TabsList>
              
              <TabsContent value="preview" className="space-y-8 animate-fade-in">
                <ExperienceSection experiences={linkedInData.experiences} />
                <EducationSection education={linkedInData.education} />
                <SkillsSection skills={linkedInData.skills} />
              </TabsContent>
              
              <TabsContent value="customize" className="animate-fade-in">
                <Card>
                  <CardHeader>
                    <CardTitle>Customization Options</CardTitle>
                    <CardDescription>
                      Customize the look and feel of your portfolio.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Customization features coming soon! In the future, you'll be able to:
                    </p>
                    <ul className="mt-4 space-y-2 list-disc list-inside text-muted-foreground">
                      <li>Choose from different themes and layouts</li>
                      <li>Rearrange sections in your portfolio</li>
                      <li>Add custom sections and projects</li>
                      <li>Upload a custom background image</li>
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

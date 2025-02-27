
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { initiateLinkedInAuth } from "@/services/linkedin";
import { Linkedin } from "lucide-react";

interface LinkedInAuthProps {
  className?: string;
  variant?: "default" | "secondary" | "outline" | "ghost";
}

const LinkedInAuth = ({ className, variant = "default" }: LinkedInAuthProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleAuth = async () => {
    setIsLoading(true);
    try {
      initiateLinkedInAuth();
      // The page will redirect to LinkedIn, so no need to setIsLoading(false)
    } catch (error) {
      console.error("LinkedIn auth error:", error);
      setIsLoading(false);
    }
  };

  return (
    <Button 
      variant={variant} 
      size="lg" 
      className={`relative overflow-hidden transition-all duration-300 ${className}`}
      onClick={handleAuth}
      disabled={isLoading}
    >
      <span className="flex items-center gap-2">
        <Linkedin className="h-5 w-5" />
        {isLoading ? "Connecting..." : "Connect with LinkedIn"}
      </span>
      
      {/* Animated background element */}
      <span className="absolute inset-0 h-full w-full scale-0 rounded-full bg-white/10 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"></span>
    </Button>
  );
};

export default LinkedInAuth;

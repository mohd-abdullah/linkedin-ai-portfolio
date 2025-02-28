
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";
import { PortfolioTemplate } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface TemplateCardProps {
  template: PortfolioTemplate;
  title: string;
  description: string;
  thumbnail: string;
  isActive: boolean;
  onSelect: (template: PortfolioTemplate) => void;
}

const TemplateCard = ({
  template,
  title,
  description,
  thumbnail,
  isActive,
  onSelect,
}: TemplateCardProps) => {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <Card 
      className={cn(
        "overflow-hidden transition-all duration-300 cursor-pointer hover-lift relative",
        isActive && "ring-2 ring-primary"
      )}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onClick={() => onSelect(template)}
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={thumbnail} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{
            transform: isHovering ? "scale(1.05)" : "scale(1)"
          }}
        />
        
        {isActive && (
          <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
            <div className="bg-primary text-primary-foreground rounded-full p-1">
              <Check className="h-6 w-6" />
            </div>
          </div>
        )}

        {/* View overlay */}
        <div 
          className={cn(
            "absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity duration-300",
            isHovering ? "opacity-100" : "opacity-0"
          )}
        >
          <Button variant="outline" className="text-white border-white hover:bg-white/20 hover:text-white">
            View Template <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
      
      <CardContent className="p-4">
        <h3 className="font-semibold mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};

export default TemplateCard;

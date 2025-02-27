
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { LinkedInExperience } from "@/services/linkedin";
import { Calendar, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ExperienceSectionProps {
  experiences: LinkedInExperience[];
  className?: string;
}

const formatDate = (date?: { year: number; month?: number }) => {
  if (!date) return "Present";
  
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun", 
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  
  const month = date.month ? monthNames[date.month - 1] : "";
  return `${month} ${date.year}`;
};

const ExperienceSection = ({ experiences, className }: ExperienceSectionProps) => {
  return (
    <div className={cn("space-y-6", className)}>
      <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>
      
      <div className="space-y-4">
        {experiences.map((experience) => (
          <ExperienceCard key={experience.id} experience={experience} />
        ))}
      </div>
    </div>
  );
};

const ExperienceCard = ({ experience }: { experience: LinkedInExperience }) => {
  const [expanded, setExpanded] = useState(false);
  
  const startDate = formatDate(experience.startDate);
  const endDate = experience.current ? "Present" : formatDate(experience.endDate);
  
  return (
    <Card className="overflow-hidden hover-lift">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="hidden sm:flex h-12 w-12 flex-shrink-0 items-center justify-center rounded bg-secondary">
            {experience.companyLogo ? (
              <img 
                src={experience.companyLogo} 
                alt={experience.companyName}
                className="h-8 w-8 object-contain"
              />
            ) : (
              <span className="text-xl font-semibold">
                {experience.companyName.charAt(0)}
              </span>
            )}
          </div>
          
          <div className="flex-1 space-y-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{experience.title}</h3>
              {experience.current && (
                <Badge variant="secondary" className="ml-2">Current</Badge>
              )}
            </div>
            
            <p className="text-sm text-muted-foreground">
              {experience.companyName}
            </p>
            
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span className="flex items-center">
                <Calendar className="mr-1 h-3 w-3" />
                {startDate} - {endDate}
              </span>
              
              {experience.locationName && (
                <span className="flex items-center">
                  <MapPin className="mr-1 h-3 w-3" />
                  {experience.locationName}
                </span>
              )}
            </div>
            
            {experience.description && (
              <div 
                className={cn(
                  "mt-2 text-sm transition-all duration-300",
                  expanded ? "" : "line-clamp-2"
                )}
              >
                <p>{experience.description}</p>
              </div>
            )}
            
            {experience.description && experience.description.length > 150 && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="mt-1 text-xs font-medium text-primary hover:underline"
              >
                {expanded ? "Show less" : "Show more"}
              </button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExperienceSection;

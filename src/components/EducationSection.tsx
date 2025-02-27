
import { Card, CardContent } from "@/components/ui/card";
import { LinkedInEducation } from "@/services/linkedin";
import { GraduationCap, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface EducationSectionProps {
  education: LinkedInEducation[];
  className?: string;
}

const formatDate = (date?: { year: number; month?: number }) => {
  if (!date) return "";
  return date.year.toString();
};

const EducationSection = ({ education, className }: EducationSectionProps) => {
  return (
    <div className={cn("space-y-6", className)}>
      <h2 className="text-2xl font-semibold tracking-tight">Education</h2>
      
      <div className="space-y-4">
        {education.map((edu) => (
          <Card key={edu.id} className="hover-lift">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="hidden sm:flex h-12 w-12 flex-shrink-0 items-center justify-center rounded bg-secondary">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                
                <div className="space-y-1.5">
                  <h3 className="font-semibold">{edu.schoolName}</h3>
                  
                  {(edu.degree || edu.fieldOfStudy) && (
                    <p className="text-sm">
                      {edu.degree}{edu.degree && edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : edu.fieldOfStudy}
                    </p>
                  )}
                  
                  {(edu.startDate || edu.endDate) && (
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="mr-1 h-3 w-3" />
                      {edu.startDate && formatDate(edu.startDate)}
                      {edu.startDate && edu.endDate && " - "}
                      {edu.endDate && formatDate(edu.endDate)}
                    </div>
                  )}
                  
                  {edu.description && (
                    <p className="mt-2 text-sm text-muted-foreground">
                      {edu.description}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default EducationSection;

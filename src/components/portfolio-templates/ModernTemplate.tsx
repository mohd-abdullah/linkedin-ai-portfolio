
import { LinkedInData } from "@/services/linkedin";
import { Mail, Calendar, MapPin, Briefcase, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PortfolioSettings } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ModernTemplateProps {
  data: LinkedInData;
  settings: PortfolioSettings;
  onContact: () => void;
}

const ModernTemplate = ({ data, settings, onContact }: ModernTemplateProps) => {
  const { profile, experiences, education, skills } = data;
  
  return (
    <div className="max-w-4xl mx-auto">
      {/* Header with profile info */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="md:col-span-1">
          <div className="aspect-square rounded-full overflow-hidden bg-muted mb-4">
            {profile.profilePicture ? (
              <img 
                src={profile.profilePicture} 
                alt={`${profile.firstName} ${profile.lastName}`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-muted text-4xl font-medium text-muted-foreground">
                {profile.firstName?.charAt(0)}{profile.lastName?.charAt(0)}
              </div>
            )}
          </div>
          
          {/* Contact info */}
          <div className="space-y-2 text-sm">
            {profile.location?.city && (
              <div className="flex items-center">
                <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>{profile.location.city}, {profile.location.country}</span>
              </div>
            )}
            
            {profile.email && (
              <div className="flex items-center">
                <Mail className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>{profile.email}</span>
              </div>
            )}
            
            {profile.industry && (
              <div className="flex items-center">
                <Briefcase className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>{profile.industry}</span>
              </div>
            )}
          </div>
        </div>
        
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold mb-2">
            {profile.firstName} {profile.lastName}
          </h1>
          
          {profile.headline && (
            <p className="text-xl text-muted-foreground mb-4">{profile.headline}</p>
          )}
          
          {profile.summary && (
            <p className="text-muted-foreground">{profile.summary}</p>
          )}
          
          <div className="mt-6">
            <Button onClick={onContact} className="print:hidden">
              <Mail className="mr-2 h-4 w-4" />
              Contact Me
            </Button>
          </div>
        </div>
      </section>
      
      {/* Main content in two columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Left column */}
        <div className="md:col-span-1 space-y-10">
          {/* Skills section */}
          {settings.showSkills && (
            <section>
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-primary/10 mr-2">
                  <Briefcase className="h-4 w-4" />
                </span>
                Skills
              </h2>
              
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge 
                    key={skill.id} 
                    variant="secondary"
                    className="px-3 py-1 text-sm font-medium"
                  >
                    {skill.name}
                  </Badge>
                ))}
              </div>
            </section>
          )}
          
          {/* Education section */}
          {settings.showEducation && (
            <section>
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-primary/10 mr-2">
                  <GraduationCap className="h-4 w-4" />
                </span>
                Education
              </h2>
              
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id} className="space-y-1">
                    <h3 className="font-medium">{edu.schoolName}</h3>
                    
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
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
        
        {/* Right column - Experience */}
        {settings.showExperience && (
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-primary/10 mr-2">
                <Briefcase className="h-4 w-4" />
              </span>
              Experience
            </h2>
            
            <div className="relative border-l-2 border-muted pl-6 ml-3 space-y-8">
              {experiences.map((exp, index) => (
                <div key={exp.id} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute -left-[30px] w-5 h-5 rounded-full bg-secondary border-4 border-background"></div>
                  
                  <h3 className="font-semibold">{exp.title}</h3>
                  <p className="text-muted-foreground">{exp.companyName}</p>
                  
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground mt-1 mb-2">
                    <span className="flex items-center">
                      <Calendar className="mr-1 h-3 w-3" />
                      {formatDate(exp.startDate)} - {exp.current ? "Present" : formatDate(exp.endDate)}
                    </span>
                    
                    {exp.locationName && (
                      <span className="flex items-center">
                        <MapPin className="mr-1 h-3 w-3" />
                        {exp.locationName}
                      </span>
                    )}
                  </div>
                  
                  {exp.description && (
                    <p className="text-sm text-muted-foreground">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper function for formatting dates
const formatDate = (date?: { year: number; month?: number }) => {
  if (!date) return "Present";
  
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun", 
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  
  const month = date.month ? monthNames[date.month - 1] : "";
  return month ? `${month} ${date.year}` : `${date.year}`;
};

export default ModernTemplate;

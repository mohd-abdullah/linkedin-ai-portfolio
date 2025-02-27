
import { LinkedInData } from "@/services/linkedin";
import { Mail, ExternalLink, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PortfolioSettings } from "@/types/portfolio";

interface MinimalTemplateProps {
  data: LinkedInData;
  settings: PortfolioSettings;
  onContact: () => void;
}

const MinimalTemplate = ({ data, settings, onContact }: MinimalTemplateProps) => {
  const { profile, experiences, education, skills } = data;
  
  return (
    <div className="max-w-3xl mx-auto py-8">
      {/* Minimal header */}
      <header className="mb-16 text-center">
        <h1 className="text-5xl font-bold mb-2 tracking-tight">
          {profile.firstName} {profile.lastName}
        </h1>
        
        {profile.headline && (
          <p className="text-xl text-muted-foreground mt-4 mb-6 max-w-lg mx-auto">
            {profile.headline}
          </p>
        )}
        
        <div className="flex justify-center space-x-4 mt-6">
          <Button onClick={onContact} variant="outline" className="print:hidden rounded-full">
            <Mail className="mr-2 h-4 w-4" />
            Contact
          </Button>
        </div>
      </header>
      
      {/* About section */}
      <section className="mb-20">
        <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-6">About</h2>
        <div className="prose prose-lg max-w-none">
          <p>{profile.summary || "No summary provided."}</p>
        </div>
      </section>
      
      {/* Experience section */}
      {settings.showExperience && (
        <section className="mb-20">
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-6">Experience</h2>
          
          <div className="space-y-12">
            {experiences.map((exp) => (
              <div key={exp.id} className="space-y-2">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-medium">{exp.title}</h3>
                  <div className="text-sm text-muted-foreground">
                    {formatDate(exp.startDate)} — {exp.current ? "Present" : formatDate(exp.endDate)}
                  </div>
                </div>
                
                <p className="text-muted-foreground">{exp.companyName}</p>
                
                {exp.description && (
                  <p className="mt-2 text-muted-foreground">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
      
      {/* Education section */}
      {settings.showEducation && (
        <section className="mb-20">
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-6">Education</h2>
          
          <div className="space-y-8">
            {education.map((edu) => (
              <div key={edu.id} className="space-y-2">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-medium">{edu.schoolName}</h3>
                  <div className="text-sm text-muted-foreground">
                    {edu.startDate && formatDate(edu.startDate)}
                    {edu.startDate && edu.endDate && " — "}
                    {edu.endDate && formatDate(edu.endDate)}
                  </div>
                </div>
                
                {(edu.degree || edu.fieldOfStudy) && (
                  <p className="text-muted-foreground">
                    {edu.degree}{edu.degree && edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : edu.fieldOfStudy}
                  </p>
                )}
                
                {edu.description && (
                  <p className="mt-1 text-muted-foreground">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
      
      {/* Skills section */}
      {settings.showSkills && (
        <section className="mb-16">
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-6">Skills</h2>
          
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Badge 
                key={skill.id} 
                variant="outline"
                className="rounded-full px-3 py-1 text-sm font-medium"
              >
                {skill.name}
              </Badge>
            ))}
          </div>
        </section>
      )}
      
      {/* Minimal footer */}
      <footer className="text-center text-sm text-muted-foreground print:hidden mt-20">
        <p>
          Last updated: {new Date().toLocaleDateString()}
        </p>
      </footer>
    </div>
  );
};

// Helper function for formatting dates
const formatDate = (date?: { year: number; month?: number }) => {
  if (!date) return "";
  return date.year.toString();
};

export default MinimalTemplate;

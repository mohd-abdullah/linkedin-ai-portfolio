
import { LinkedInData } from "@/services/linkedin";
import { Mail, Calendar, MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PortfolioSettings } from "@/types/portfolio";

interface CreativeTemplateProps {
  data: LinkedInData;
  settings: PortfolioSettings;
  onContact: () => void;
}

const CreativeTemplate = ({ data, settings, onContact }: CreativeTemplateProps) => {
  const { profile, experiences, education, skills } = data;
  
  return (
    <div className="max-w-5xl mx-auto">
      {/* Creative header with gradient background */}
      <section className="relative mb-16 rounded-xl overflow-hidden p-8 md:p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent z-0"></div>
        
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2 leading-tight">
              {profile.firstName} <br /> {profile.lastName}
            </h1>
            
            {profile.headline && (
              <p className="text-xl text-muted-foreground mt-4">
                {profile.headline}
              </p>
            )}
          </div>
          
          <div className="flex md:justify-end">
            <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-background shadow-xl">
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
          </div>
        </div>
        
        <div className="relative z-10 mt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {profile.location && (
              <div className="flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-primary" />
                <span>{profile.location.city}, {profile.location.country}</span>
              </div>
            )}
            
            {profile.email && (
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-2 text-primary" />
                <span>{profile.email}</span>
              </div>
            )}
            
            <div className="md:text-right">
              <Button 
                onClick={onContact} 
                variant="outline" 
                className="print:hidden bg-background/80 backdrop-blur-sm"
              >
                <Mail className="mr-2 h-4 w-4" />
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* About section */}
      <section className="mb-16">
        <div className="relative">
          <h2 className="text-3xl font-bold mb-6 inline-block">
            About Me
            <div className="absolute -bottom-1 left-0 w-1/3 h-1 bg-primary/30 rounded-full"></div>
          </h2>
        </div>
        
        <p className="text-lg leading-relaxed">{profile.summary || "No summary provided."}</p>
      </section>
      
      {/* Experience section */}
      {settings.showExperience && (
        <section className="mb-16">
          <div className="relative mb-8">
            <h2 className="text-3xl font-bold inline-block">
              Experience
              <div className="absolute -bottom-1 left-0 w-1/3 h-1 bg-primary/30 rounded-full"></div>
            </h2>
          </div>
          
          <div className="space-y-10">
            {experiences.map((exp) => (
              <div key={exp.id} className="border-l-4 border-primary/20 pl-6 relative">
                <div className="absolute left-[-9px] top-0 w-3.5 h-3.5 rounded-full bg-primary/40"></div>
                
                <h3 className="text-xl font-bold">{exp.title}</h3>
                <p className="text-lg font-medium mb-2">{exp.companyName}</p>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <Calendar className="h-4 w-4" />
                  <span>
                    {formatDate(exp.startDate)} — {exp.current ? "Present" : formatDate(exp.endDate)}
                  </span>
                  
                  {exp.locationName && (
                    <>
                      <span className="w-1 h-1 rounded-full bg-muted-foreground"></span>
                      <MapPin className="h-4 w-4" />
                      <span>{exp.locationName}</span>
                    </>
                  )}
                </div>
                
                {exp.description && (
                  <p className="text-muted-foreground">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
      
      {/* Education & Skills in two columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {/* Education section */}
        {settings.showEducation && (
          <section>
            <div className="relative mb-8">
              <h2 className="text-3xl font-bold inline-block">
                Education
                <div className="absolute -bottom-1 left-0 w-1/3 h-1 bg-primary/30 rounded-full"></div>
              </h2>
            </div>
            
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.id} className="border-l-4 border-primary/20 pl-6 relative">
                  <div className="absolute left-[-9px] top-0 w-3.5 h-3.5 rounded-full bg-primary/40"></div>
                  
                  <h3 className="text-lg font-bold">{edu.schoolName}</h3>
                  
                  {(edu.degree || edu.fieldOfStudy) && (
                    <p className="font-medium">
                      {edu.degree}{edu.degree && edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : edu.fieldOfStudy}
                    </p>
                  )}
                  
                  {(edu.startDate || edu.endDate) && (
                    <div className="flex items-center text-sm text-muted-foreground mt-1 mb-2">
                      <Calendar className="mr-1 h-4 w-4" />
                      {edu.startDate && formatDate(edu.startDate)}
                      {edu.startDate && edu.endDate && " — "}
                      {edu.endDate && formatDate(edu.endDate)}
                    </div>
                  )}
                  
                  {edu.description && (
                    <p className="text-sm text-muted-foreground">{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
        
        {/* Skills section */}
        {settings.showSkills && (
          <section>
            <div className="relative mb-8">
              <h2 className="text-3xl font-bold inline-block">
                Skills
                <div className="absolute -bottom-1 left-0 w-1/3 h-1 bg-primary/30 rounded-full"></div>
              </h2>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {skills.map((skill) => (
                <div 
                  key={skill.id}
                  className="bg-muted px-4 py-3 rounded-lg text-center hover:bg-primary/10 transition-colors"
                >
                  {skill.name}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
      
      {/* Contact call to action */}
      <section className="print:hidden mb-8">
        <div className="relative p-8 md:p-12 rounded-xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent text-center">
          <h2 className="text-2xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Interested in collaborating or have a project in mind? Feel free to reach out!
          </p>
          
          <Button onClick={onContact} size="lg" className="bg-background">
            <Mail className="mr-2 h-4 w-4" />
            Get In Touch
          </Button>
        </div>
      </section>
    </div>
  );
};

// Helper function for formatting dates
const formatDate = (date?: { year: number; month?: number }) => {
  if (!date) return "";
  
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun", 
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  
  const month = date.month ? monthNames[date.month - 1] : "";
  return month ? `${month} ${date.year}` : `${date.year}`;
};

export default CreativeTemplate;

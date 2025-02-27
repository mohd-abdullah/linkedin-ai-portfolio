
import { LinkedInData } from "@/services/linkedin";
import ProfileCard from "@/components/ProfileCard";
import ExperienceSection from "@/components/ExperienceSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PortfolioSettings } from "@/types/portfolio";

interface ClassicTemplateProps {
  data: LinkedInData;
  settings: PortfolioSettings;
  onContact: () => void;
}

const ClassicTemplate = ({ data, settings, onContact }: ClassicTemplateProps) => {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Profile section */}
      <section className="mb-12 animate-fade-in">
        <ProfileCard profile={data.profile} />
      </section>
      
      {/* Experience section */}
      {settings.showExperience && (
        <section className="mb-12 animate-slide-up" style={{ animationDelay: "100ms" }}>
          <ExperienceSection experiences={data.experiences} />
        </section>
      )}
      
      {/* Education section */}
      {settings.showEducation && (
        <section className="mb-12 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <EducationSection education={data.education} />
        </section>
      )}
      
      {/* Skills section */}
      {settings.showSkills && (
        <section className="mb-12 animate-slide-up" style={{ animationDelay: "300ms" }}>
          <SkillsSection skills={data.skills} />
        </section>
      )}
      
      {/* Contact section */}
      <section className="print:hidden animate-slide-up" style={{ animationDelay: "400ms" }}>
        <div className="bg-muted/30 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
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
      </section>
    </div>
  );
};

export default ClassicTemplate;

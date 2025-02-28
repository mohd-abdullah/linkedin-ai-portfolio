
import { LinkedInData } from "@/services/linkedin";
import ProfileCard from "@/components/ProfileCard";
import ExperienceSection from "@/components/ExperienceSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import { Mail, LayoutGrid, Briefcase, GraduationCap, Code, FileText } from "lucide-react";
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
      {/* Introduction section */}
      <section id="intro" className="mb-12 pt-4 animate-fade-in">
        <div className="flex items-center gap-2 mb-6">
          <div className="bg-primary/10 p-2 rounded-full">
            <LayoutGrid className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">Introduction</h2>
        </div>
        <ProfileCard profile={data.profile} />
      </section>
      
      {/* Experience section */}
      {settings.showExperience && (
        <section id="experience" className="mb-12 pt-4 animate-slide-up" style={{ animationDelay: "100ms" }}>
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-primary/10 p-2 rounded-full">
              <Briefcase className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Experience</h2>
          </div>
          <ExperienceSection experiences={data.experiences} />
        </section>
      )}
      
      {/* Education section */}
      {settings.showEducation && (
        <section id="education" className="mb-12 pt-4 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-primary/10 p-2 rounded-full">
              <GraduationCap className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Education</h2>
          </div>
          <EducationSection education={data.education} />
        </section>
      )}
      
      {/* Skills section */}
      {settings.showSkills && (
        <section id="skills" className="mb-12 pt-4 animate-slide-up" style={{ animationDelay: "300ms" }}>
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-primary/10 p-2 rounded-full">
              <Code className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Skills</h2>
          </div>
          <SkillsSection skills={data.skills} />
        </section>
      )}
      
      {/* Projects section - can be added in the future */}
      <section id="projects" className="mb-12 pt-4 animate-slide-up" style={{ animationDelay: "400ms" }}>
        <div className="flex items-center gap-2 mb-6">
          <div className="bg-primary/10 p-2 rounded-full">
            <Code className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">Projects</h2>
        </div>
        <div className="bg-muted/30 rounded-lg p-8 text-center">
          <h3 className="text-xl font-medium mb-2">Portfolio Projects</h3>
          <p className="text-muted-foreground mb-4">
            This section can be used to showcase your projects and portfolio work.
          </p>
          <div className="text-sm text-muted-foreground">
            This is a placeholder section. In a full implementation, this would display actual projects.
          </div>
        </div>
      </section>
      
      {/* Recent Posts section - can be added in the future */}
      <section id="posts" className="mb-12 pt-4 animate-slide-up" style={{ animationDelay: "500ms" }}>
        <div className="flex items-center gap-2 mb-6">
          <div className="bg-primary/10 p-2 rounded-full">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">Recent Posts</h2>
        </div>
        <div className="bg-muted/30 rounded-lg p-8 text-center">
          <h3 className="text-xl font-medium mb-2">Latest Articles & Updates</h3>
          <p className="text-muted-foreground mb-4">
            This section can be used to showcase your recent blog posts, articles, or updates.
          </p>
          <div className="text-sm text-muted-foreground">
            This is a placeholder section. In a full implementation, this would display actual blog posts.
          </div>
        </div>
      </section>
      
      {/* Contact section */}
      <section id="contact" className="print:hidden animate-slide-up" style={{ animationDelay: "600ms" }}>
        <div className="flex items-center gap-2 mb-6">
          <div className="bg-primary/10 p-2 rounded-full">
            <Mail className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">Contact</h2>
        </div>
        <div className="bg-muted/30 rounded-lg p-8 text-center">
          <h3 className="text-xl font-medium mb-2">Get in Touch</h3>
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

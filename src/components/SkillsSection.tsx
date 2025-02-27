
import { LinkedInSkill } from "@/services/linkedin";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SkillsSectionProps {
  skills: LinkedInSkill[];
  className?: string;
}

const SkillsSection = ({ skills, className }: SkillsSectionProps) => {
  // Group skills by first letter to create a visually appealing layout
  const groupedSkills: Record<string, LinkedInSkill[]> = {};
  
  skills.forEach(skill => {
    const firstLetter = skill.name.charAt(0).toUpperCase();
    if (!groupedSkills[firstLetter]) {
      groupedSkills[firstLetter] = [];
    }
    groupedSkills[firstLetter].push(skill);
  });

  return (
    <div className={cn("space-y-6", className)}>
      <h2 className="text-2xl font-semibold tracking-tight">Skills</h2>
      
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <Badge 
            key={skill.id} 
            variant="secondary"
            className="px-3 py-1 text-sm font-medium transition-all duration-300 hover:bg-secondary/80"
          >
            {skill.name}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default SkillsSection;

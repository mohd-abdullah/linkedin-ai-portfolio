
import { LinkedInData } from "@/services/linkedin";
import { PortfolioSettings } from "@/types/portfolio";
import ClassicTemplate from "@/components/portfolio-templates/ClassicTemplate";
import ModernTemplate from "@/components/portfolio-templates/ModernTemplate";
import MinimalTemplate from "@/components/portfolio-templates/MinimalTemplate";
import CreativeTemplate from "@/components/portfolio-templates/CreativeTemplate";

interface TemplatePreviewProps {
  data: LinkedInData;
  settings: PortfolioSettings;
  onContact: () => void;
}

const TemplatePreview = ({ data, settings, onContact }: TemplatePreviewProps) => {
  // Render the appropriate template based on settings
  switch (settings.template) {
    case "modern":
      return <ModernTemplate data={data} settings={settings} onContact={onContact} />;
    case "minimal":
      return <MinimalTemplate data={data} settings={settings} onContact={onContact} />;
    case "creative":
      return <CreativeTemplate data={data} settings={settings} onContact={onContact} />;
    case "classic":
    default:
      return <ClassicTemplate data={data} settings={settings} onContact={onContact} />;
  }
};

export default TemplatePreview;

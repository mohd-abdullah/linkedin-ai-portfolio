
import { PortfolioTemplate, PortfolioSettings } from "@/types/portfolio";
import TemplateCard from "@/components/TemplateCard";

interface PortfolioTemplateSelectorProps {
  selectedTemplate: PortfolioTemplate;
  onSelectTemplate: (template: PortfolioTemplate) => void;
}

const PortfolioTemplateSelector = ({
  selectedTemplate,
  onSelectTemplate,
}: PortfolioTemplateSelectorProps) => {
  const templates = [
    {
      id: "classic",
      title: "Classic",
      description: "Traditional layout with clean sections for experience, education, and skills.",
      thumbnail: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      id: "modern",
      title: "Modern",
      description: "Contemporary design with timeline-based layout and sidebar elements.",
      thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      id: "minimal",
      title: "Minimal",
      description: "Elegant, minimalist design focusing on typography and whitespace.",
      thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      id: "creative",
      title: "Creative",
      description: "Bold, expressive layout with decorative elements and gradients.",
      thumbnail: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    }
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium">Choose a Template</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {templates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template.id as PortfolioTemplate}
            title={template.title}
            description={template.description}
            thumbnail={template.thumbnail}
            isActive={selectedTemplate === template.id}
            onSelect={onSelectTemplate}
          />
        ))}
      </div>
    </div>
  );
};

export default PortfolioTemplateSelector;

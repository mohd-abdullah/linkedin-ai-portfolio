
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { PortfolioSettings } from "@/types/portfolio";
import PortfolioTemplateSelector from "./PortfolioTemplateSelector";

interface PortfolioSettingsPanelProps {
  settings: PortfolioSettings;
  onSettingsChange: (settings: PortfolioSettings) => void;
}

const PortfolioSettingsPanel = ({
  settings,
  onSettingsChange,
}: PortfolioSettingsPanelProps) => {
  // Handler for checkbox changes
  const handleToggleSetting = (key: keyof PortfolioSettings) => {
    onSettingsChange({
      ...settings,
      [key]: !settings[key],
    });
  };

  // Handler for template selection
  const handleTemplateChange = (template: PortfolioSettings["template"]) => {
    onSettingsChange({
      ...settings,
      template,
    });
  };

  return (
    <div className="space-y-6">
      <PortfolioTemplateSelector
        selectedTemplate={settings.template}
        onSelectTemplate={handleTemplateChange}
      />
      
      <Card>
        <CardHeader>
          <CardTitle>Visibility Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="showExperience" 
                checked={settings.showExperience}
                onCheckedChange={() => handleToggleSetting("showExperience")}
              />
              <Label htmlFor="showExperience">Show Experience</Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="showEducation" 
                checked={settings.showEducation}
                onCheckedChange={() => handleToggleSetting("showEducation")}
              />
              <Label htmlFor="showEducation">Show Education</Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="showSkills" 
                checked={settings.showSkills}
                onCheckedChange={() => handleToggleSetting("showSkills")}
              />
              <Label htmlFor="showSkills">Show Skills</Label>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PortfolioSettingsPanel;

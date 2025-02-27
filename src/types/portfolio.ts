
export type PortfolioTemplate = "classic" | "modern" | "minimal" | "creative";

export interface PortfolioSettings {
  template: PortfolioTemplate;
  primaryColor?: string;
  showProjects: boolean;
  showSkills: boolean;
  showEducation: boolean;
  showExperience: boolean;
}

export const defaultPortfolioSettings: PortfolioSettings = {
  template: "classic",
  primaryColor: "#000000",
  showProjects: true,
  showSkills: true,
  showEducation: true,
  showExperience: true,
};


import { LinkedInData } from "./linkedin";
import { toast } from "sonner";

// Replace with your Gemini API key if you have one
// In production, this should be stored securely (e.g., environment variables or a backend service)
const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY";
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent";

export interface EnhancementOptions {
  enhanceSummary?: boolean;
  enhanceExperience?: boolean;
  enhanceSkills?: boolean;
}

// Function to enhance profile summary
export const enhanceProfileSummary = async (
  originalSummary: string,
  firstName: string,
  headline?: string
): Promise<string> => {
  try {
    const prompt = `
      I have a LinkedIn profile summary that I'd like to improve to sound more professional and engaging.
      Here is my current summary: "${originalSummary || "No summary provided."}"
      My name is ${firstName} and my professional headline is: "${headline || "Not specified"}".
      Please rewrite this summary to be more compelling, highlighting my professional value and using engaging language.
      Keep it concise (2-3 paragraphs) and professional. Don't add specific achievements or details that aren't mentioned in the original.
    `;

    const enhancedSummary = await callGeminiAPI(prompt);
    return enhancedSummary || originalSummary;
  } catch (error) {
    console.error("Error enhancing profile summary:", error);
    return originalSummary;
  }
};

// Function to enhance experience descriptions
export const enhanceExperienceDescription = async (
  title: string,
  companyName: string,
  originalDescription?: string
): Promise<string> => {
  try {
    const prompt = `
      I want to improve the description of my work experience as a ${title} at ${companyName}.
      Current description: "${originalDescription || "No description provided."}"
      Please enhance this description to be more impactful, focusing on achievements and responsibilities.
      Use professional language and action verbs. Keep it concise (3-5 sentences) and don't add specific metrics or details that weren't in the original.
    `;

    const enhancedDescription = await callGeminiAPI(prompt);
    return enhancedDescription || (originalDescription || "");
  } catch (error) {
    console.error("Error enhancing experience description:", error);
    return originalDescription || "";
  }
};

// Function to suggest additional skills based on experience
export const suggestAdditionalSkills = async (
  currentSkills: string[],
  jobTitles: string[]
): Promise<string[]> => {
  try {
    const skillsString = currentSkills.join(", ");
    const titlesString = jobTitles.join(", ");
    
    const prompt = `
      Based on my job titles: ${titlesString}
      And my current skills: ${skillsString}
      Please suggest 5 additional relevant skills I might have but haven't listed.
      Return only the skills as a comma-separated list, with no additional text or explanation.
    `;

    const suggestedSkillsText = await callGeminiAPI(prompt);
    const suggestedSkills = suggestedSkillsText
      .split(",")
      .map(skill => skill.trim())
      .filter(skill => skill && !currentSkills.includes(skill));
    
    return suggestedSkills;
  } catch (error) {
    console.error("Error suggesting additional skills:", error);
    return [];
  }
};

// Main function to enhance the full LinkedIn profile
export const enhanceLinkedInProfile = async (
  data: LinkedInData,
  options: EnhancementOptions = {
    enhanceSummary: true,
    enhanceExperience: true,
    enhanceSkills: true
  }
): Promise<LinkedInData> => {
  try {
    toast.info("AI is enhancing your portfolio...");
    
    // Create a deep copy of the data to avoid mutating the original
    const enhancedData: LinkedInData = JSON.parse(JSON.stringify(data));
    
    // Enhance profile summary
    if (options.enhanceSummary && enhancedData.profile.summary) {
      enhancedData.profile.summary = await enhanceProfileSummary(
        enhancedData.profile.summary,
        enhancedData.profile.firstName,
        enhancedData.profile.headline
      );
    }
    
    // Enhance experience descriptions
    if (options.enhanceExperience) {
      for (let i = 0; i < enhancedData.experiences.length; i++) {
        const exp = enhancedData.experiences[i];
        if (exp.description) {
          enhancedData.experiences[i].description = await enhanceExperienceDescription(
            exp.title,
            exp.companyName,
            exp.description
          );
        }
      }
    }
    
    // Suggest additional skills
    if (options.enhanceSkills) {
      const currentSkills = enhancedData.skills.map(skill => skill.name);
      const jobTitles = enhancedData.experiences.map(exp => exp.title);
      
      const suggestedSkills = await suggestAdditionalSkills(currentSkills, jobTitles);
      
      // Add suggested skills to the profile
      let nextId = Math.max(...enhancedData.skills.map(s => parseInt(s.id.replace(/\D/g, '')))) + 1;
      
      suggestedSkills.forEach(skillName => {
        enhancedData.skills.push({
          id: `skill${nextId}`,
          name: skillName,
          // Add an AI badge to distinguish AI-suggested skills
          proficiency: "AI Suggested"
        });
        nextId++;
      });
    }
    
    toast.success("Portfolio enhanced with AI!");
    return enhancedData;
  } catch (error) {
    console.error("Error enhancing LinkedIn profile:", error);
    toast.error("Failed to enhance portfolio. Using original data instead.");
    return data;
  }
};

// Helper function to call Gemini API
const callGeminiAPI = async (prompt: string): Promise<string> => {
  try {
    // For demo/development purposes, simulate API call to avoid API key requirements
    if (!GEMINI_API_KEY || GEMINI_API_KEY === "YOUR_GEMINI_API_KEY") {
      console.log("Using simulation mode for Gemini API");
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
      return simulateGeminiResponse(prompt);
    }
    
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        }
      })
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      console.error("Gemini API error:", errorData);
      throw new Error("Failed to call Gemini API");
    }
    
    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "";
  }
};

// Function to simulate Gemini API responses for development without an API key
const simulateGeminiResponse = (prompt: string): string => {
  // Check if it's a summary enhancement request
  if (prompt.includes("I have a LinkedIn profile summary")) {
    return "As a dedicated and innovative professional, I bring a blend of technical expertise and creative problem-solving to every challenge. With a proven track record of delivering impactful solutions across diverse industries, I thrive in collaborative environments where I can leverage my skills to drive meaningful results.\n\nPassionate about continuous learning and staying at the forefront of industry trends, I consistently seek opportunities to expand my knowledge base and implement cutting-edge approaches. My goal is to contribute to organizational success while fostering growth for both myself and those around me.";
  }
  
  // Check if it's an experience enhancement request
  if (prompt.includes("I want to improve the description of my work experience")) {
    return "Led cross-functional teams to deliver high-impact projects, consistently exceeding stakeholder expectations. Spearheaded the implementation of innovative solutions that streamlined workflows and increased departmental efficiency by significant margins. Collaborated with senior leadership to develop strategic initiatives aligned with core business objectives while mentoring junior team members.";
  }
  
  // Check if it's a skills suggestion request
  if (prompt.includes("suggest 5 additional relevant skills")) {
    return "Project Management, Data Analysis, Strategic Planning, Cross-functional Collaboration, Stakeholder Communication";
  }
  
  return "Enhanced content would appear here with a valid Gemini API key.";
};

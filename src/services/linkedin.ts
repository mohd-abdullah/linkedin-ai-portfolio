
// LinkedIn API integration service
import { toast } from "sonner";

// Types for LinkedIn responses
export interface LinkedInProfile {
  id: string;
  firstName: string;
  lastName: string;
  profilePicture?: string;
  headline?: string;
  summary?: string;
  email?: string;
  industry?: string;
  location?: {
    country?: string;
    city?: string;
  };
}

export interface LinkedInExperience {
  id: string;
  companyName: string;
  title: string;
  startDate: {
    year: number;
    month: number;
  };
  endDate?: {
    year: number;
    month: number;
  };
  description?: string;
  locationName?: string;
  companyLogo?: string;
  current: boolean;
}

export interface LinkedInEducation {
  id: string;
  schoolName: string;
  degree?: string;
  fieldOfStudy?: string;
  startDate?: {
    year: number;
    month?: number;
  };
  endDate?: {
    year: number;
    month?: number;
  };
  description?: string;
}

export interface LinkedInSkill {
  id: string;
  name: string;
  proficiency?: string;
}

export interface LinkedInData {
  profile: LinkedInProfile;
  experiences: LinkedInExperience[];
  education: LinkedInEducation[];
  skills: LinkedInSkill[];
}

// LinkedIn auth configuration
const LINKEDIN_CLIENT_ID = "YOUR_LINKEDIN_CLIENT_ID"; // Should be replaced with actual client ID
const REDIRECT_URI = window.location.origin + "/dashboard";
const SCOPE = "r_liteprofile r_emailaddress r_basicprofile";

// Function to initiate LinkedIn OAuth
export const initiateLinkedInAuth = () => {
  const authUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${LINKEDIN_CLIENT_ID}&redirect_uri=${encodeURIComponent(
    REDIRECT_URI
  )}&scope=${encodeURIComponent(SCOPE)}`;
  
  window.location.href = authUrl;
};

// Check if we have a code in the URL (after redirect)
export const getAuthCodeFromUrl = (): string | null => {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get("code");
};

// Mock function for fetching profile data 
// In a real implementation, this would make API calls to LinkedIn
export const fetchLinkedInData = async (code: string): Promise<LinkedInData> => {
  // For demo purposes, we'll return mock data
  // In a real app, you would exchange the code for an access token
  // and then use that token to fetch the user's profile data
  
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Return mock data
    return {
      profile: {
        id: "linkedin123456",
        firstName: "Alex",
        lastName: "Johnson",
        profilePicture: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=300&h=300&q=80",
        headline: "Senior Software Engineer | React | TypeScript | Node.js",
        summary: "Passionate software engineer with 5+ years of experience building web applications. Focused on creating elegant solutions to complex problems.",
        industry: "Computer Software",
        location: {
          country: "United States",
          city: "San Francisco"
        }
      },
      experiences: [
        {
          id: "exp1",
          companyName: "TechCorp Inc.",
          title: "Senior Software Engineer",
          startDate: {
            year: 2020,
            month: 3
          },
          description: "Lead developer for the company's main product, responsible for architecture decisions and implementing new features. Managed a team of 5 developers.",
          locationName: "San Francisco, CA",
          current: true
        },
        {
          id: "exp2",
          companyName: "WebSolutions LLC",
          title: "Software Developer",
          startDate: {
            year: 2018,
            month: 6
          },
          endDate: {
            year: 2020,
            month: 2
          },
          description: "Developed and maintained various client projects using React, Node.js, and MongoDB. Collaborated with designers to implement responsive UI.",
          locationName: "Boston, MA",
          current: false
        },
        {
          id: "exp3",
          companyName: "StartupXYZ",
          title: "Junior Developer",
          startDate: {
            year: 2016,
            month: 5
          },
          endDate: {
            year: 2018,
            month: 5
          },
          description: "Assisted in developing the company's MVP. Worked on both frontend and backend components.",
          locationName: "New York, NY",
          current: false
        }
      ],
      education: [
        {
          id: "edu1",
          schoolName: "MIT",
          degree: "Master's Degree",
          fieldOfStudy: "Computer Science",
          startDate: {
            year: 2014
          },
          endDate: {
            year: 2016
          },
          description: "Focused on artificial intelligence and machine learning."
        },
        {
          id: "edu2",
          schoolName: "Berkeley",
          degree: "Bachelor's Degree",
          fieldOfStudy: "Software Engineering",
          startDate: {
            year: 2010
          },
          endDate: {
            year: 2014
          },
          description: "Dean's list. Participated in multiple hackathons."
        }
      ],
      skills: [
        { id: "skill1", name: "JavaScript" },
        { id: "skill2", name: "React" },
        { id: "skill3", name: "Node.js" },
        { id: "skill4", name: "TypeScript" },
        { id: "skill5", name: "MongoDB" },
        { id: "skill6", name: "HTML/CSS" },
        { id: "skill7", name: "Git" },
        { id: "skill8", name: "Docker" },
        { id: "skill9", name: "AWS" },
        { id: "skill10", name: "RESTful APIs" }
      ]
    };
  } catch (error) {
    toast.error("Failed to fetch LinkedIn data");
    console.error("LinkedIn API error:", error);
    throw error;
  }
};

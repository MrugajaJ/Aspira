
import { toast } from "sonner";

export interface CareerSuggestion {
  id: string;
  title: string;
  location: string;
  salary: number;
  description: string;
  education: string;
  skills: string[];
  growthPotential: string;
}

export interface LocationData {
  location: string;
  count: number;
}

export interface SalaryDistribution {
  range: string;
  count: number;
}

export interface CareerAnalysisResponse {
  suggestions: CareerSuggestion[];
  locationData: LocationData[];
  salaryDistribution: SalaryDistribution[];
}

// This is where you'll connect your Python backend
const API_URL = "/api";

export const analyzeCareerQuery = async (query: string): Promise<CareerAnalysisResponse> => {
  try {
    // TODO: Replace with actual backend call when Python backend is ready
    // const response = await fetch(`${API_URL}/analyze`, {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({ query }),
    // });
    
    // if (!response.ok) {
    //   throw new Error(`API error: ${response.status}`);
    // }
    
    // return await response.json();
    
    // Mock response for development
    console.log("Sending query to backend (mocked):", query);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API delay
    
    return {
      suggestions: [
        {
          id: "1",
          title: "Data Scientist",
          location: "San Francisco, CA",
          salary: 120000,
          description: "Analyze and interpret complex data to help organizations make better decisions.",
          education: "Master's in Computer Science, Statistics, or related field",
          skills: ["Python", "R", "Machine Learning", "SQL", "Data Visualization"],
          growthPotential: "High demand across industries with 22% projected growth over the next decade."
        },
        {
          id: "2",
          title: "UX Designer",
          location: "New York, NY",
          salary: 95000,
          description: "Create meaningful and relevant experiences for users of products and services.",
          education: "Bachelor's in Design, HCI, or related field",
          skills: ["User Research", "Wireframing", "Prototyping", "Figma", "User Testing"],
          growthPotential: "Steady growth with increasing focus on digital products."
        },
        {
          id: "3",
          title: "Software Engineer",
          location: "Austin, TX",
          salary: 110000,
          description: "Design and build applications and systems that solve real-world problems.",
          education: "Bachelor's in Computer Science or related field",
          skills: ["JavaScript", "React", "Node.js", "Python", "Git"],
          growthPotential: "Consistently high demand with diverse industry opportunities."
        },
        {
          id: "4",
          title: "Digital Marketing Specialist",
          location: "Chicago, IL",
          salary: 75000,
          description: "Develop and implement marketing strategies to promote brands and products online.",
          education: "Bachelor's in Marketing, Communications, or related field",
          skills: ["SEO/SEM", "Social Media Marketing", "Content Strategy", "Analytics", "Email Marketing"],
          growthPotential: "Rapidly evolving field with increasing demand for digital expertise."
        },
        {
          id: "5",
          title: "Product Manager",
          location: "Seattle, WA",
          salary: 115000,
          description: "Guide the development of products from conception to launch and beyond.",
          education: "Bachelor's in Business, Engineering, or related field",
          skills: ["Market Research", "Strategic Planning", "Cross-functional Leadership", "User Stories", "Agile"],
          growthPotential: "Strong demand with opportunities for advancement to senior leadership."
        },
        {
          id: "6",
          title: "Cybersecurity Analyst",
          location: "Washington, DC",
          salary: 100000,
          description: "Protect computer systems and networks from cyber threats and attacks.",
          education: "Bachelor's in Computer Science, IT, or related field",
          skills: ["Network Security", "Threat Analysis", "Security Tools", "Incident Response", "Risk Assessment"],
          growthPotential: "Critical and growing field with excellent long-term prospects."
        }
      ],
      locationData: [
        { location: "San Francisco, CA", count: 256 },
        { location: "New York, NY", count: 212 },
        { location: "Austin, TX", count: 187 },
        { location: "Seattle, WA", count: 165 },
        { location: "Chicago, IL", count: 134 },
        { location: "Washington, DC", count: 122 }
      ],
      salaryDistribution: [
        { range: "$40K-$60K", count: 125 },
        { range: "$60K-$80K", count: 210 },
        { range: "$80K-$100K", count: 350 },
        { range: "$100K-$120K", count: 275 },
        { range: "$120K-$140K", count: 180 },
        { range: "$140K+", count: 95 }
      ]
    };
  } catch (error) {
    console.error("Failed to analyze career query:", error);
    toast.error("Failed to analyze your career query. Please try again.");
    throw error;
  }
};

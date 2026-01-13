// frontend/src/services/apiService.ts
import axios from "axios";
import { toast } from "sonner";

export interface CareerSuggestion {
  id: string;
  title: string;
  location: string;
  salary: string;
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
  guidance: string;  // New field
  suggestions: CareerSuggestion[];
  locationData: LocationData[];
  salaryDistribution: SalaryDistribution[];
  session_id: string;  // Session ID for conversation continuity
}

const API_URL = "http://localhost:8000";

// Store session ID in localStorage for persistence across page refreshes
const getSessionId = (): string | null => {
  return localStorage.getItem("career_session_id");
};

const setSessionId = (sessionId: string): void => {
  localStorage.setItem("career_session_id", sessionId);
};

export const clearSession = (): void => {
  localStorage.removeItem("career_session_id");
};

export const analyzeCareerQuery = async (query: string): Promise<CareerAnalysisResponse> => {
  try {
    const sessionId = getSessionId();
    console.log("Sending request to:", `${API_URL}/chat`, "with query:", query, "session:", sessionId);
    
    const response = await axios.post(`${API_URL}/chat`, { 
      query,
      session_id: sessionId  // Include session ID if exists
    }, { 
      timeout: 30000,
      headers: { "Content-Type": "application/json" },
    });
    
    console.log("Response received:", response.data);
    
    // Store the session ID from response
    if (response.data.session_id) {
      setSessionId(response.data.session_id);
      console.log("Session ID saved:", response.data.session_id);
    }
    
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Axios error:", error.response?.status, error.response?.data);
      toast.error(`Failed to fetch data: ${error.response?.status || "Network Error"}`);
    } else {
      console.error("Unexpected error:", error);
      toast.error("An unexpected error occurred.");
    }
    throw error;
  }
};
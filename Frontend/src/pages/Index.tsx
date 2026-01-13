// frontend/src/pages/Index.tsx
import { useState } from "react";
import { SearchBar } from "@/components/SearchBar";
import { CareerGrid } from "@/components/CareerGrid";
import { DataInsights } from "@/components/DataInsights";
import { AssistantTip } from "@/components/AssistantTip";
import { NavBar } from "@/components/NavBar";
import { analyzeCareerQuery, type CareerSuggestion, type LocationData, type SalaryDistribution } from "@/services/apiService";
import { toast } from "sonner";
import { Sparkles } from "lucide-react";

const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [careers, setCareers] = useState<CareerSuggestion[]>([]);
  const [locationData, setLocationData] = useState<LocationData[]>([]);
  const [salaryDistribution, setSalaryDistribution] = useState<SalaryDistribution[]>([]);
  const [guidance, setGuidance] = useState<string>("");  // New state
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    try {
      const response = await analyzeCareerQuery(query);
      setCareers(response.suggestions);
      setLocationData(response.locationData);
      setSalaryDistribution(response.salaryDistribution);
      setGuidance(response.guidance);  // Set guidance
      setHasSearched(true);
      toast.success("Career analysis complete!");
    } catch (error) {
      console.error("Search failed:", error);
      toast.error("Something went wrong with your search. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      
      <main className="flex-1 container py-8 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2 inline-flex items-center gap-2">
            Discover Your Ideal Career
            <Sparkles className="h-8 w-8 text-orange" />
          </h1>
          <p className="text-xl text-muted-foreground max-w-xl mx-auto">
            Tell us about your interests and skills, and we'll suggest careers that might be perfect for you.
          </p>
        </div>
        
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        
        <div className="mt-10">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block relative w-16 h-16">
                <div className="absolute top-0 w-16 h-16 rounded-full border-4 border-primary opacity-25"></div>
                <div className="absolute top-0 w-16 h-16 rounded-full border-4 border-primary opacity-75 border-t-transparent animate-spin"></div>
              </div>
              <p className="mt-4 text-muted-foreground">Analyzing your career possibilities...</p>
            </div>
          ) : (
            <>
              {hasSearched && (
                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-4">Career Guidance</h2>
                  <p className="text-lg text-gray-700 mb-6 whitespace-pre-wrap">{guidance}</p>
                  <h2 className="text-2xl font-bold mb-6">Career Suggestions</h2>
                  <CareerGrid careers={careers} />
                </div>
              )}
            </>
          )}
        </div>
      </main>
      
      {hasSearched && <AssistantTip />}
    </div>
  );
};

export default Index;
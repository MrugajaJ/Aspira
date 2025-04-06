
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Sparkles } from "lucide-react";
import { toast } from "sonner";

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export const SearchBar = ({ onSearch, isLoading }: SearchBarProps) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim().length < 3) {
      toast.warning("Please enter at least 3 characters");
      return;
    }
    onSearch(query);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit(e);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in">
      <div className="relative">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="What are your interests or career dilemmas?"
              className="pl-10 pr-4 py-6 text-lg rounded-full border-2 border-border focus-visible:ring-2 focus-visible:ring-ring hover:border-primary/50 transition-all"
              disabled={isLoading}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <span className="sr-only">Clear search</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            )}
          </div>
          <Button 
            type="submit" 
            size="lg" 
            className="rounded-full px-6 py-6 bg-gradient-to-r from-teal-light to-purple-light hover:opacity-90 transition-opacity"
            disabled={isLoading}
          >
            <Sparkles className="mr-2 h-5 w-5" />
            <span>{isLoading ? "Analyzing..." : "Explore Careers"}</span>
          </Button>
        </form>
      </div>
      <p className="text-sm text-muted-foreground mt-2 text-center">
        Try: "I enjoy problem-solving and working with data" or "I'm creative and like helping others"
      </p>
    </div>
  );
};

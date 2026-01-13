
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, X } from "lucide-react";

const tips = [
  "Try being specific about your interests to get more targeted career suggestions.",
  "Many roles have overlapping skills. Consider careers that share your core strengths.",
  "Don't focus solely on salary - work-life balance and growth potential matter too.",
  "Explore careers across industries to discover opportunities you might not have considered.",
  "Consider including both technical and soft skills in your career search.",
  "Remote work has expanded job opportunities beyond traditional locations.",
  "Emerging fields like AI and sustainability offer novel career paths.",
];

export const AssistantTip = () => {
  const [visible, setVisible] = useState(false);
  const [tip, setTip] = useState("");
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Only show tips after initial delay and if not dismissed
    if (!dismissed) {
      const showTimer = setTimeout(() => {
        setTip(tips[Math.floor(Math.random() * tips.length)]);
        setVisible(true);
      }, 10000);
      
      return () => clearTimeout(showTimer);
    }
  }, [dismissed]);

  const handleDismiss = () => {
    setVisible(false);
    // Wait for animation to finish before updating state
    setTimeout(() => setDismissed(true), 300);
  };

  if (dismissed) return null;

  return (
    <div className={`fixed bottom-6 right-6 z-10 transform transition-all duration-300 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
      <Card className="w-64 shadow-lg border-primary/20 bg-gradient-to-br from-background to-muted/50">
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center">
              <div className="bg-primary/10 p-1.5 rounded-full mr-2">
                <Lightbulb className="h-4 w-4 text-primary animate-pulse-scale" />
              </div>
              <span className="font-medium text-sm">Career Tip</span>
            </div>
            <Button variant="ghost" size="icon" className="h-6 w-6 -mr-1 -mt-1" onClick={handleDismiss}>
              <X className="h-3 w-3" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">{tip}</p>
        </CardContent>
      </Card>
    </div>
  );
};

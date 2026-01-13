import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronUp, MapPin, GraduationCap, Briefcase, TrendingUp } from "lucide-react";
import { type CareerSuggestion } from "@/services/apiService";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

interface CareerCardProps {
  career: CareerSuggestion;
}

export const CareerCard = ({ career }: CareerCardProps) => {
  const [expanded, setExpanded] = useState(false);
  const { title, location, salary, description, education, skills, growthPotential } = career;

  const formatSalary = (salary: string) => {
    // Handle string salary from backend (e.g., "Not available" or "50000")
    const amount = parseFloat(salary);
    if (isNaN(amount)) return salary; // Return as-is if not a number
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Card className={`overflow-hidden hover-card-effect ${expanded ? 'border-primary' : ''}`}>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold">{title}</h3>
          <Badge variant="outline" className="flex items-center gap-1 bg-accent/10">
            <MapPin className="h-3 w-3" />
            {location}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pb-0">
        {/* Truncate description to 7 lines when not expanded */}
        <p
          className={`text-muted-foreground mb-3 ${
            !expanded ? 'line-clamp-3 overflow-hidden' : 'whitespace-pre-wrap'
          }`}
        >
          {description}
        </p>
        <div className="text-3xl font-bold text-primary mb-3">{formatSalary(salary)}</div>
        <div className="flex flex-wrap gap-1 mb-4">
          {skills.slice(0, 3).map((skill, index) => (
            <Badge key={index} variant="secondary" className="bg-secondary/10">
              {skill}
            </Badge>
          ))}
          {skills.length > 3 && (
            <Badge variant="outline">+{skills.length - 3} more</Badge>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex-col items-stretch pt-0">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="details" className="border-none">
            <div className="pt-2">
              <Button
                variant="ghost"
                className="w-full justify-between hover:bg-accent/10"
                onClick={() => setExpanded(!expanded)}
              >
                <span>More Details</span>
                {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
            </div>
            <AccordionContent className="pt-4 pb-2 px-1">
              <div className="space-y-4">
                <div className="flex items-start gap-2">
                  <GraduationCap className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-medium">Education</h4>
                    <p className="text-sm text-muted-foreground">{education}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <Briefcase className="h-5 w-5 text-secondary mt-0.5" />
                  <div>
                    <h4 className="font-medium">Required Skills</h4>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {skills.map((skill, index) => (
                        <Badge key={index} variant="outline" className="bg-muted">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <TrendingUp className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <h4 className="font-medium">Growth Potential</h4>
                    <p className="text-sm text-muted-foreground">{growthPotential}</p>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardFooter>
    </Card>
  );
};
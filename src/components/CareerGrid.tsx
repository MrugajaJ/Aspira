
import { CareerCard } from "@/components/CareerCard";
import { type CareerSuggestion } from "@/services/apiService";

interface CareerGridProps {
  careers: CareerSuggestion[];
}

export const CareerGrid = ({ careers }: CareerGridProps) => {
  if (careers.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No career suggestions yet. Try searching above!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
      {careers.map((career) => (
        <CareerCard key={career.id} career={career} />
      ))}
    </div>
  );
};

import TripPlannerCard from "@/components/TripPlannerCard";
import { Button } from "@/components/ui/button";

export default function TripPage() {
  return (
    <div className="pb-20">
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-lg font-medium">Trip Planner</h1>
          <Button size="icon" variant="ghost" data-testid="button-trip-history">
            <span className="material-icons">history</span>
          </Button>
        </div>
      </div>

      <div className="px-4 py-6">
        <TripPlannerCard />
      </div>
    </div>
  );
}

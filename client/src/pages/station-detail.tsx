import { useRoute, useLocation } from "wouter";
import StationDetailCard from "@/components/StationDetailCard";
import { Button } from "@/components/ui/button";
import station1 from "@assets/generated_images/Modern_charging_station_photo_52ff8232.png";
import station2 from "@assets/generated_images/Highway_charging_station_photo_788e5b8c.png";
import station3 from "@assets/generated_images/Urban_charging_station_photo_05d3269d.png";

export default function StationDetailPage() {
  const [, params] = useRoute("/stations/:id");
  const [, setLocation] = useLocation();

  return (
    <div className="pb-20">
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setLocation("/stations")}
            data-testid="button-back"
          >
            <span className="material-icons">arrow_back</span>
          </Button>
          <h1 className="text-lg font-medium">Station Details</h1>
        </div>
      </div>

      <div className="px-4 py-6">
        <StationDetailCard
          images={[station1, station2, station3]}
          name="Highway Fast Charging Hub"
          address="NH-44, Sector 18, Electronic City, Bangalore - 560100"
          connectors={[
            { type: "CCS", price: "₹14.50", available: 3, total: 4 },
            { type: "Type 2", price: "₹12.00", available: 2, total: 3 },
            { type: "CHAdeMO", price: "₹15.00", available: 1, total: 2 },
          ]}
        />
      </div>
    </div>
  );
}

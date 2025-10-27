import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface ChargingStop {
  name: string;
  distance: string;
  chargeTime: string;
  amenities: string[];
}

export default function TripPlannerCard() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [planned, setPlanned] = useState(false);

  const mockStops: ChargingStop[] = [
    { name: "Highway Hub Station", distance: "145 km", chargeTime: "25 min", amenities: ["Food", "Restroom"] },
    { name: "City Center Charging", distance: "312 km", chargeTime: "30 min", amenities: ["Food", "Water", "Cafe"] },
  ];

  const handlePlan = () => {
    console.log(`Planning trip from ${from} to ${to}`);
    setPlanned(true);
  };

  return (
    <div className="space-y-6">
      <Card className="p-6 space-y-4">
        <h2 className="text-xl font-bold">Plan Your Trip</h2>
        
        <div className="space-y-3">
          <div className="relative">
            <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-primary">
              my_location
            </span>
            <Input
              placeholder="Starting location"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="pl-12"
              data-testid="input-from-location"
            />
          </div>
          
          <div className="flex justify-center">
            <button
              className="w-10 h-10 rounded-full bg-muted hover-elevate active-elevate-2 flex items-center justify-center"
              onClick={() => {
                const temp = from;
                setFrom(to);
                setTo(temp);
              }}
              data-testid="button-swap-locations"
            >
              <span className="material-icons text-xl">swap_vert</span>
            </button>
          </div>
          
          <div className="relative">
            <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-destructive">
              location_on
            </span>
            <Input
              placeholder="Destination"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="pl-12"
              data-testid="input-to-location"
            />
          </div>
        </div>
        
        <Button
          className="w-full"
          onClick={handlePlan}
          disabled={!from || !to}
          data-testid="button-plan-trip"
        >
          <span className="material-icons mr-2">route</span>
          Plan Route
        </Button>
      </Card>

      {planned && (
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Route Summary</h3>
            <Badge>2 Stops</Badge>
          </div>
          
          <div className="flex items-center justify-around py-4 border-y border-card-border">
            <div className="text-center">
              <div className="text-2xl font-bold font-mono">485</div>
              <div className="text-xs text-muted-foreground">Total km</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold font-mono">6.5</div>
              <div className="text-xs text-muted-foreground">Est. hours</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold font-mono">55</div>
              <div className="text-xs text-muted-foreground">Charge time</div>
            </div>
          </div>
          
          <div className="space-y-3">
            <h4 className="text-sm font-medium">Recommended Charging Stops</h4>
            {mockStops.map((stop, index) => (
              <Card key={index} className="p-4" data-testid={`stop-${index}`}>
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-2">
                      <Badge variant="outline">{index + 1}</Badge>
                      <div>
                        <div className="font-medium">{stop.name}</div>
                        <div className="text-xs text-muted-foreground">{stop.distance} from start</div>
                      </div>
                    </div>
                    <span className="text-sm font-medium">{stop.chargeTime}</span>
                  </div>
                  <div className="flex gap-2">
                    {stop.amenities.map((amenity) => (
                      <Badge key={amenity} variant="secondary" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          <Button variant="outline" className="w-full" data-testid="button-start-navigation">
            <span className="material-icons mr-2">navigation</span>
            Start Navigation
          </Button>
        </Card>
      )}
    </div>
  );
}

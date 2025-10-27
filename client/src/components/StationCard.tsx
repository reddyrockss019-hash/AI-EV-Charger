import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface Station {
  id: string;
  name: string;
  distance: string;
  available: boolean;
  connectorTypes: string[];
  image: string;
  amenities: string[];
  price: string;
  queueWaitTime?: number;
  queueLength?: number;
}

interface StationCardProps {
  station: Station;
  onClick?: () => void;
}

export default function StationCard({ station, onClick }: StationCardProps) {
  return (
    <Card
      className="overflow-hidden hover-elevate cursor-pointer"
      onClick={onClick}
      data-testid={`card-station-${station.id}`}
    >
      <div className="flex gap-4 p-4">
        <img
          src={station.image}
          alt={station.name}
          className="w-24 h-24 object-cover rounded-lg"
        />
        
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-medium text-base truncate">{station.name}</h3>
            <Badge variant={station.available ? "default" : "secondary"} className="shrink-0">
              {station.available ? "Available" : "Busy"}
            </Badge>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="material-icons text-base">location_on</span>
            <span>{station.distance}</span>
          </div>
          
          {station.queueLength !== undefined && station.queueLength > 0 && (
            <div className="flex items-center gap-2 text-sm">
              <span className="material-icons text-base text-chart-4">schedule</span>
              <span className="text-muted-foreground">
                {station.queueLength} in queue • ~{station.queueWaitTime} min wait
              </span>
            </div>
          )}
          
          <div className="flex flex-wrap gap-1">
            {station.connectorTypes.map((type) => (
              <Badge key={type} variant="outline" className="text-xs">
                {type}
              </Badge>
            ))}
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium font-mono">{station.price}/kWh</span>
            <Button size="sm" data-testid={`button-navigate-${station.id}`}>
              Navigate
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

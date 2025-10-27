import StationCard from "@/components/StationCard";
import type { Station } from "@/components/StationCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useLocation } from "wouter";
import station1 from "@assets/generated_images/Modern_charging_station_photo_52ff8232.png";
import station2 from "@assets/generated_images/Highway_charging_station_photo_788e5b8c.png";
import station3 from "@assets/generated_images/Urban_charging_station_photo_05d3269d.png";
import emptyState from "@assets/generated_images/Empty_state_map_illustration_2ef8a3d6.png";

const mockStations: Station[] = [
  {
    id: "1",
    name: "Downtown Charging Hub",
    distance: "2.3 km away",
    available: true,
    connectorTypes: ["CCS", "Type 2"],
    image: station1,
    amenities: ["restroom", "restaurant", "water"],
    price: "₹12.50",
    queueLength: 0,
    queueWaitTime: 0,
  },
  {
    id: "2",
    name: "Highway Fast Charger",
    distance: "5.8 km away",
    available: false,
    connectorTypes: ["CCS", "CHAdeMO"],
    image: station2,
    amenities: ["restroom", "food", "mechanic"],
    price: "₹14.00",
    queueLength: 3,
    queueWaitTime: 25,
  },
  {
    id: "3",
    name: "Urban Power Station",
    distance: "8.2 km away",
    available: true,
    connectorTypes: ["Type 2", "CHAdeMO"],
    image: station3,
    amenities: ["cafe", "water"],
    price: "₹11.50",
    queueLength: 1,
    queueWaitTime: 12,
  },
];

const filters = ["Available Now", "Fast Charge", "Type 2", "CCS", "CHAdeMO"];

export default function StationsPage() {
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState("");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleFilter = (filter: string) => {
    setActiveFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
    console.log("Filter toggled:", filter);
  };

  return (
    <div className="pb-20">
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="px-4 py-4 space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                search
              </span>
              <Input
                placeholder="Search charging stations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-12"
                data-testid="input-search-stations"
              />
            </div>
            <Button size="icon" variant="outline" data-testid="button-map-view">
              <span className="material-icons">map</span>
            </Button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
            {filters.map((filter) => (
              <Badge
                key={filter}
                variant={activeFilters.includes(filter) ? "default" : "outline"}
                className="cursor-pointer whitespace-nowrap hover-elevate"
                onClick={() => toggleFilter(filter)}
                data-testid={`filter-${filter.toLowerCase().replace(" ", "-")}`}
              >
                {filter}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">Nearby Stations</h2>
          <span className="text-sm text-muted-foreground">{mockStations.length} found</span>
        </div>

        {mockStations.length > 0 ? (
          mockStations.map((station) => (
            <StationCard
              key={station.id}
              station={station}
              onClick={() => setLocation(`/stations/${station.id}`)}
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <img src={emptyState} alt="No stations" className="w-48 h-48 opacity-50" />
            <div className="text-center">
              <h3 className="font-medium">No stations found</h3>
              <p className="text-sm text-muted-foreground">Try adjusting your filters</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

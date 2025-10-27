import { useRoute, useLocation } from "wouter";
import StationDetailCard from "@/components/StationDetailCard";
import ChargingQueueCard from "@/components/ChargingQueueCard";
import DemandPredictionChart from "@/components/DemandPredictionChart";
import ResourceAllocationCard from "@/components/ResourceAllocationCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import station1 from "@assets/generated_images/Modern_charging_station_photo_52ff8232.png";
import station2 from "@assets/generated_images/Highway_charging_station_photo_788e5b8c.png";
import station3 from "@assets/generated_images/Urban_charging_station_photo_05d3269d.png";

const mockQueueVehicles = [
  {
    id: "1",
    model: "Tesla Model 3",
    position: 1,
    status: "charging" as const,
    chargeLevel: 65,
    estimatedTimeRemaining: 15,
    connectorType: "CCS",
  },
  {
    id: "2",
    model: "Nissan Leaf",
    position: 2,
    status: "charging" as const,
    chargeLevel: 42,
    estimatedTimeRemaining: 25,
    connectorType: "Type 2",
  },
  {
    id: "3",
    model: "BMW i4",
    position: 3,
    status: "waiting" as const,
    chargeLevel: 20,
    estimatedTimeRemaining: 30,
    connectorType: "CCS",
  },
];

export default function StationDetailPage() {
  const [, params] = useRoute("/stations/:id");
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<"details" | "queue" | "insights">("details");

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
        
        <div className="flex gap-2 px-4 pb-3 overflow-x-auto">
          <Badge
            variant={activeTab === "details" ? "default" : "outline"}
            className="cursor-pointer hover-elevate whitespace-nowrap"
            onClick={() => setActiveTab("details")}
            data-testid="tab-details"
          >
            Details
          </Badge>
          <Badge
            variant={activeTab === "queue" ? "default" : "outline"}
            className="cursor-pointer hover-elevate whitespace-nowrap gap-1"
            onClick={() => setActiveTab("queue")}
            data-testid="tab-queue"
          >
            Live Queue
            <span className="w-2 h-2 rounded-full bg-chart-2 animate-pulse" />
          </Badge>
          <Badge
            variant={activeTab === "insights" ? "default" : "outline"}
            className="cursor-pointer hover-elevate whitespace-nowrap"
            onClick={() => setActiveTab("insights")}
            data-testid="tab-insights"
          >
            AI Insights
          </Badge>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {activeTab === "details" && (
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
        )}

        {activeTab === "queue" && (
          <ChargingQueueCard vehicles={mockQueueVehicles} />
        )}

        {activeTab === "insights" && (
          <div className="space-y-6">
            <DemandPredictionChart />
            <ResourceAllocationCard />
          </div>
        )}
      </div>
    </div>
  );
}

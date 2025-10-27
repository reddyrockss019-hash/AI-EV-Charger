import { Card } from "@/components/ui/card";
import { useState } from "react";
import twoWheelerImg from "@assets/generated_images/Electric_two-wheeler_icon_illustration_f2ce9eb3.png";
import fourWheelerImg from "@assets/generated_images/Electric_car_icon_illustration_1cd85a9b.png";

type VehicleType = "two-wheeler" | "four-wheeler" | null;

interface VehicleSelectionCardProps {
  onSelect?: (type: VehicleType) => void;
}

export default function VehicleSelectionCard({ onSelect }: VehicleSelectionCardProps) {
  const [selected, setSelected] = useState<VehicleType>(null);

  const handleSelect = (type: VehicleType) => {
    setSelected(type);
    onSelect?.(type);
    console.log(`Selected vehicle type: ${type}`);
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Connect Your EV</h2>
        <p className="text-muted-foreground">Select your vehicle type to get started</p>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <Card
          className={`p-6 cursor-pointer hover-elevate active-elevate-2 transition-all ${
            selected === "two-wheeler" ? "ring-2 ring-primary" : ""
          }`}
          onClick={() => handleSelect("two-wheeler")}
          data-testid="card-vehicle-two-wheeler"
        >
          <div className="flex flex-col items-center gap-4">
            <img src={twoWheelerImg} alt="Two Wheeler" className="w-24 h-24 object-contain" />
            <span className="font-medium text-center">Two Wheeler</span>
          </div>
        </Card>

        <Card
          className={`p-6 cursor-pointer hover-elevate active-elevate-2 transition-all ${
            selected === "four-wheeler" ? "ring-2 ring-primary" : ""
          }`}
          onClick={() => handleSelect("four-wheeler")}
          data-testid="card-vehicle-four-wheeler"
        >
          <div className="flex flex-col items-center gap-4">
            <img src={fourWheelerImg} alt="Four Wheeler" className="w-24 h-24 object-contain" />
            <span className="font-medium text-center">Four Wheeler</span>
          </div>
        </Card>
      </div>
    </div>
  );
}

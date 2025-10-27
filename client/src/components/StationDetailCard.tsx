import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface Amenity {
  icon: string;
  label: string;
  available: boolean;
}

const amenities: Amenity[] = [
  { icon: "wc", label: "Restroom", available: true },
  { icon: "restaurant", label: "Food", available: true },
  { icon: "water_drop", label: "Water", available: true },
  { icon: "build", label: "Mechanic", available: false },
  { icon: "store", label: "Spares", available: true },
  { icon: "local_cafe", label: "Cafe", available: true },
];

interface StationDetailCardProps {
  images: string[];
  name: string;
  address: string;
  connectors: Array<{ type: string; price: string; available: number; total: number }>;
}

export default function StationDetailCard({ images, name, address, connectors }: StationDetailCardProps) {
  const [currentImage, setCurrentImage] = useState(0);

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <div className="relative aspect-video">
          <img
            src={images[currentImage]}
            alt={name}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentImage ? "bg-white w-6" : "bg-white/60"
                }`}
                data-testid={`button-image-${index}`}
              />
            ))}
          </div>
        </div>
        
        <div className="p-6 space-y-4">
          <div>
            <h2 className="text-2xl font-bold mb-2">{name}</h2>
            <div className="flex items-start gap-2 text-muted-foreground">
              <span className="material-icons text-base mt-0.5">location_on</span>
              <span className="text-sm">{address}</span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-medium">Available Connectors</h3>
            <div className="grid grid-cols-2 gap-3">
              {connectors.map((connector, index) => (
                <Card key={index} className="p-4" data-testid={`connector-${connector.type}`}>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge>{connector.type}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {connector.available}/{connector.total}
                      </span>
                    </div>
                    <div className="text-lg font-bold font-mono">{connector.price}/kWh</div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-medium">Amenities</h3>
            <div className="grid grid-cols-4 gap-3">
              {amenities.map((amenity) => (
                <div
                  key={amenity.icon}
                  className={`flex flex-col items-center gap-2 ${
                    amenity.available ? "opacity-100" : "opacity-30"
                  }`}
                  data-testid={`amenity-${amenity.label.toLowerCase()}`}
                >
                  <span className="material-icons text-2xl text-primary">{amenity.icon}</span>
                  <span className="text-xs text-center">{amenity.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <div className="sticky bottom-20 flex gap-3">
        <Button className="flex-1" size="lg" data-testid="button-navigate">
          <span className="material-icons mr-2">directions</span>
          Navigate
        </Button>
        <Button variant="secondary" size="lg" className="flex-1" data-testid="button-reserve">
          Reserve Slot
        </Button>
      </div>
    </div>
  );
}

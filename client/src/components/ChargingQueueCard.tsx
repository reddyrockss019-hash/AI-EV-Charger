import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";

interface QueueVehicle {
  id: string;
  model: string;
  position: number;
  status: "charging" | "waiting";
  chargeLevel: number;
  estimatedTimeRemaining: number;
  connectorType: string;
}

interface ChargingQueueCardProps {
  vehicles: QueueVehicle[];
  yourPosition?: number;
}

export default function ChargingQueueCard({ vehicles, yourPosition }: ChargingQueueCardProps) {
  const chargingVehicles = vehicles.filter(v => v.status === "charging");
  const waitingVehicles = vehicles.filter(v => v.status === "waiting");
  
  const totalWaitTime = waitingVehicles.reduce((acc, v) => {
    const prevVehicles = vehicles.filter(pv => pv.position < v.position);
    return acc + prevVehicles.reduce((sum, pv) => sum + pv.estimatedTimeRemaining, 0);
  }, 0);

  const yourWaitTime = yourPosition 
    ? vehicles
        .filter(v => v.position < yourPosition)
        .reduce((sum, v) => sum + v.estimatedTimeRemaining, 0)
    : null;

  return (
    <Card className="p-6 space-y-4" data-testid="card-charging-queue">
      <div className="flex items-center justify-between">
        <h3 className="font-medium">Live Charging Queue</h3>
        <Badge variant="outline" className="gap-1">
          <span className="w-2 h-2 rounded-full bg-chart-2 animate-pulse" />
          Live
        </Badge>
      </div>

      {yourPosition && yourWaitTime !== null && (
        <Card className="p-4 bg-primary/5 border-primary/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-icons text-primary text-2xl">schedule</span>
              <div>
                <div className="text-sm text-muted-foreground">Your Estimated Wait</div>
                <div className="text-2xl font-bold font-mono">{Math.round(yourWaitTime)} min</div>
              </div>
            </div>
            <Badge variant="secondary">Position {yourPosition}</Badge>
          </div>
        </Card>
      )}

      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium text-muted-foreground">Currently Charging ({chargingVehicles.length})</h4>
          </div>
          
          {chargingVehicles.length > 0 ? (
            <div className="space-y-3">
              {chargingVehicles.map((vehicle) => (
                <Card key={vehicle.id} className="p-4" data-testid={`vehicle-charging-${vehicle.id}`}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10 bg-primary/10">
                          <AvatarFallback>
                            <span className="material-icons text-primary text-xl">electric_car</span>
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{vehicle.model}</div>
                          <div className="text-xs text-muted-foreground">{vehicle.connectorType}</div>
                        </div>
                      </div>
                      <Badge variant="default" className="gap-1">
                        <span className="material-icons text-xs">bolt</span>
                        Charging
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Charge Level</span>
                        <span className="font-mono font-medium">{vehicle.chargeLevel}%</span>
                      </div>
                      <Progress value={vehicle.chargeLevel} className="h-2" />
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="material-icons text-sm">schedule</span>
                        <span>~{vehicle.estimatedTimeRemaining} min remaining</span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 text-sm text-muted-foreground">
              No vehicles currently charging
            </div>
          )}
        </div>

        {waitingVehicles.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-medium text-muted-foreground">In Queue ({waitingVehicles.length})</h4>
            </div>
            
            <div className="space-y-2">
              {waitingVehicles.map((vehicle) => (
                <Card 
                  key={vehicle.id} 
                  className={`p-3 ${vehicle.position === yourPosition ? 'ring-2 ring-primary' : ''}`}
                  data-testid={`vehicle-waiting-${vehicle.id}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="w-8 h-8 flex items-center justify-center">
                        {vehicle.position}
                      </Badge>
                      <div>
                        <div className="font-medium text-sm">{vehicle.model}</div>
                        <div className="text-xs text-muted-foreground">{vehicle.connectorType}</div>
                      </div>
                    </div>
                    {vehicle.position === yourPosition && (
                      <Badge variant="secondary">You</Badge>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="pt-4 border-t border-card-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Avg. Wait Time</span>
          <span className="font-mono font-medium">
            {waitingVehicles.length > 0 
              ? Math.round(totalWaitTime / waitingVehicles.length) 
              : 0} min
          </span>
        </div>
      </div>
    </Card>
  );
}

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface ResourceData {
  name: string;
  current: number;
  capacity: number;
  efficiency: number;
  status: "optimal" | "moderate" | "critical";
}

const resources: ResourceData[] = [
  { name: "Fast Chargers (CCS)", current: 8, capacity: 10, efficiency: 92, status: "optimal" },
  { name: "Standard Chargers (Type 2)", current: 6, capacity: 8, efficiency: 88, status: "optimal" },
  { name: "CHAdeMO", current: 4, capacity: 4, efficiency: 75, status: "critical" },
];

export default function ResourceAllocationCard() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "optimal":
        return "text-chart-2";
      case "moderate":
        return "text-chart-4";
      case "critical":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "optimal":
        return <Badge variant="secondary" className="bg-chart-2/10 text-chart-2 border-chart-2/20">Optimal</Badge>;
      case "moderate":
        return <Badge variant="secondary" className="bg-chart-4/10 text-chart-4 border-chart-4/20">Moderate</Badge>;
      case "critical":
        return <Badge variant="secondary" className="bg-destructive/10 text-destructive border-destructive/20">High Demand</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const overallEfficiency = Math.round(
    resources.reduce((sum, r) => sum + r.efficiency, 0) / resources.length
  );

  return (
    <Card className="p-6 space-y-4" data-testid="card-resource-allocation">
      <div className="flex items-center justify-between">
        <h3 className="font-medium">Resource Allocation</h3>
        <Badge variant="outline" className="gap-1">
          <span className="material-icons text-xs">analytics</span>
          AI Optimized
        </Badge>
      </div>

      <Card className="p-4 bg-muted/30">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-muted-foreground">Overall Efficiency</div>
            <div className="text-3xl font-bold font-mono">{overallEfficiency}%</div>
          </div>
          <div className="w-20 h-20 rounded-full border-4 border-chart-2 flex items-center justify-center">
            <span className="material-icons text-3xl text-chart-2">check_circle</span>
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        {resources.map((resource) => {
          const utilization = Math.round((resource.current / resource.capacity) * 100);
          
          return (
            <Card key={resource.name} className="p-4 space-y-3" data-testid={`resource-${resource.name.toLowerCase().replace(/\s+/g, '-')}`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="font-medium">{resource.name}</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {resource.current} of {resource.capacity} in use
                  </div>
                </div>
                {getStatusBadge(resource.status)}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Utilization</span>
                  <span className="font-mono font-medium">{utilization}%</span>
                </div>
                <Progress value={utilization} className="h-2" />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-card-border">
                <span className="text-xs text-muted-foreground">Efficiency Score</span>
                <span className={`text-sm font-medium font-mono ${getStatusColor(resource.status)}`}>
                  {resource.efficiency}%
                </span>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="pt-4 border-t border-card-border">
        <button
          className="w-full flex items-center justify-center gap-2 text-sm text-primary hover:underline"
          onClick={() => console.log("Optimizing allocation...")}
          data-testid="button-optimize-allocation"
        >
          <span className="material-icons text-base">auto_fix_high</span>
          <span>Optimize Allocation</span>
        </button>
      </div>
    </Card>
  );
}

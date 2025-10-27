import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface VehicleHealth {
  vehicleType: string;
  make: string;
  model: string;
  year: number;
  batteryCapacity: number;
  currentBatteryHealth: number;
  totalMileage: number;
}

interface HealthAlert {
  id: string;
  type: "warning" | "info" | "critical";
  message: string;
  timestamp: string;
  actionRequired: string;
}

const mockVehicle: VehicleHealth = {
  vehicleType: "4-Wheeler",
  make: "Tata",
  model: "Nexon EV",
  year: 2023,
  batteryCapacity: 40.5,
  currentBatteryHealth: 94.5,
  totalMileage: 12450,
};

const degradationHistory = [
  { month: "Jan", health: 100 },
  { month: "Feb", health: 99.2 },
  { month: "Mar", health: 98.5 },
  { month: "Apr", health: 97.8 },
  { month: "May", health: 97.1 },
  { month: "Jun", health: 96.5 },
  { month: "Jul", health: 95.8 },
  { month: "Aug", health: 95.2 },
  { month: "Sep", health: 94.5 },
];

const rangeHistory = [
  { month: "Jan", rated: 312, actual: 298 },
  { month: "Feb", rated: 312, actual: 295 },
  { month: "Mar", rated: 312, actual: 292 },
  { month: "Apr", rated: 312, actual: 290 },
  { month: "May", rated: 312, actual: 287 },
  { month: "Jun", rated: 312, actual: 285 },
  { month: "Jul", rated: 312, actual: 283 },
  { month: "Aug", rated: 312, actual: 280 },
  { month: "Sep", rated: 312, actual: 278 },
];

const chargingEfficiency = [
  { session: 1, efficiency: 92.5 },
  { session: 2, efficiency: 91.8 },
  { session: 3, efficiency: 93.2 },
  { session: 4, efficiency: 90.5 },
  { session: 5, efficiency: 92.0 },
  { session: 6, efficiency: 91.3 },
  { session: 7, efficiency: 92.8 },
  { session: 8, efficiency: 91.5 },
];

const healthAlerts: HealthAlert[] = [
  {
    id: "1",
    type: "warning",
    message: "Battery degradation rate increased by 0.3% this month",
    timestamp: "2025-10-26T10:00:00",
    actionRequired: "Consider reducing fast charging frequency",
  },
  {
    id: "2",
    type: "info",
    message: "Thermal performance optimal in recent charging sessions",
    timestamp: "2025-10-25T14:30:00",
    actionRequired: "No action needed",
  },
  {
    id: "3",
    type: "warning",
    message: "Real-world range 10% below rated capacity",
    timestamp: "2025-10-24T08:15:00",
    actionRequired: "Schedule battery health check at service center",
  },
];

const alertColors = {
  critical: "bg-destructive",
  warning: "bg-chart-3",
  info: "bg-chart-1",
};

const alertIcons = {
  critical: "error",
  warning: "warning",
  info: "info",
};

export default function VehicleHealthPage() {
  const predictedLifespan = Math.round((mockVehicle.currentBatteryHealth / 80) * 8);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Vehicle Health Analytics</h1>
          <p className="text-muted-foreground">
            Comprehensive battery and performance monitoring
          </p>
        </div>

        <Card className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-semibold">
                {mockVehicle.make} {mockVehicle.model}
              </h2>
              <p className="text-muted-foreground">{mockVehicle.year} • {mockVehicle.vehicleType}</p>
            </div>
            <Badge variant="outline" className="text-sm px-3 py-1">
              {mockVehicle.totalMileage.toLocaleString()} km
            </Badge>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Battery Health</p>
              <div className="space-y-2">
                <p className="text-3xl font-bold">{mockVehicle.currentBatteryHealth}%</p>
                <Progress value={mockVehicle.currentBatteryHealth} data-testid="progress-battery-health" />
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Battery Capacity</p>
              <p className="text-3xl font-bold">{mockVehicle.batteryCapacity} kWh</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Predicted Lifespan</p>
              <p className="text-3xl font-bold">{predictedLifespan} years</p>
              <p className="text-xs text-muted-foreground">Until 80% health</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Current Range</p>
              <p className="text-3xl font-bold">278 km</p>
              <p className="text-xs text-muted-foreground">Real-world estimate</p>
            </div>
          </div>
        </Card>

        {healthAlerts.length > 0 && (
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Health Alerts & Recommendations</h2>
            <div className="space-y-3">
              {healthAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex gap-4 p-4 rounded-lg border hover-elevate"
                  data-testid={`alert-${alert.id}`}
                >
                  <div className={`p-2 rounded-lg ${alertColors[alert.type]} h-fit`}>
                    <span className="material-icons text-white">{alertIcons[alert.type]}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <p className="font-medium">{alert.message}</p>
                      <Badge variant="outline" className="text-xs uppercase">
                        {alert.type}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {new Date(alert.timestamp).toLocaleString()}
                    </p>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="material-icons text-sm">lightbulb</span>
                      <span className="font-medium">Action:</span>
                      <span className="text-muted-foreground">{alert.actionRequired}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        <Tabs defaultValue="degradation">
          <TabsList className="mb-4">
            <TabsTrigger value="degradation" data-testid="tab-degradation">
              Battery Degradation
            </TabsTrigger>
            <TabsTrigger value="range" data-testid="tab-range">
              Range Analysis
            </TabsTrigger>
            <TabsTrigger value="efficiency" data-testid="tab-efficiency">
              Charging Efficiency
            </TabsTrigger>
            <TabsTrigger value="thermal" data-testid="tab-thermal">
              Thermal Performance
            </TabsTrigger>
          </TabsList>

          <TabsContent value="degradation">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Battery Health Over Time</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={degradationHistory}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[90, 100]} />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="health"
                    stroke="hsl(var(--chart-1))"
                    strokeWidth={3}
                    name="Battery Health (%)"
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-4 p-4 bg-muted rounded-lg">
                <p className="text-sm">
                  <span className="font-semibold">Analysis:</span> Battery degradation is within normal
                  range for this vehicle age. Current rate suggests reaching 80% health in approximately{" "}
                  {predictedLifespan} years.
                </p>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="range">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Range Comparison: Rated vs Real-World</h2>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={rangeHistory}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="rated"
                    stackId="1"
                    stroke="hsl(var(--chart-2))"
                    fill="hsl(var(--chart-2))"
                    fillOpacity={0.6}
                    name="Rated Range (km)"
                  />
                  <Area
                    type="monotone"
                    dataKey="actual"
                    stackId="2"
                    stroke="hsl(var(--chart-1))"
                    fill="hsl(var(--chart-1))"
                    fillOpacity={0.8}
                    name="Actual Range (km)"
                  />
                </AreaChart>
              </ResponsiveContainer>
              <div className="mt-4 p-4 bg-muted rounded-lg">
                <p className="text-sm">
                  <span className="font-semibold">Analysis:</span> Real-world range is currently 89% of
                  rated capacity, which is normal considering battery age and driving conditions. Consider
                  eco-mode driving to maximize range.
                </p>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="efficiency">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Charging Efficiency Trend</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chargingEfficiency}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="session" label={{ value: "Session Number", position: "insideBottom", offset: -5 }} />
                  <YAxis domain={[85, 95]} />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="efficiency"
                    stroke="hsl(var(--chart-3))"
                    strokeWidth={3}
                    name="Efficiency (%)"
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-4 grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm font-semibold mb-2">Average Efficiency</p>
                  <p className="text-2xl font-bold">91.8%</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm">
                    <span className="font-semibold">Tip:</span> Charging efficiency above 90% is excellent.
                    Continue current charging habits.
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="thermal">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Thermal Performance Analysis</h2>
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="p-6 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-icons text-chart-1">thermostat</span>
                    <p className="text-sm text-muted-foreground">Avg Operating Temp</p>
                  </div>
                  <p className="text-3xl font-bold">32°C</p>
                  <Badge variant="outline" className="mt-2">Optimal</Badge>
                </div>
                <div className="p-6 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-icons text-chart-2">ac_unit</span>
                    <p className="text-sm text-muted-foreground">Cooling System</p>
                  </div>
                  <p className="text-3xl font-bold">98%</p>
                  <Badge variant="outline" className="mt-2">Efficient</Badge>
                </div>
                <div className="p-6 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-icons text-chart-3">whatshot</span>
                    <p className="text-sm text-muted-foreground">Heat Events</p>
                  </div>
                  <p className="text-3xl font-bold">0</p>
                  <Badge variant="outline" className="mt-2">None</Badge>
                </div>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm">
                  <span className="font-semibold">Status:</span> Thermal management system is performing
                  optimally. No overheating events detected. Battery temperature remains within safe
                  operating range during all charging and driving conditions.
                </p>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

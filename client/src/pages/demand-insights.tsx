import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface DemandForecast {
  locationId: string;
  locationName: string;
  latitude: number;
  longitude: number;
  predictedDemand: number;
  isChargingDesert: boolean;
  infrastructureScore: number;
  investmentPriority: "high" | "medium" | "low";
}

interface ChargingDesert {
  id: string;
  name: string;
  currentStations: number;
  predictedDemand: number;
  populationGrowth: string;
  evAdoptionRate: string;
  infrastructureGap: number;
  priority: "critical" | "high" | "medium";
}

const hourlyDemandData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i.toString().padStart(2, "0")}:00`,
  twoWheeler: Math.floor(Math.random() * 50) + 20,
  fourWheeler: Math.floor(Math.random() * 80) + 30,
}));

const mockForecasts: DemandForecast[] = [
  {
    locationId: "1",
    locationName: "Connaught Place, Delhi",
    latitude: 28.6315,
    longitude: 77.2167,
    predictedDemand: 450,
    isChargingDesert: false,
    infrastructureScore: 85,
    investmentPriority: "low",
  },
  {
    locationId: "2",
    locationName: "Sector 62, Noida",
    latitude: 28.6139,
    longitude: 77.3910,
    predictedDemand: 320,
    isChargingDesert: true,
    infrastructureScore: 45,
    investmentPriority: "high",
  },
  {
    locationId: "3",
    locationName: "Gurgaon Cyber Hub",
    latitude: 28.4595,
    longitude: 77.0266,
    predictedDemand: 520,
    isChargingDesert: false,
    infrastructureScore: 78,
    investmentPriority: "medium",
  },
];

const chargingDeserts: ChargingDesert[] = [
  {
    id: "1",
    name: "East Delhi Corridor",
    currentStations: 3,
    predictedDemand: 280,
    populationGrowth: "+15%",
    evAdoptionRate: "12%",
    infrastructureGap: 85,
    priority: "critical",
  },
  {
    id: "2",
    name: "Faridabad Industrial Area",
    currentStations: 5,
    predictedDemand: 210,
    populationGrowth: "+8%",
    evAdoptionRate: "9%",
    infrastructureGap: 65,
    priority: "high",
  },
  {
    id: "3",
    name: "Greater Noida Extension",
    currentStations: 4,
    predictedDemand: 190,
    populationGrowth: "+12%",
    evAdoptionRate: "11%",
    infrastructureGap: 55,
    priority: "high",
  },
];

const investmentRecommendations = [
  {
    id: "1",
    location: "Sector 62, Noida",
    reason: "High predicted demand (320 EVs/day) with only 2 existing stations",
    expectedROI: "18 months",
    estimatedCost: "₹45 lakhs",
    priority: "high",
  },
  {
    id: "2",
    location: "East Delhi Industrial Hub",
    reason: "Rapid EV adoption (15% YoY) in commercial fleet segment",
    expectedROI: "14 months",
    estimatedCost: "₹52 lakhs",
    priority: "critical",
  },
  {
    id: "3",
    location: "NH-24 Highway Exit",
    reason: "Major transit route with 40km charging gap",
    expectedROI: "22 months",
    estimatedCost: "₹38 lakhs",
    priority: "medium",
  },
];

const priorityColors: Record<string, string> = {
  critical: "bg-destructive",
  high: "bg-chart-3",
  medium: "bg-chart-4",
  low: "bg-chart-2",
};

export default function DemandInsightsPage() {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Demand Prediction & Infrastructure Planning</h1>
          <p className="text-muted-foreground">
            AI-powered forecasting for optimal charging infrastructure
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="material-icons">warning</span>
                <span className="text-sm">Charging Deserts</span>
              </div>
              <p className="text-4xl font-bold">{chargingDeserts.length}</p>
              <p className="text-xs text-muted-foreground">Areas requiring immediate attention</p>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="material-icons">trending_up</span>
                <span className="text-sm">High Priority Sites</span>
              </div>
              <p className="text-4xl font-bold">
                {investmentRecommendations.filter((r) => r.priority === "high" || r.priority === "critical").length}
              </p>
              <p className="text-xs text-muted-foreground">Investment opportunities identified</p>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="material-icons">insights</span>
                <span className="text-sm">Avg Infrastructure Score</span>
              </div>
              <p className="text-4xl font-bold">
                {Math.round(
                  mockForecasts.reduce((sum, f) => sum + f.infrastructureScore, 0) /
                    mockForecasts.length
                )}
              </p>
              <p className="text-xs text-muted-foreground">Out of 100</p>
            </div>
          </Card>
        </div>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">24-Hour Demand Forecast by Vehicle Type</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={hourlyDemandData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="twoWheeler"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                name="2-Wheeler"
              />
              <Line
                type="monotone"
                dataKey="fourWheeler"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                name="4-Wheeler"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Tabs defaultValue="deserts">
          <TabsList className="mb-4">
            <TabsTrigger value="deserts" data-testid="tab-deserts">
              Charging Deserts
            </TabsTrigger>
            <TabsTrigger value="forecasts" data-testid="tab-forecasts">
              Location Forecasts
            </TabsTrigger>
            <TabsTrigger value="investments" data-testid="tab-investments">
              Investment Recommendations
            </TabsTrigger>
          </TabsList>

          <TabsContent value="deserts">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Identified Charging Deserts</h2>
              <div className="space-y-4">
                {chargingDeserts.map((desert) => (
                  <div
                    key={desert.id}
                    className="p-4 rounded-lg border hover-elevate"
                    data-testid={`desert-${desert.id}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-lg">{desert.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          Currently {desert.currentStations} stations serving {desert.predictedDemand}{" "}
                          EVs/day
                        </p>
                      </div>
                      <Badge
                        className={`${priorityColors[desert.priority]} text-white uppercase`}
                      >
                        {desert.priority}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Population Growth</p>
                        <p className="font-semibold">{desert.populationGrowth}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">EV Adoption Rate</p>
                        <p className="font-semibold">{desert.evAdoptionRate}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Infrastructure Gap</p>
                        <p className="font-semibold">{desert.infrastructureGap}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Predicted Demand</p>
                        <p className="font-semibold">{desert.predictedDemand} EVs/day</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="forecasts">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Location-Based Demand Forecasts</h2>
              <div className="space-y-4">
                {mockForecasts.map((forecast) => (
                  <div
                    key={forecast.locationId}
                    className="p-4 rounded-lg border hover-elevate"
                    data-testid={`forecast-${forecast.locationId}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-lg">{forecast.locationName}</h3>
                        <p className="text-sm text-muted-foreground">
                          Lat: {forecast.latitude.toFixed(4)}, Long: {forecast.longitude.toFixed(4)}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {forecast.isChargingDesert && (
                          <Badge variant="destructive">Charging Desert</Badge>
                        )}
                        <Badge
                          className={`${priorityColors[forecast.investmentPriority]} text-white`}
                        >
                          {forecast.investmentPriority} priority
                        </Badge>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Predicted Daily Demand</p>
                        <p className="font-semibold">{forecast.predictedDemand} EVs</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Infrastructure Score</p>
                        <p className="font-semibold">{forecast.infrastructureScore}/100</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="investments">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Infrastructure Investment Recommendations</h2>
              <div className="space-y-4">
                {investmentRecommendations.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-4 rounded-lg border hover-elevate"
                    data-testid={`investment-${rec.id}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-lg">{rec.location}</h3>
                          <Badge
                            className={`${priorityColors[rec.priority]} text-white uppercase`}
                          >
                            {rec.priority}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{rec.reason}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Expected ROI</p>
                        <p className="font-semibold">{rec.expectedROI}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Estimated Investment</p>
                        <p className="font-semibold">{rec.estimatedCost}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

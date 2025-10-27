import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface StationPricing {
  stationId: string;
  stationName: string;
  baseRate: number;
  currentRate: number;
  gridLoadFactor: number;
  renewableEnergyPercent: number;
  demandMultiplier: number;
  isPeakHour: boolean;
  nextRateChange: string;
}

const mockStations: StationPricing[] = [
  {
    stationId: "1",
    stationName: "Downtown Charging Hub",
    baseRate: 12.50,
    currentRate: 15.75,
    gridLoadFactor: 0.85,
    renewableEnergyPercent: 45,
    demandMultiplier: 1.26,
    isPeakHour: true,
    nextRateChange: "2025-10-27T19:00:00",
  },
  {
    stationId: "2",
    stationName: "Highway Fast Charger",
    baseRate: 14.00,
    currentRate: 11.20,
    gridLoadFactor: 0.45,
    renewableEnergyPercent: 68,
    demandMultiplier: 0.80,
    isPeakHour: false,
    nextRateChange: "2025-10-27T20:00:00",
  },
  {
    stationId: "3",
    stationName: "Urban Power Station",
    baseRate: 11.50,
    currentRate: 13.80,
    gridLoadFactor: 0.75,
    renewableEnergyPercent: 52,
    demandMultiplier: 1.20,
    isPeakHour: true,
    nextRateChange: "2025-10-27T19:30:00",
  },
];

const hourlyPricing = Array.from({ length: 24 }, (_, i) => {
  const hour = i;
  const isPeak = (hour >= 8 && hour <= 10) || (hour >= 17 && hour <= 21);
  const baseRate = 12.50;
  const multiplier = isPeak ? 1.3 : hour >= 0 && hour <= 6 ? 0.7 : 1.0;
  return {
    hour: `${i.toString().padStart(2, "0")}:00`,
    rate: Number((baseRate * multiplier).toFixed(2)),
    renewable: Math.floor(Math.random() * 40) + (hour >= 10 && hour <= 16 ? 50 : 20),
    isPeak,
  };
});

const gridLoadData = [
  { time: "00:00", load: 35 },
  { time: "04:00", load: 28 },
  { time: "08:00", load: 72 },
  { time: "12:00", load: 65 },
  { time: "16:00", load: 58 },
  { time: "20:00", load: 85 },
];

const savingsOpportunities = [
  {
    id: "1",
    title: "Charge after 10 PM tonight",
    savings: "₹45",
    description: "Off-peak rates drop by 35% after 10 PM with high renewable energy",
    timeWindow: "10:00 PM - 6:00 AM",
  },
  {
    id: "2",
    title: "Use Highway Fast Charger now",
    savings: "₹28",
    description: "Currently 20% below base rate due to low demand and high solar generation",
    timeWindow: "Next 2 hours",
  },
  {
    id: "3",
    title: "Shift tomorrow's charge to afternoon",
    savings: "₹35",
    description: "Peak solar hours (12-3 PM) offer best renewable energy pricing",
    timeWindow: "12:00 PM - 3:00 PM",
  },
];

export default function DynamicPricingPage() {
  const avgRenewableEnergy = Math.round(
    mockStations.reduce((sum, s) => sum + s.renewableEnergyPercent, 0) / mockStations.length
  );

  const currentPeakStations = mockStations.filter((s) => s.isPeakHour).length;

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Dynamic Pricing Intelligence</h1>
          <p className="text-muted-foreground">
            Real-time rates optimized for grid load and renewable energy
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="material-icons">eco</span>
                <span className="text-sm">Avg Renewable Energy</span>
              </div>
              <p className="text-4xl font-bold">{avgRenewableEnergy}%</p>
              <Progress value={avgRenewableEnergy} data-testid="progress-renewable" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="material-icons">schedule</span>
                <span className="text-sm">Peak Hour Stations</span>
              </div>
              <p className="text-4xl font-bold">{currentPeakStations}/{mockStations.length}</p>
              <p className="text-xs text-muted-foreground">Currently in peak pricing</p>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="material-icons">savings</span>
                <span className="text-sm">Potential Savings</span>
              </div>
              <p className="text-4xl font-bold">₹108</p>
              <p className="text-xs text-muted-foreground">This week by timing charges</p>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="material-icons">bolt</span>
                <span className="text-sm">Grid Load</span>
              </div>
              <p className="text-4xl font-bold">72%</p>
              <Badge variant="outline" className="mt-2">High</Badge>
            </div>
          </Card>
        </div>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Current Station Pricing</h2>
          <div className="space-y-4">
            {mockStations.map((station) => {
              const priceChange = ((station.currentRate - station.baseRate) / station.baseRate) * 100;
              const isLower = priceChange < 0;

              return (
                <div
                  key={station.stationId}
                  className="p-4 rounded-lg border hover-elevate"
                  data-testid={`station-${station.stationId}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg">{station.stationName}</h3>
                        {station.isPeakHour ? (
                          <Badge className="bg-chart-3 text-white">Peak Hours</Badge>
                        ) : (
                          <Badge className="bg-chart-1 text-white">Off-Peak</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Next rate change at {new Date(station.nextRateChange).toLocaleTimeString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold font-mono">₹{station.currentRate.toFixed(2)}</p>
                      <p className={`text-sm font-medium ${isLower ? "text-green-600" : "text-chart-3"}`}>
                        {isLower ? "" : "+"}{priceChange.toFixed(1)}% from base
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Base Rate</p>
                      <p className="font-semibold font-mono">₹{station.baseRate.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Grid Load</p>
                      <p className="font-semibold">{(station.gridLoadFactor * 100).toFixed(0)}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Renewable Energy</p>
                      <div className="flex items-center gap-1">
                        <span className="material-icons text-sm text-green-600">eco</span>
                        <p className="font-semibold">{station.renewableEnergyPercent}%</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Demand Multiplier</p>
                      <p className="font-semibold">{station.demandMultiplier.toFixed(2)}x</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Tabs defaultValue="hourly">
          <TabsList className="mb-4">
            <TabsTrigger value="hourly" data-testid="tab-hourly">24-Hour Pricing</TabsTrigger>
            <TabsTrigger value="grid" data-testid="tab-grid">Grid Load</TabsTrigger>
            <TabsTrigger value="savings" data-testid="tab-savings">Savings Tips</TabsTrigger>
          </TabsList>

          <TabsContent value="hourly">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">24-Hour Pricing Forecast</h2>
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={hourlyPricing}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="rate"
                    stroke="hsl(var(--chart-1))"
                    fill="hsl(var(--chart-1))"
                    fillOpacity={0.6}
                    name="Rate (₹/kWh)"
                  />
                  <Area
                    yAxisId="right"
                    type="monotone"
                    dataKey="renewable"
                    stroke="hsl(var(--chart-2))"
                    fill="hsl(var(--chart-2))"
                    fillOpacity={0.4}
                    name="Renewable Energy (%)"
                  />
                </AreaChart>
              </ResponsiveContainer>
              <div className="mt-4 grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm">
                    <span className="font-semibold">Best Time to Charge:</span> Between 11 PM - 6 AM for
                    lowest rates and highest renewable energy mix.
                  </p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm">
                    <span className="font-semibold">Avoid:</span> Peak hours (8-10 AM, 5-9 PM) when rates
                    can be up to 35% higher.
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="grid">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Grid Load Throughout the Day</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={gridLoadData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="load" fill="hsl(var(--chart-3))" name="Grid Load (%)" />
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-4 p-4 bg-muted rounded-lg">
                <p className="text-sm">
                  <span className="font-semibold">Grid Load Impact:</span> Higher grid load results in
                  increased pricing. Charging during low-load periods helps balance the grid and reduces
                  your costs.
                </p>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="savings">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Personalized Savings Opportunities</h2>
              <div className="space-y-4">
                {savingsOpportunities.map((opportunity) => (
                  <div
                    key={opportunity.id}
                    className="p-4 rounded-lg border hover-elevate"
                    data-testid={`savings-${opportunity.id}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">{opportunity.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {opportunity.description}
                        </p>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="material-icons text-sm">schedule</span>
                          <span className="font-medium">{opportunity.timeWindow}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-600">{opportunity.savings}</p>
                        <p className="text-xs text-muted-foreground">Estimated savings</p>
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

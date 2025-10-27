import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

interface DrivingScore {
  category: string;
  score: number;
  maxScore: number;
}

interface TripAnalysis {
  id: string;
  date: string;
  distance: number;
  energyConsumed: number;
  accelerationScore: number;
  brakingScore: number;
  routeEfficiency: number;
  overallScore: number;
}

interface Recommendation {
  id: string;
  category: string;
  title: string;
  description: string;
  potentialSavings: string;
  priority: "high" | "medium" | "low";
}

const drivingScores: DrivingScore[] = [
  { category: "Acceleration", score: 78, maxScore: 100 },
  { category: "Braking", score: 85, maxScore: 100 },
  { category: "Route Selection", score: 72, maxScore: 100 },
  { category: "Speed Consistency", score: 88, maxScore: 100 },
  { category: "Energy Management", score: 80, maxScore: 100 },
];

const recentTrips: TripAnalysis[] = [
  {
    id: "1",
    date: "2025-10-27",
    distance: 45.2,
    energyConsumed: 7.8,
    accelerationScore: 78,
    brakingScore: 85,
    routeEfficiency: 72,
    overallScore: 78,
  },
  {
    id: "2",
    date: "2025-10-26",
    distance: 32.5,
    energyConsumed: 5.2,
    accelerationScore: 82,
    brakingScore: 88,
    routeEfficiency: 85,
    overallScore: 85,
  },
  {
    id: "3",
    date: "2025-10-25",
    distance: 58.7,
    energyConsumed: 9.5,
    accelerationScore: 75,
    brakingScore: 80,
    routeEfficiency: 68,
    overallScore: 74,
  },
];

const recommendations: Recommendation[] = [
  {
    id: "1",
    category: "Acceleration",
    title: "Gradual acceleration improves efficiency",
    description: "Avoid rapid acceleration. Increase speed gradually to reduce energy consumption by up to 15%.",
    potentialSavings: "12-15% range improvement",
    priority: "high",
  },
  {
    id: "2",
    category: "Route Selection",
    title: "Consider alternative routes with less traffic",
    description: "Stop-and-go traffic reduces efficiency. Using highways or less congested routes can improve range.",
    potentialSavings: "8-10% energy savings",
    priority: "medium",
  },
  {
    id: "3",
    category: "Braking",
    title: "Maximize regenerative braking",
    description: "Anticipate stops earlier to allow regenerative braking to capture more energy.",
    potentialSavings: "5-7% energy recovery",
    priority: "medium",
  },
  {
    id: "4",
    category: "Speed",
    title: "Maintain consistent speed",
    description: "Use cruise control on highways. Constant speed reduces energy consumption significantly.",
    potentialSavings: "10-12% efficiency gain",
    priority: "high",
  },
];

const efficiencyTrend = [
  { week: "Week 1", efficiency: 72 },
  { week: "Week 2", efficiency: 75 },
  { week: "Week 3", efficiency: 78 },
  { week: "Week 4", efficiency: 80 },
];

const priorityColors: Record<string, string> = {
  high: "bg-chart-3",
  medium: "bg-chart-4",
  low: "bg-chart-2",
};

const priorityIcons: Record<string, string> = {
  high: "priority_high",
  medium: "horizontal_rule",
  low: "expand_more",
};

export default function DrivingOptimizationPage() {
  const overallScore = Math.round(
    drivingScores.reduce((sum, s) => sum + s.score, 0) / drivingScores.length
  );

  const totalPotentialSavings = 15 + 10 + 7 + 12;

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold">Driving Behaviour Optimization</h1>
            <p className="text-muted-foreground">
              Personalized recommendations to maximize range and efficiency
            </p>
          </div>
          <Button data-testid="button-view-details">
            <span className="material-icons mr-2">assessment</span>
            View Detailed Report
          </Button>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Overall Driving Score</p>
              <p className="text-4xl font-bold">{overallScore}</p>
              <Progress value={overallScore} data-testid="progress-overall-score" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">This Month's Efficiency</p>
              <p className="text-4xl font-bold">16.2</p>
              <p className="text-xs text-muted-foreground">kWh/100km average</p>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Potential Savings</p>
              <p className="text-4xl font-bold">{totalPotentialSavings}%</p>
              <p className="text-xs text-muted-foreground">Range improvement possible</p>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Total Distance</p>
              <p className="text-4xl font-bold">1,245</p>
              <p className="text-xs text-muted-foreground">km this month</p>
            </div>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Driving Performance Breakdown</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={drivingScores}>
                <PolarGrid />
                <PolarAngleAxis dataKey="category" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar
                  name="Your Score"
                  dataKey="score"
                  stroke="hsl(var(--chart-1))"
                  fill="hsl(var(--chart-1))"
                  fillOpacity={0.6}
                />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Efficiency Improvement Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={efficiencyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis domain={[60, 100]} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="efficiency"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={3}
                  name="Efficiency Score"
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 p-4 bg-muted rounded-lg">
              <p className="text-sm">
                <span className="font-semibold">Great progress!</span> Your efficiency has improved by
                8 points over the last month.
              </p>
            </div>
          </Card>
        </div>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Personalized Recommendations</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {recommendations.map((rec) => (
              <div
                key={rec.id}
                className="p-4 rounded-lg border hover-elevate"
                data-testid={`recommendation-${rec.id}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`material-icons ${priorityColors[rec.priority]}`}>
                      {priorityIcons[rec.priority]}
                    </span>
                    <Badge variant="outline" className="uppercase text-xs">
                      {rec.category}
                    </Badge>
                  </div>
                  <Badge className={`${priorityColors[rec.priority]} text-white uppercase text-xs`}>
                    {rec.priority}
                  </Badge>
                </div>
                <h3 className="font-semibold mb-2">{rec.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{rec.description}</p>
                <div className="flex items-center gap-2 text-sm font-medium text-chart-1">
                  <span className="material-icons text-sm">savings</span>
                  <span>{rec.potentialSavings}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Trip Analysis</h2>
          <div className="space-y-3">
            {recentTrips.map((trip) => (
              <div
                key={trip.id}
                className="p-4 rounded-lg border hover-elevate"
                data-testid={`trip-${trip.id}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-semibold">{new Date(trip.date).toLocaleDateString()}</p>
                    <p className="text-sm text-muted-foreground">
                      {trip.distance} km • {trip.energyConsumed} kWh consumed
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">{trip.overallScore}</p>
                    <p className="text-xs text-muted-foreground">Overall Score</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Acceleration</p>
                    <Progress value={trip.accelerationScore} />
                    <p className="text-xs mt-1">{trip.accelerationScore}/100</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Braking</p>
                    <Progress value={trip.brakingScore} />
                    <p className="text-xs mt-1">{trip.brakingScore}/100</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Route Efficiency</p>
                    <Progress value={trip.routeEfficiency} />
                    <p className="text-xs mt-1">{trip.routeEfficiency}/100</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

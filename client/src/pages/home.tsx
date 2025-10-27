import BatteryGauge from "@/components/BatteryGauge";
import DashboardStatsGrid from "@/components/DashboardStatsGrid";
import AIInsightsCard from "@/components/AIInsightsCard";
import QuickActionsGrid from "@/components/QuickActionsGrid";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const advancedFeatures = [
  {
    title: "Universal Wallet",
    description: "One wallet for all networks, charging, food, repairs & more",
    icon: "account_balance_wallet",
    path: "/universal-wallet",
    color: "text-chart-1",
  },
  {
    title: "Demand Insights",
    description: "AI forecasting for optimal infrastructure planning",
    icon: "insights",
    path: "/demand-insights",
    color: "text-chart-2",
  },
  {
    title: "Dynamic Pricing",
    description: "Real-time rates based on grid load & renewable energy",
    icon: "show_chart",
    path: "/dynamic-pricing",
    color: "text-chart-3",
  },
  {
    title: "Vehicle Health",
    description: "Battery monitoring, degradation tracking & alerts",
    icon: "health_and_safety",
    path: "/vehicle-health",
    color: "text-chart-4",
  },
  {
    title: "Driving Optimization",
    description: "Personalized tips to maximize range & efficiency",
    icon: "speed",
    path: "/driving-optimization",
    color: "text-chart-5",
  },
  {
    title: "Maintenance Forecast",
    description: "Predictive analytics for charger infrastructure",
    icon: "engineering",
    path: "/maintenance-forecast",
    color: "text-chart-1",
  },
];

export default function HomePage() {
  return (
    <div className="pb-20 px-4 py-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Good Morning</h1>
          <p className="text-sm text-muted-foreground">Tesla Model 3 • Connected</p>
        </div>
        <Button size="icon" variant="ghost" data-testid="button-notifications">
          <span className="material-icons">notifications</span>
        </Button>
      </div>

      <Card className="p-6">
        <BatteryGauge percentage={78} range={245} />
      </Card>

      <DashboardStatsGrid />

      <AIInsightsCard />

      <div className="space-y-3">
        <h2 className="text-lg font-medium">Quick Actions</h2>
        <QuickActionsGrid />
      </div>

      <div className="space-y-3">
        <h2 className="text-lg font-medium">Advanced Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {advancedFeatures.map((feature) => (
            <Link key={feature.path} href={feature.path}>
              <Card className="p-4 hover-elevate active-elevate-2 cursor-pointer" data-testid={`feature-${feature.path.slice(1)}`}>
                <div className="flex items-start gap-3">
                  <span className={`material-icons text-3xl ${feature.color}`}>
                    {feature.icon}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

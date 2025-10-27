import BatteryGauge from "@/components/BatteryGauge";
import DashboardStatsGrid from "@/components/DashboardStatsGrid";
import AIInsightsCard from "@/components/AIInsightsCard";
import QuickActionsGrid from "@/components/QuickActionsGrid";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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
    </div>
  );
}

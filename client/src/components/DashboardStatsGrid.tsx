import { Card } from "@/components/ui/card";

interface StatItem {
  icon: string;
  label: string;
  value: string;
  unit: string;
}

const stats: StatItem[] = [
  { icon: "tire_repair", label: "Tire Pressure", value: "32", unit: "PSI" },
  { icon: "schedule", label: "Charge Time", value: "2.5", unit: "hrs" },
  { icon: "speed", label: "Efficiency", value: "92", unit: "%" },
  { icon: "battery_charging_full", label: "Battery Health", value: "95", unit: "%" },
];

export default function DashboardStatsGrid() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat, index) => (
        <Card key={index} className="p-4" data-testid={`stat-${stat.label.toLowerCase().replace(" ", "-")}`}>
          <div className="flex items-center gap-3">
            <span className="material-icons text-primary text-2xl">{stat.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="text-xs text-muted-foreground truncate">{stat.label}</div>
              <div className="text-lg font-bold font-mono">
                {stat.value}
                <span className="text-sm text-muted-foreground ml-1">{stat.unit}</span>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

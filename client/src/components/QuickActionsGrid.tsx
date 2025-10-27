import { Card } from "@/components/ui/card";
import { Link } from "wouter";

interface QuickAction {
  icon: string;
  label: string;
  path: string;
}

const actions: QuickAction[] = [
  { icon: "search", label: "Find Charger", path: "/stations" },
  { icon: "route", label: "Plan Trip", path: "/trip" },
  { icon: "add_circle", label: "Add Funds", path: "/wallet" },
  { icon: "settings", label: "Settings", path: "/profile" },
];

export default function QuickActionsGrid() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {actions.map((action) => (
        <Link key={action.path} href={action.path}>
          <a data-testid={`action-${action.label.toLowerCase().replace(" ", "-")}`}>
            <Card className="p-6 hover-elevate active-elevate-2 cursor-pointer">
              <div className="flex flex-col items-center gap-3">
                <span className="material-icons text-primary text-4xl">{action.icon}</span>
                <span className="text-sm font-medium text-center">{action.label}</span>
              </div>
            </Card>
          </a>
        </Link>
      ))}
    </div>
  );
}

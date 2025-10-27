import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface HourData {
  hour: string;
  demand: number;
  prediction: "low" | "medium" | "high";
}

const mockHourlyData: HourData[] = [
  { hour: "6 AM", demand: 20, prediction: "low" },
  { hour: "9 AM", demand: 65, prediction: "medium" },
  { hour: "12 PM", demand: 85, prediction: "high" },
  { hour: "3 PM", demand: 70, prediction: "high" },
  { hour: "6 PM", demand: 95, prediction: "high" },
  { hour: "9 PM", demand: 45, prediction: "medium" },
  { hour: "12 AM", demand: 15, prediction: "low" },
];

const currentHour = 14; // 2 PM for demo

export default function DemandPredictionChart() {
  const [view, setView] = useState<"today" | "week">("today");

  const getPredictionColor = (prediction: string) => {
    switch (prediction) {
      case "low":
        return "bg-chart-2";
      case "medium":
        return "bg-chart-4";
      case "high":
        return "bg-destructive";
      default:
        return "bg-muted";
    }
  };

  const getRecommendation = () => {
    const currentData = mockHourlyData[3]; // Current time slot
    if (currentData.prediction === "high") {
      return {
        icon: "warning",
        message: "High demand period. Consider charging after 9 PM for shorter wait times.",
        color: "text-chart-4",
      };
    }
    return {
      icon: "check_circle",
      message: "Good time to charge! Lower demand expected.",
      color: "text-chart-2",
    };
  };

  const recommendation = getRecommendation();

  return (
    <Card className="p-6 space-y-4" data-testid="card-demand-prediction">
      <div className="flex items-center justify-between">
        <h3 className="font-medium">Demand Prediction</h3>
        <div className="flex gap-2">
          <Badge
            variant={view === "today" ? "default" : "outline"}
            className="cursor-pointer hover-elevate"
            onClick={() => setView("today")}
            data-testid="button-view-today"
          >
            Today
          </Badge>
          <Badge
            variant={view === "week" ? "default" : "outline"}
            className="cursor-pointer hover-elevate"
            onClick={() => setView("week")}
            data-testid="button-view-week"
          >
            Week
          </Badge>
        </div>
      </div>

      <Card className="p-4 bg-muted/30">
        <div className="flex items-start gap-3">
          <span className={`material-icons ${recommendation.color}`}>
            {recommendation.icon}
          </span>
          <p className="text-sm flex-1">{recommendation.message}</p>
        </div>
      </Card>

      <div className="space-y-3">
        {mockHourlyData.map((data, index) => (
          <div key={data.hour} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className={`font-medium ${index === 3 ? 'text-primary' : 'text-foreground'}`}>
                {data.hour}
                {index === 3 && (
                  <Badge variant="outline" className="ml-2 text-xs">Now</Badge>
                )}
              </span>
              <span className="text-muted-foreground">{data.demand}% capacity</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full ${getPredictionColor(data.prediction)} transition-all`}
                style={{ width: `${data.demand}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-card-border">
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-chart-2" />
            <span className="text-muted-foreground">Low</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-chart-4" />
            <span className="text-muted-foreground">Medium</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-destructive" />
            <span className="text-muted-foreground">High</span>
          </div>
        </div>
        <button
          className="text-xs text-primary hover:underline"
          onClick={() => console.log("View detailed analytics")}
          data-testid="button-view-analytics"
        >
          View Analytics
        </button>
      </div>
    </Card>
  );
}

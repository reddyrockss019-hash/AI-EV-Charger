import { Card } from "@/components/ui/card";
import { useState } from "react";

const insights = [
  { icon: "trending_down", text: "Your aggressive acceleration reduces range by 12%" },
  { icon: "ac_unit", text: "AC usage at current level will reduce range by 8%" },
  { icon: "lightbulb", text: "Optimal charging time: 10 PM - 6 AM for lowest rates" },
];

export default function AIInsightsCard() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card className="overflow-hidden" data-testid="card-ai-insights">
      <button
        className="w-full px-6 py-4 flex items-center justify-between hover-elevate"
        onClick={() => setExpanded(!expanded)}
        data-testid="button-toggle-insights"
      >
        <div className="flex items-center gap-3">
          <span className="material-icons text-primary">psychology</span>
          <span className="font-medium">AI Recommendations</span>
        </div>
        <span className="material-icons text-muted-foreground">
          {expanded ? "expand_less" : "expand_more"}
        </span>
      </button>
      
      {expanded && (
        <div className="px-6 pb-4 space-y-3 border-t border-card-border pt-4">
          {insights.map((insight, index) => (
            <div key={index} className="flex items-start gap-3" data-testid={`insight-item-${index}`}>
              <span className="material-icons text-chart-4 text-xl">{insight.icon}</span>
              <p className="text-sm text-muted-foreground flex-1">{insight.text}</p>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

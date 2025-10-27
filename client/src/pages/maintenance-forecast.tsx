import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ChargerHealthData {
  id: string;
  stationId: string;
  stationName: string;
  chargerId: string;
  connectorType: string;
  healthScore: number;
  predictedFailureDate: string | null;
  maintenanceStatus: "operational" | "degraded" | "critical" | "maintenance";
  lastMaintenanceDate: string;
  issuesDetected: string[];
  utilizationRate: number;
}

interface MaintenanceAlert {
  id: string;
  severity: "critical" | "high" | "medium" | "low";
  stationName: string;
  chargerId: string;
  issue: string;
  predictedFailure: string;
  recommendedAction: string;
  estimatedDowntime: string;
}

const mockChargerHealth: ChargerHealthData[] = [
  {
    id: "1",
    stationId: "ST001",
    stationName: "Downtown Charging Hub",
    chargerId: "CH-001",
    connectorType: "CCS",
    healthScore: 95,
    predictedFailureDate: null,
    maintenanceStatus: "operational",
    lastMaintenanceDate: "2025-09-15",
    issuesDetected: [],
    utilizationRate: 78,
  },
  {
    id: "2",
    stationId: "ST001",
    stationName: "Downtown Charging Hub",
    chargerId: "CH-002",
    connectorType: "Type 2",
    healthScore: 68,
    predictedFailureDate: "2025-11-12",
    maintenanceStatus: "degraded",
    lastMaintenanceDate: "2025-08-20",
    issuesDetected: ["Voltage fluctuation", "Connector wear"],
    utilizationRate: 85,
  },
  {
    id: "3",
    stationId: "ST002",
    stationName: "Highway Fast Charger",
    chargerId: "CH-003",
    connectorType: "CCS",
    healthScore: 42,
    predictedFailureDate: "2025-11-02",
    maintenanceStatus: "critical",
    lastMaintenanceDate: "2025-07-10",
    issuesDetected: ["Power delivery inconsistency", "Cooling system degradation", "High error rate"],
    utilizationRate: 92,
  },
  {
    id: "4",
    stationId: "ST002",
    stationName: "Highway Fast Charger",
    chargerId: "CH-004",
    connectorType: "CHAdeMO",
    healthScore: 88,
    predictedFailureDate: null,
    maintenanceStatus: "operational",
    lastMaintenanceDate: "2025-10-01",
    issuesDetected: [],
    utilizationRate: 65,
  },
  {
    id: "5",
    stationId: "ST003",
    stationName: "Urban Power Station",
    chargerId: "CH-005",
    connectorType: "Type 2",
    healthScore: 0,
    predictedFailureDate: null,
    maintenanceStatus: "maintenance",
    lastMaintenanceDate: "2025-10-25",
    issuesDetected: ["Scheduled maintenance"],
    utilizationRate: 0,
  },
];

const maintenanceAlerts: MaintenanceAlert[] = [
  {
    id: "1",
    severity: "critical",
    stationName: "Highway Fast Charger",
    chargerId: "CH-003",
    issue: "Imminent cooling system failure detected",
    predictedFailure: "Within 5 days",
    recommendedAction: "Immediate replacement of cooling unit required",
    estimatedDowntime: "6-8 hours",
  },
  {
    id: "2",
    severity: "high",
    stationName: "Downtown Charging Hub",
    chargerId: "CH-002",
    issue: "Connector showing signs of excessive wear",
    predictedFailure: "Within 2 weeks",
    recommendedAction: "Schedule connector replacement during off-peak hours",
    estimatedDowntime: "2-3 hours",
  },
  {
    id: "3",
    severity: "medium",
    stationName: "Urban Power Station",
    chargerId: "CH-006",
    issue: "Power fluctuation pattern emerging",
    predictedFailure: "Within 1 month",
    recommendedAction: "Inspect electrical connections and power regulation system",
    estimatedDowntime: "1-2 hours",
  },
];

const statusColors: Record<string, string> = {
  operational: "bg-chart-1",
  degraded: "bg-chart-3",
  critical: "bg-destructive",
  maintenance: "bg-chart-4",
};

const severityColors: Record<string, string> = {
  critical: "bg-destructive",
  high: "bg-chart-3",
  medium: "bg-chart-4",
  low: "bg-chart-2",
};

export default function MaintenanceForecastPage() {
  const totalChargers = mockChargerHealth.length;
  const operationalChargers = mockChargerHealth.filter((c) => c.maintenanceStatus === "operational").length;
  const criticalChargers = mockChargerHealth.filter((c) => c.maintenanceStatus === "critical").length;
  const avgHealthScore = Math.round(
    mockChargerHealth.reduce((sum, c) => sum + c.healthScore, 0) / totalChargers
  );

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold">Maintenance Forecasting</h1>
            <p className="text-muted-foreground">
              Predictive analytics for proactive infrastructure management
            </p>
          </div>
          <Button data-testid="button-schedule-maintenance">
            <span className="material-icons mr-2">event</span>
            Schedule Maintenance
          </Button>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="material-icons">ev_station</span>
                <span className="text-sm">Total Chargers</span>
              </div>
              <p className="text-4xl font-bold">{totalChargers}</p>
              <p className="text-xs text-muted-foreground">Across all stations</p>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="material-icons">check_circle</span>
                <span className="text-sm">Operational</span>
              </div>
              <p className="text-4xl font-bold">{operationalChargers}</p>
              <p className="text-xs text-muted-foreground">
                {Math.round((operationalChargers / totalChargers) * 100)}% uptime
              </p>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="material-icons text-destructive">warning</span>
                <span className="text-sm">Critical Alerts</span>
              </div>
              <p className="text-4xl font-bold">{criticalChargers}</p>
              <p className="text-xs text-muted-foreground">Require immediate attention</p>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="material-icons">health_and_safety</span>
                <span className="text-sm">Avg Health Score</span>
              </div>
              <p className="text-4xl font-bold">{avgHealthScore}</p>
              <Progress value={avgHealthScore} data-testid="progress-avg-health" />
            </div>
          </Card>
        </div>

        {maintenanceAlerts.length > 0 && (
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Predictive Maintenance Alerts</h2>
            <div className="space-y-3">
              {maintenanceAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="p-4 rounded-lg border hover-elevate"
                  data-testid={`alert-${alert.id}`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-lg ${severityColors[alert.severity]} h-fit`}>
                      <span className="material-icons text-white">warning</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg">{alert.stationName}</h3>
                            <Badge variant="outline">{alert.chargerId}</Badge>
                          </div>
                          <p className="font-medium mb-1">{alert.issue}</p>
                        </div>
                        <Badge className={`${severityColors[alert.severity]} text-white uppercase`}>
                          {alert.severity}
                        </Badge>
                      </div>
                      <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground mb-1">Predicted Failure</p>
                          <p className="font-medium">{alert.predictedFailure}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground mb-1">Recommended Action</p>
                          <p className="font-medium">{alert.recommendedAction}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground mb-1">Est. Downtime</p>
                          <p className="font-medium">{alert.estimatedDowntime}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        <Tabs defaultValue="all">
          <TabsList className="mb-4">
            <TabsTrigger value="all" data-testid="tab-all">All Chargers</TabsTrigger>
            <TabsTrigger value="critical" data-testid="tab-critical">Critical</TabsTrigger>
            <TabsTrigger value="degraded" data-testid="tab-degraded">Degraded</TabsTrigger>
            <TabsTrigger value="operational" data-testid="tab-operational">Operational</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">All Chargers Health Status</h2>
              <div className="space-y-3">
                {mockChargerHealth.map((charger) => (
                  <div
                    key={charger.id}
                    className="p-4 rounded-lg border hover-elevate"
                    data-testid={`charger-${charger.id}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{charger.stationName}</h3>
                          <Badge variant="outline">{charger.chargerId}</Badge>
                          <Badge variant="outline">{charger.connectorType}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Last maintenance: {new Date(charger.lastMaintenanceDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge className={`${statusColors[charger.maintenanceStatus]} text-white uppercase`}>
                          {charger.maintenanceStatus}
                        </Badge>
                        <div className="text-right">
                          <p className="text-2xl font-bold">{charger.healthScore}</p>
                          <p className="text-xs text-muted-foreground">Health Score</p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <Progress value={charger.healthScore} />
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground mb-1">Utilization Rate</p>
                        <p className="font-semibold">{charger.utilizationRate}%</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Predicted Failure</p>
                        <p className="font-semibold">
                          {charger.predictedFailureDate
                            ? new Date(charger.predictedFailureDate).toLocaleDateString()
                            : "None detected"}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Issues Detected</p>
                        <p className="font-semibold">{charger.issuesDetected.length}</p>
                      </div>
                    </div>

                    {charger.issuesDetected.length > 0 && (
                      <div className="mt-3 p-3 bg-muted rounded-lg">
                        <p className="text-xs font-semibold mb-1">Detected Issues:</p>
                        <ul className="text-xs space-y-1">
                          {charger.issuesDetected.map((issue, idx) => (
                            <li key={idx} className="flex items-center gap-1">
                              <span className="material-icons text-xs">chevron_right</span>
                              {issue}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {["critical", "degraded", "operational"].map((status) => (
            <TabsContent key={status} value={status}>
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4 capitalize">{status} Chargers</h2>
                <div className="space-y-3">
                  {mockChargerHealth
                    .filter((c) => c.maintenanceStatus === status)
                    .map((charger) => (
                      <div
                        key={charger.id}
                        className="p-4 rounded-lg border hover-elevate"
                        data-testid={`charger-${charger.id}`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold">{charger.stationName}</h3>
                              <Badge variant="outline">{charger.chargerId}</Badge>
                              <Badge variant="outline">{charger.connectorType}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              Last maintenance:{" "}
                              {new Date(charger.lastMaintenanceDate).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <Badge
                              className={`${statusColors[charger.maintenanceStatus]} text-white uppercase`}
                            >
                              {charger.maintenanceStatus}
                            </Badge>
                            <div className="text-right">
                              <p className="text-2xl font-bold">{charger.healthScore}</p>
                              <p className="text-xs text-muted-foreground">Health Score</p>
                            </div>
                          </div>
                        </div>

                        <div className="mb-3">
                          <Progress value={charger.healthScore} />
                        </div>

                        <div className="grid md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground mb-1">Utilization Rate</p>
                            <p className="font-semibold">{charger.utilizationRate}%</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground mb-1">Predicted Failure</p>
                            <p className="font-semibold">
                              {charger.predictedFailureDate
                                ? new Date(charger.predictedFailureDate).toLocaleDateString()
                                : "None detected"}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground mb-1">Issues Detected</p>
                            <p className="font-semibold">{charger.issuesDetected.length}</p>
                          </div>
                        </div>

                        {charger.issuesDetected.length > 0 && (
                          <div className="mt-3 p-3 bg-muted rounded-lg">
                            <p className="text-xs font-semibold mb-1">Detected Issues:</p>
                            <ul className="text-xs space-y-1">
                              {charger.issuesDetected.map((issue, idx) => (
                                <li key={idx} className="flex items-center gap-1">
                                  <span className="material-icons text-xs">chevron_right</span>
                                  {issue}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    ))}
                  {mockChargerHealth.filter((c) => c.maintenanceStatus === status).length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      No {status} chargers found
                    </div>
                  )}
                </div>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}

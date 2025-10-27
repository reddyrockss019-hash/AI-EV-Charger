import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

interface WalletData {
  balance: number;
  rewardPoints: number;
  tier: string;
  nextTierPoints: number;
}

interface UniversalTransaction {
  id: string;
  amount: number;
  type: "debit" | "credit";
  category: "charging" | "food" | "repairs" | "parts" | "services";
  networkProvider?: string;
  merchantName?: string;
  description: string;
  rewardPointsEarned: number;
  timestamp: string;
}

const mockWalletData: WalletData = {
  balance: 2450.00,
  rewardPoints: 1250,
  tier: "silver",
  nextTierPoints: 2500,
};

const mockTransactions: UniversalTransaction[] = [
  {
    id: "1",
    amount: 450.00,
    type: "debit",
    category: "charging",
    networkProvider: "ChargePoint",
    description: "Fast charging at Downtown Hub",
    rewardPointsEarned: 45,
    timestamp: "2025-10-27T14:30:00",
  },
  {
    id: "2",
    amount: 280.00,
    type: "debit",
    category: "food",
    merchantName: "Highway Diner",
    description: "Meal during charging stop",
    rewardPointsEarned: 14,
    timestamp: "2025-10-27T12:15:00",
  },
  {
    id: "3",
    amount: 1200.00,
    type: "debit",
    category: "repairs",
    merchantName: "EV Service Center",
    description: "Battery coolant system service",
    rewardPointsEarned: 120,
    timestamp: "2025-10-26T10:00:00",
  },
  {
    id: "4",
    amount: 350.00,
    type: "debit",
    category: "parts",
    merchantName: "AutoParts Direct",
    description: "Replacement charging cable",
    rewardPointsEarned: 35,
    timestamp: "2025-10-25T16:45:00",
  },
  {
    id: "5",
    amount: 1500.00,
    type: "credit",
    category: "charging",
    description: "Wallet top-up",
    rewardPointsEarned: 0,
    timestamp: "2025-10-25T09:00:00",
  },
];

const categoryIcons: Record<string, string> = {
  charging: "ev_station",
  food: "restaurant",
  repairs: "build",
  parts: "inventory_2",
  services: "handyman",
};

const categoryColors: Record<string, string> = {
  charging: "bg-chart-1",
  food: "bg-chart-2",
  repairs: "bg-chart-3",
  parts: "bg-chart-4",
  services: "bg-chart-5",
};

const networkPartners = [
  "ChargePoint",
  "EVgo",
  "Electrify America",
  "Tesla Supercharger",
  "Shell Recharge",
  "BP Pulse",
];

export default function UniversalWalletPage() {
  const tierProgress = (mockWalletData.rewardPoints / mockWalletData.nextTierPoints) * 100;

  const getCategoryTotal = (category: string) => {
    return mockTransactions
      .filter((t) => t.category === category && t.type === "debit")
      .reduce((sum, t) => sum + t.amount, 0);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Universal EV Wallet</h1>
            <p className="text-muted-foreground">One wallet for all your EV ecosystem needs</p>
          </div>
          <Button data-testid="button-add-funds">
            <span className="material-icons mr-2">add</span>
            Add Funds
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Available Balance</p>
              <p className="text-4xl font-bold font-mono">₹{mockWalletData.balance.toFixed(2)}</p>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Reward Points</p>
                <Badge variant="secondary" className="uppercase text-xs">
                  {mockWalletData.tier}
                </Badge>
              </div>
              <p className="text-4xl font-bold font-mono">{mockWalletData.rewardPoints}</p>
              <div className="space-y-1">
                <Progress value={tierProgress} data-testid="progress-tier" />
                <p className="text-xs text-muted-foreground">
                  {mockWalletData.nextTierPoints - mockWalletData.rewardPoints} points to Gold tier
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Connected Networks</p>
              <p className="text-4xl font-bold">{networkPartners.length}</p>
              <p className="text-xs text-muted-foreground">Partner charging networks</p>
            </div>
          </Card>
        </div>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Network Partners</h2>
          <div className="flex flex-wrap gap-2">
            {networkPartners.map((partner) => (
              <Badge key={partner} variant="outline" className="px-3 py-2">
                <span className="material-icons text-sm mr-2">check_circle</span>
                {partner}
              </Badge>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Spending by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {["charging", "food", "repairs", "parts", "services"].map((category) => {
              const total = getCategoryTotal(category);
              return (
                <div key={category} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`material-icons text-2xl ${categoryColors[category]}`}>
                      {categoryIcons[category]}
                    </span>
                    <span className="text-sm capitalize">{category}</span>
                  </div>
                  <p className="text-xl font-bold font-mono">₹{total.toFixed(2)}</p>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-6">
          <Tabs defaultValue="all">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Transaction History</h2>
              <TabsList>
                <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
                <TabsTrigger value="charging" data-testid="tab-charging">Charging</TabsTrigger>
                <TabsTrigger value="food" data-testid="tab-food">Food</TabsTrigger>
                <TabsTrigger value="repairs" data-testid="tab-repairs">Repairs</TabsTrigger>
                <TabsTrigger value="parts" data-testid="tab-parts">Parts</TabsTrigger>
                <TabsTrigger value="services" data-testid="tab-services">Services</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="all" className="space-y-3">
              {mockTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 rounded-lg border hover-elevate"
                  data-testid={`transaction-${transaction.id}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${categoryColors[transaction.category]}`}>
                      <span className="material-icons text-white">
                        {categoryIcons[transaction.category]}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium">{transaction.description}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        {transaction.networkProvider && (
                          <span>{transaction.networkProvider}</span>
                        )}
                        {transaction.merchantName && (
                          <span>{transaction.merchantName}</span>
                        )}
                        <span>•</span>
                        <span className="capitalize">{transaction.category}</span>
                        {transaction.rewardPointsEarned > 0 && (
                          <>
                            <span>•</span>
                            <span className="text-chart-1">
                              +{transaction.rewardPointsEarned} pts
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-bold font-mono ${
                        transaction.type === "credit" ? "text-green-600" : ""
                      }`}
                    >
                      {transaction.type === "credit" ? "+" : "-"}₹{transaction.amount.toFixed(2)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(transaction.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </TabsContent>

            {["charging", "food", "repairs", "parts", "services"].map((category) => (
              <TabsContent key={category} value={category} className="space-y-3">
                {mockTransactions
                  .filter((t) => t.category === category)
                  .map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-4 rounded-lg border hover-elevate"
                      data-testid={`transaction-${transaction.id}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg ${categoryColors[transaction.category]}`}>
                          <span className="material-icons text-white">
                            {categoryIcons[transaction.category]}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            {transaction.networkProvider && (
                              <span>{transaction.networkProvider}</span>
                            )}
                            {transaction.merchantName && (
                              <span>{transaction.merchantName}</span>
                            )}
                            {transaction.rewardPointsEarned > 0 && (
                              <>
                                <span>•</span>
                                <span className="text-chart-1">
                                  +{transaction.rewardPointsEarned} pts
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p
                          className={`font-bold font-mono ${
                            transaction.type === "credit" ? "text-green-600" : ""
                          }`}
                        >
                          {transaction.type === "credit" ? "+" : "-"}₹
                          {transaction.amount.toFixed(2)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(transaction.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
              </TabsContent>
            ))}
          </Tabs>
        </Card>
      </div>
    </div>
  );
}

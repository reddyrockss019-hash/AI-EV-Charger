import WalletBalanceCard from "@/components/WalletBalanceCard";
import TransactionItem from "@/components/TransactionItem";
import type { Transaction } from "@/components/TransactionItem";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

const mockTransactions: Transaction[] = [
  {
    id: "1",
    type: "charge",
    title: "Fast Charging Session",
    location: "Downtown Charging Hub",
    amount: 285.50,
    timestamp: "2 hours ago",
  },
  {
    id: "2",
    type: "add",
    title: "Wallet Top-up",
    amount: 1000,
    timestamp: "Yesterday",
  },
  {
    id: "3",
    type: "charge",
    title: "Standard Charging",
    location: "Urban Power Station",
    amount: 145.00,
    timestamp: "2 days ago",
  },
  {
    id: "4",
    type: "refund",
    title: "Refund - Session Cancelled",
    location: "Highway Fast Charger",
    amount: 50.00,
    timestamp: "3 days ago",
  },
];

const filterOptions = ["All", "Charging", "Added", "Refunds"];

export default function WalletPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  return (
    <div className="pb-20">
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="px-4 py-3">
          <h1 className="text-lg font-medium">Wallet</h1>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        <WalletBalanceCard
          balance={1250.50}
          onAddFunds={() => console.log("Add funds clicked")}
        />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium">Transaction History</h2>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
            {filterOptions.map((filter) => (
              <Badge
                key={filter}
                variant={activeFilter === filter ? "default" : "outline"}
                className="cursor-pointer whitespace-nowrap hover-elevate"
                onClick={() => {
                  setActiveFilter(filter);
                  console.log("Filter changed to:", filter);
                }}
                data-testid={`filter-${filter.toLowerCase()}`}
              >
                {filter}
              </Badge>
            ))}
          </div>

          <div className="space-y-3">
            {mockTransactions.map((transaction) => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

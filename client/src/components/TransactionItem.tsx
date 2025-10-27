import { Card } from "@/components/ui/card";

export interface Transaction {
  id: string;
  type: "charge" | "add" | "refund";
  title: string;
  location?: string;
  amount: number;
  timestamp: string;
}

interface TransactionItemProps {
  transaction: Transaction;
}

export default function TransactionItem({ transaction }: TransactionItemProps) {
  const getIcon = () => {
    switch (transaction.type) {
      case "charge":
        return "ev_station";
      case "add":
        return "add_circle";
      case "refund":
        return "replay";
      default:
        return "receipt";
    }
  };

  const isPositive = transaction.type === "add" || transaction.type === "refund";

  return (
    <Card className="p-4" data-testid={`transaction-${transaction.id}`}>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
          <span className="material-icons text-primary">{getIcon()}</span>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="font-medium truncate">{transaction.title}</div>
          {transaction.location && (
            <div className="text-sm text-muted-foreground truncate">{transaction.location}</div>
          )}
          <div className="text-xs text-muted-foreground">{transaction.timestamp}</div>
        </div>
        
        <div
          className={`text-lg font-bold font-mono ${
            isPositive ? "text-chart-2" : "text-foreground"
          }`}
        >
          {isPositive ? "+" : "-"}₹{Math.abs(transaction.amount).toFixed(2)}
        </div>
      </div>
    </Card>
  );
}

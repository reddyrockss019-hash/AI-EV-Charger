import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface WalletBalanceCardProps {
  balance: number;
  onAddFunds?: () => void;
}

export default function WalletBalanceCard({ balance, onAddFunds }: WalletBalanceCardProps) {
  return (
    <Card className="p-6 space-y-6">
      <div className="text-center space-y-2">
        <div className="text-sm text-muted-foreground">Wallet Balance</div>
        <div className="text-5xl font-bold font-mono" data-testid="text-wallet-balance">
          ₹{balance.toFixed(2)}
        </div>
      </div>
      
      <div className="flex gap-3">
        <Button
          className="flex-1"
          onClick={onAddFunds}
          data-testid="button-add-funds"
        >
          <span className="material-icons mr-2">add_circle</span>
          Add Funds
        </Button>
        <Button variant="outline" className="flex-1" data-testid="button-view-history">
          <span className="material-icons mr-2">history</span>
          History
        </Button>
      </div>
      
      <div className="space-y-3">
        <h3 className="text-sm font-medium">Quick Add</h3>
        <div className="grid grid-cols-4 gap-2">
          {[500, 1000, 2000, 5000].map((amount) => (
            <Button
              key={amount}
              variant="outline"
              size="sm"
              onClick={() => console.log(`Add ₹${amount}`)}
              data-testid={`button-quick-add-${amount}`}
            >
              ₹{amount}
            </Button>
          ))}
        </div>
      </div>
      
      <div className="pt-4 border-t border-card-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Membership</span>
          <Badge variant="secondary">Premium</Badge>
        </div>
      </div>
    </Card>
  );
}

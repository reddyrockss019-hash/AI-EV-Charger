import TransactionItem from '../TransactionItem';

export default function TransactionItemExample() {
  const mockTransaction = {
    id: "1",
    type: "charge" as const,
    title: "Fast Charging Session",
    location: "Downtown Charging Hub",
    amount: 285.50,
    timestamp: "2 hours ago",
  };

  return <TransactionItem transaction={mockTransaction} />;
}

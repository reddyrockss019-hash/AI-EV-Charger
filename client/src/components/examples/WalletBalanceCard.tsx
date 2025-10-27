import WalletBalanceCard from '../WalletBalanceCard';

export default function WalletBalanceCardExample() {
  return <WalletBalanceCard balance={1250.50} onAddFunds={() => console.log('Add funds clicked')} />;
}

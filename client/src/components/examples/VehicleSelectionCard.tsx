import VehicleSelectionCard from '../VehicleSelectionCard';

export default function VehicleSelectionCardExample() {
  return <VehicleSelectionCard onSelect={(type) => console.log('Vehicle selected:', type)} />;
}

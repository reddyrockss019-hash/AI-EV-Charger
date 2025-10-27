import ChargingQueueCard from '../ChargingQueueCard';

export default function ChargingQueueCardExample() {
  const mockVehicles = [
    {
      id: "1",
      model: "Tesla Model 3",
      position: 1,
      status: "charging" as const,
      chargeLevel: 65,
      estimatedTimeRemaining: 15,
      connectorType: "CCS",
    },
    {
      id: "2",
      model: "Nissan Leaf",
      position: 2,
      status: "charging" as const,
      chargeLevel: 42,
      estimatedTimeRemaining: 25,
      connectorType: "Type 2",
    },
    {
      id: "3",
      model: "BMW i4",
      position: 3,
      status: "waiting" as const,
      chargeLevel: 20,
      estimatedTimeRemaining: 30,
      connectorType: "CCS",
    },
    {
      id: "4",
      model: "Your Vehicle",
      position: 4,
      status: "waiting" as const,
      chargeLevel: 18,
      estimatedTimeRemaining: 35,
      connectorType: "CCS",
    },
  ];

  return <ChargingQueueCard vehicles={mockVehicles} yourPosition={4} />;
}

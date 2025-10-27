import StationCard from '../StationCard';
import stationImg from "@assets/generated_images/Modern_charging_station_photo_52ff8232.png";

export default function StationCardExample() {
  const mockStation = {
    id: "1",
    name: "Downtown Charging Hub",
    distance: "2.3 km away",
    available: true,
    connectorTypes: ["CCS", "Type 2"],
    image: stationImg,
    amenities: ["restroom", "restaurant", "water"],
    price: "₹12.50",
    queueLength: 2,
    queueWaitTime: 15,
  };

  return <StationCard station={mockStation} onClick={() => console.log('Station clicked')} />;
}

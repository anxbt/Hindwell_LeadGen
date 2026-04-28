import IndustryPageTemplate from "@/components/IndustryPageTemplate";
import img from "@/assets/home-elevator.jpg";

const HomeElevators = () => (
  <IndustryPageTemplate
    title="Home Elevators & Levators"
    subtitle="Compact, stylish & affordable home lifts for modern Indian homes."
    description="Our home elevators are the perfect blend of luxury and functionality. Designed for Indian homes, these compact lifts require minimal space, no machine room, and add significant value and comfort to your home. Ideal for elderly family members and accessibility needs."
    image={img}
    features={[
      "Ultra-compact design — fits in small spaces",
      "No machine room required",
      "Whisper-quiet hydraulic/traction systems",
      "Elegant cabin with customizable finishes",
      "Battery backup for power failures",
      "Easy to operate & maintain",
      "Quick installation (7-10 days)",
      "Affordable pricing for Indian homes",
    ]}
    useCases={["Individual Homes", "Row Houses", "Small Villas", "Elderly Care", "Differently-Abled Access", "Luxury Upgrades"]}
  />
);

export default HomeElevators;

import IndustryPageTemplate from "@/components/IndustryPageTemplate";
import img from "@/assets/commercial-lift.jpg";

const Commercial = () => (
  <IndustryPageTemplate
    title="Commercial Lift Solutions"
    subtitle="High-performance elevators for offices, malls, hotels & commercial complexes."
    description="Boost convenience for customers and staff with our commercial elevator solutions. Designed for high-traffic environments, our lifts offer smooth operation, energy efficiency, and sleek aesthetics that complement modern commercial architecture."
    image={img}
    features={[
      "High-speed operation for tall buildings",
      "Heavy traffic handling capacity",
      "Energy-efficient group control systems",
      "Premium cabin designs & finishes",
      "Destination dispatch technology",
      "Access control integration",
      "Low noise & vibration operation",
      "Compliance with commercial codes",
    ]}
    useCases={["Office Buildings", "Shopping Malls", "Hotels", "IT Parks", "Convention Centers", "Mixed-use Complexes"]}
  />
);

export default Commercial;

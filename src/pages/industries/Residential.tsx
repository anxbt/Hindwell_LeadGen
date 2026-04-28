import IndustryPageTemplate from "@/components/IndustryPageTemplate";
import img from "@/assets/residential-lift.jpg";

const Residential = () => (
  <IndustryPageTemplate
    title="Residential Lift Solutions"
    subtitle="Elegant, safe & space-efficient elevators for homes, villas, and apartment buildings."
    description="Make daily life easier and more comfortable with our residential lift solutions. Whether it's a multi-story home, villa, or apartment complex, we design and install lifts that blend seamlessly with your home's architecture while providing maximum safety and convenience."
    image={img}
    features={[
      "Compact designs for space-constrained homes",
      "Silent & smooth operation",
      "Customizable cabin interiors",
      "Energy-efficient with low power consumption",
      "Child & elderly-friendly safety features",
      "Pit-less & machine room-less options",
      "Premium finish options (wood, glass, steel)",
      "Compliant with Indian building codes",
    ]}
    useCases={["Multi-story Homes", "Villas & Bungalows", "Apartment Buildings", "Duplex Apartments", "Senior Living", "Accessibility Needs"]}
  />
);

export default Residential;

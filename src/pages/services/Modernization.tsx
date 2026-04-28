import ServicePageTemplate from "@/components/ServicePageTemplate";
import img from "@/assets/modernization-service.jpg";

const Modernization = () => (
  <ServicePageTemplate
    title="Lift Modernization Services"
    subtitle="Upgrade your old elevator with modern technology, improved safety, and energy-efficient systems."
    description="Is your lift outdated, noisy, or unreliable? Our modernization services transform old elevators into sleek, efficient, and safe modern systems. We upgrade everything from the cabin interior to the control panel and safety mechanisms."
    image={img}
    features={[
      "Complete cabin interior renovation",
      "Modern control panel upgrades",
      "Energy-efficient drive systems",
      "Advanced safety feature installation",
      "Door operator modernization",
      "LED lighting & digital displays",
      "Noise reduction technology",
      "Compliance with latest safety standards",
    ]}
    benefits={[
      "Like-New Performance",
      "Reduced Energy Costs",
      "Improved Safety",
      "Modern Aesthetics",
      "Higher Property Value",
      "Extended Lift Lifespan",
    ]}
    process={[
      { step: "Assessment", desc: "Evaluate current lift condition & needs" },
      { step: "Planning", desc: "Custom modernization plan & budget" },
      { step: "Execution", desc: "Systematic upgrade with minimal disruption" },
      { step: "Certification", desc: "Testing & compliance certification" },
    ]}
  />
);

export default Modernization;

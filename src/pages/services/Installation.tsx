import ServicePageTemplate from "@/components/ServicePageTemplate";
import img from "@/assets/installation-service.jpg";

const Installation = () => (
  <ServicePageTemplate
    title="Lift Installation Services"
    subtitle="Professional elevator installation for homes, apartments, hospitals & commercial buildings across Odisha & North East India."
    description="Looking for reliable lift installation services in Odisha or the North East? We provide end-to-end elevator installation solutions with the latest technology, safety features, and customized designs for every building type."
    image={img}
    features={[
      "Complete site survey & planning",
      "Custom elevator design for every building",
      "Latest safety & technology features",
      "Residential, commercial & hospital lifts",
      "Quick installation with minimal disruption",
      "Post-installation support & warranty",
      "Energy-efficient & noise-free operation",
      "Affordable pricing with flexible packages",
    ]}
    benefits={[
      "Increase Property Value",
      "Improve Accessibility",
      "Modern Comfort",
      "Safety Compliant",
      "Energy Efficient",
      "Long-lasting Design",
    ]}
    process={[
      { step: "Site Survey", desc: "Free inspection & measurement of your building" },
      { step: "Custom Design", desc: "Tailored elevator design for your needs" },
      { step: "Installation", desc: "Professional installation by certified experts" },
      { step: "Handover", desc: "Testing, certification & handover with warranty" },
    ]}
  />
);

export default Installation;

import ServicePageTemplate from "@/components/ServicePageTemplate";
import img from "@/assets/amc-service.jpg";

const AMC = () => (
  <ServicePageTemplate
    title="AMC Maintenance Services"
    subtitle="Annual Maintenance Contracts for hassle-free, safe & reliable elevator operations year-round."
    description="Keep your lift running smoothly with our comprehensive AMC plans. Our scheduled maintenance programs prevent breakdowns, extend equipment life, and ensure passenger safety. Customizable plans for residential, commercial, and hospital elevators."
    image={img}
    features={[
      "Regular scheduled maintenance visits",
      "24/7 emergency breakdown support",
      "Preventive & predictive maintenance",
      "Genuine spare parts replacement",
      "Safety compliance inspections",
      "Performance optimization",
      "Detailed maintenance reports",
      "Priority response times",
    ]}
    benefits={[
      "Prevent Breakdowns",
      "Reduce Long-term Costs",
      "Extend Equipment Life",
      "Safety Compliance",
      "Peace of Mind",
      "Priority Support",
    ]}
    process={[
      { step: "Choose Plan", desc: "Select AMC plan matching your needs" },
      { step: "Site Audit", desc: "Complete lift inspection & baseline report" },
      { step: "Scheduled Service", desc: "Regular visits as per maintenance calendar" },
      { step: "Reporting", desc: "Detailed reports & recommendations" },
    ]}
  />
);

export default AMC;

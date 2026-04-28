import ServicePageTemplate from "@/components/ServicePageTemplate";
import img from "@/assets/repair-service.jpg";

const Repair = () => (
  <ServicePageTemplate
    title="Lift Repair Services"
    subtitle="Fast & reliable elevator repair services to minimize downtime and ensure passenger safety."
    description="Is your elevator malfunctioning or stopped working? Our expert technicians provide quick diagnosis and repair services for all types of lifts across Odisha & North East India with 24/7 emergency support."
    image={img}
    features={[
      "24/7 emergency repair services",
      "All brands & models serviced",
      "Quick diagnosis & fast turnaround",
      "Genuine spare parts only",
      "Experienced certified technicians",
      "Electrical & mechanical fault repair",
      "Door mechanism repair & alignment",
      "Control panel troubleshooting",
    ]}
    benefits={[
      "Minimize Downtime",
      "24/7 Emergency Support",
      "Expert Technicians",
      "Genuine Parts",
      "All Brands Serviced",
      "Safety Guaranteed",
    ]}
    process={[
      { step: "Report Issue", desc: "Call us or submit online request" },
      { step: "Quick Diagnosis", desc: "Our technician inspects the issue" },
      { step: "Fast Repair", desc: "Professional repair with quality parts" },
      { step: "Safety Check", desc: "Complete testing before handover" },
    ]}
  />
);

export default Repair;

import IndustryPageTemplate from "@/components/IndustryPageTemplate";
import img from "@/assets/hospital-lift.jpg";

const HospitalLifts = () => (
  <IndustryPageTemplate
    title="Hospital & Stretcher Lifts"
    subtitle="Reliable, spacious & safe elevators designed for healthcare facilities and emergency use."
    description="Our hospital elevators are engineered for the critical demands of healthcare environments. With extra-wide doors, stretcher-compatible cabins, smooth operation, and emergency backup systems, we ensure safe patient transport and efficient hospital operations."
    image={img}
    features={[
      "Extra-wide doors for stretcher access",
      "Smooth & jerk-free operation",
      "Emergency backup power systems",
      "Anti-bacterial cabin surfaces",
      "Priority floor call systems",
      "Heavy-duty load capacity",
      "Fire-rated landing doors",
      "24/7 emergency service support",
    ]}
    useCases={["Hospitals", "Nursing Homes", "Clinics", "Diagnostic Centers", "Medical Colleges", "Rehabilitation Centers"]}
  />
);

export default HospitalLifts;

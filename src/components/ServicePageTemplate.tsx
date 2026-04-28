import { Link } from "react-router-dom";
import { ReactNode } from "react";
import { ArrowRight, Phone, CheckCircle2, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/Layout";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import CTASection from "@/components/CTASection";
import Testimonials from "@/components/Testimonials";

interface BenefitDetail {
  title: string;
  detail: string;
  stat: string;
}

const defaultBenefitDetails: Record<string, { detail: string; stat: string }> = {
  // Installation benefits
  "Increase Property Value": {
    detail: "Installing an elevator in your building significantly boosts its market value. Properties with lifts attract premium buyers and tenants, especially in multi-story buildings.",
    stat: "Properties with elevators see a 15–25% increase in resale value on average.",
  },
  "Improve Accessibility": {
    detail: "Elevators make buildings accessible for elderly residents, people with disabilities, and families with young children. This is essential for inclusive, modern living.",
    stat: "Over 21% of India's population is above 50 years—accessibility is no longer optional.",
  },
  "Modern Comfort": {
    detail: "A lift adds a layer of convenience and luxury to your building. No more climbing stairs with heavy groceries or struggling in extreme weather.",
    stat: "Buildings with lifts report 40% higher tenant satisfaction scores.",
  },
  "Safety Compliant": {
    detail: "Our elevators meet all Indian safety standards including IS 14665 and ASME A17.1. Advanced features like emergency stop, overload sensors, and battery backup ensure complete safety.",
    stat: "99.7% of our installations pass safety audits on first inspection.",
  },
  "Energy Efficient": {
    detail: "Modern elevator systems use regenerative drives and LED lighting that consume up to 60% less energy than older models, reducing your electricity bills significantly.",
    stat: "Energy-efficient lifts save ₹15,000–₹30,000 annually in electricity costs.",
  },
  "Long-lasting Design": {
    detail: "Built with premium stainless steel, corrosion-resistant components, and low-wear mechanisms, our lifts are designed to perform reliably for decades with minimal maintenance.",
    stat: "Average lifespan of our installations: 25+ years with regular AMC.",
  },
  // Repair benefits
  "Minimize Downtime": {
    detail: "Every hour of elevator downtime costs buildings in lost productivity, tenant frustration, and accessibility issues. Our rapid-response repair service gets your lift back in operation fast.",
    stat: "Our average repair turnaround time is under 4 hours for common faults.",
  },
  "24/7 Emergency Support": {
    detail: "Elevator breakdowns don't wait for business hours. Our dedicated emergency team is available round the clock, 365 days a year, ensuring you're never left stranded.",
    stat: "92% of emergency calls are responded to within 60 minutes across our service areas.",
  },
  "Expert Technicians": {
    detail: "Our technicians are factory-trained and certified with years of hands-on experience across all major elevator brands and models. They diagnose issues accurately on the first visit.",
    stat: "Our first-visit fix rate is 87%, reducing repeat service calls significantly.",
  },
  "Genuine Parts": {
    detail: "We use only OEM and manufacturer-approved spare parts for every repair. This ensures compatibility, longevity, and maintains your elevator's warranty coverage.",
    stat: "Genuine parts last 3× longer than aftermarket alternatives, reducing future breakdowns.",
  },
  "All Brands Serviced": {
    detail: "Whether you have an Otis, KONE, Schindler, Mitsubishi, or any Indian-manufactured lift, our technicians are trained to service and repair all major brands and models.",
    stat: "We service 25+ elevator brands with brand-specific diagnostic tools and training.",
  },
  "Safety Guaranteed": {
    detail: "Every repair undergoes a comprehensive multi-point safety inspection before handover. We test door sensors, emergency brakes, overload systems, and communication devices.",
    stat: "100% of our repairs include a 15-point safety checklist verification before sign-off.",
  },
  // Modernization benefits
  "Like-New Performance": {
    detail: "Modernization restores your elevator to peak performance with new drive systems, controllers, and mechanics. Passengers experience smoother rides, faster speeds, and quieter operation.",
    stat: "Modernized lifts show up to 40% improvement in ride quality and speed.",
  },
  "Reduced Energy Costs": {
    detail: "Older elevators consume significantly more energy due to outdated motors and inefficient systems. Modern regenerative drives and LED lighting slash energy consumption dramatically.",
    stat: "Modernized elevators reduce energy consumption by 50–65% compared to older systems.",
  },
  "Improved Safety": {
    detail: "Older lifts often lack modern safety features like infrared door sensors, emergency communication systems, and advanced braking. Modernization brings your elevator up to current safety codes.",
    stat: "Elevator-related incidents drop by 78% after modernization with updated safety systems.",
  },
  "Modern Aesthetics": {
    detail: "A sleek, modern elevator cabin with stainless steel finishes, LED lighting, and digital displays creates a premium impression for visitors, tenants, and customers.",
    stat: "85% of building visitors form their first impression of a property based on common areas including lifts.",
  },
  "Higher Property Value": {
    detail: "A modernized elevator signals a well-maintained building. This directly translates to higher rental yields and better resale value for property owners.",
    stat: "Buildings with modernized lifts command 10–18% higher rental premiums.",
  },
  "Extended Lift Lifespan": {
    detail: "Rather than costly full replacement, modernization extends your elevator's operational life by decades. New components integrate seamlessly with existing infrastructure.",
    stat: "Modernization extends elevator lifespan by 15–20 years at 40–60% of replacement cost.",
  },
  // AMC benefits
  "Prevent Breakdowns": {
    detail: "Scheduled maintenance catches wear and potential failures before they cause breakdowns. Our technicians inspect, lubricate, adjust, and replace components proactively.",
    stat: "Regular AMC reduces unexpected breakdowns by up to 75% compared to unserviced lifts.",
  },
  "Reduce Long-term Costs": {
    detail: "Preventive maintenance is far more economical than emergency repairs. AMC plans spread costs predictably and avoid expensive component failures caused by neglect.",
    stat: "AMC customers save an average of 35–45% on total elevator maintenance costs over 5 years.",
  },
  "Extend Equipment Life": {
    detail: "Just like a car needs regular servicing, elevators last significantly longer with consistent professional maintenance. Properly maintained lifts outperform neglected ones by years.",
    stat: "Well-maintained elevators last 25–30 years vs. 12–15 years for neglected ones.",
  },
  "Safety Compliance": {
    detail: "Indian elevator safety regulations require periodic inspections and maintenance. Our AMC plans ensure your lift always meets IS 14665 standards and local compliance requirements.",
    stat: "98% of our AMC clients pass annual safety inspections without any non-compliance issues.",
  },
  "Peace of Mind": {
    detail: "With an AMC, you never have to worry about elevator issues. Our team handles everything—from routine checks to emergency calls—so you can focus on what matters.",
    stat: "AMC clients report 90% higher satisfaction and confidence in their elevator's reliability.",
  },
  "Priority Support": {
    detail: "AMC customers receive priority response over non-contract calls. In emergencies, our team reaches you first, minimizing downtime and inconvenience for your building occupants.",
    stat: "AMC clients receive response times 60% faster than standard service requests.",
  },
};

interface ServicePageProps {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[];
  benefits: string[];
  process?: { step: string; desc: string }[];
  children?: ReactNode;
}

const ServicePageTemplate = ({ title, subtitle, description, image, features, benefits, process }: ServicePageProps) => (
  <Layout>
    {/* Hero */}
    <section className="bg-secondary pt-8 pb-16 md:pt-12 md:pb-24">
      <div className="container grid lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-5">
          <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-foreground">{title}</h1>
          <p className="text-lg text-muted-foreground">{subtitle}</p>
          <p className="text-muted-foreground leading-relaxed">{description}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/quote">
              <Button size="lg" className="bg-gradient-primary text-primary-foreground gap-2">
                Get Free Quote <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a href="tel:+917008201055">
              <Button size="lg" variant="outline" className="gap-2">
                <Phone className="w-4 h-4" /> Call Now
              </Button>
            </a>
          </div>
        </div>
        <div>
          <img src={image} alt={title} width={768} height={512} className="rounded-2xl shadow-elevated object-cover w-full max-h-[380px]" />
        </div>
      </div>
    </section>

    {/* Features */}
    <section className="py-16">
      <div className="container">
        <AnimateOnScroll className="text-center mb-10">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">What We Offer</h2>
        </AnimateOnScroll>
        <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {features.map((f, i) => (
            <AnimateOnScroll key={i} delay={i * 80}>
              <div className="flex items-center gap-3 bg-card rounded-lg p-4 shadow-card border border-border">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm font-medium text-foreground">{f}</span>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>

    {/* Process */}
    {process && (
      <section className="py-16 bg-secondary">
        <div className="container">
          <AnimateOnScroll className="text-center mb-10">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">Our Process</h2>
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {process.map((p, i) => (
              <AnimateOnScroll key={i} delay={i * 100}>
                <div className="text-center">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-3 font-heading font-bold text-sm">{i + 1}</div>
                  <h3 className="font-heading font-semibold text-foreground text-sm mb-1">{p.step}</h3>
                  <p className="text-xs text-muted-foreground">{p.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    )}

    {/* Benefits - Expandable */}
    <section className="py-16">
      <div className="container">
        <AnimateOnScroll className="text-center mb-10">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">Why Choose This Service?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm">Click on any benefit to see how it adds real value to your investment.</p>
        </AnimateOnScroll>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {benefits.map((b, i) => {
              const detail = defaultBenefitDetails[b];
              return (
                <AnimateOnScroll key={i} delay={i * 80}>
                  <AccordionItem value={`benefit-${i}`} className="bg-card rounded-xl border border-border shadow-card px-5 overflow-hidden">
                    <AccordionTrigger className="hover:no-underline gap-3">
                      <div className="flex items-center gap-3 text-left">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                        <span className="text-sm font-semibold text-foreground">{b}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      {detail ? (
                        <div className="pl-8 space-y-3">
                          <p className="text-sm text-muted-foreground leading-relaxed">{detail.detail}</p>
                          <div className="flex items-start gap-2 bg-primary-light rounded-lg p-3">
                            <TrendingUp className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span className="text-xs font-medium text-primary">{detail.stat}</span>
                          </div>
                        </div>
                      ) : (
                        <p className="pl-8 text-sm text-muted-foreground">This benefit enhances the overall value and performance of your elevator installation.</p>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                </AnimateOnScroll>
              );
            })}
          </Accordion>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <Testimonials />

    <CTASection title="Request a Callback Today" subtitle="Our experts are ready to help. Get a free consultation and site visit." />
  </Layout>
);

export default ServicePageTemplate;

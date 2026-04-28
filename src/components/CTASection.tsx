import { Link } from "react-router-dom";
import { Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
}

const CTASection = ({
  title = "Ready to Install Your Lift?",
  subtitle = "Get expert guidance and a free quote today. Fast. Safe. Affordable. Reliable.",
}: CTASectionProps) => (
  <section className="bg-gradient-hero py-16 md:py-20">
    <div className="container text-center">
      <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary-foreground mb-4">{title}</h2>
      <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">{subtitle}</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link to="/quote">
          <Button size="lg" variant="secondary" className="gap-2 font-semibold">
            Get Free Quote <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
        <a href="tel:+917008201055">
          <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
            <Phone className="w-4 h-4" /> Call Now
          </Button>
        </a>
      </div>
    </div>
  </section>
);

export default CTASection;

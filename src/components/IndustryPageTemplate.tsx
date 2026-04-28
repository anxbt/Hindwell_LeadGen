import { Link } from "react-router-dom";
import { ReactNode } from "react";
import { ArrowRight, Phone, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import CTASection from "@/components/CTASection";
import Testimonials from "@/components/Testimonials";

interface IndustryPageProps {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[];
  useCases: string[];
}

const IndustryPageTemplate = ({ title, subtitle, description, image, features, useCases }: IndustryPageProps) => (
  <Layout>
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

    <section className="py-16">
      <div className="container">
        <AnimateOnScroll className="text-center mb-10">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">Key Features</h2>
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

    <section className="py-16 bg-secondary">
      <div className="container">
        <AnimateOnScroll className="text-center mb-10">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">Ideal For</h2>
        </AnimateOnScroll>
        <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
          {useCases.map((u, i) => (
            <AnimateOnScroll key={i} delay={i * 60}>
              <div className="bg-primary-light text-primary rounded-full px-4 py-2 text-sm font-medium">{u}</div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>

    <Testimonials />

    <CTASection title={`Need ${title}?`} subtitle="Talk to our experts for a customized solution and free site visit." />
  </Layout>
);

export default IndustryPageTemplate;

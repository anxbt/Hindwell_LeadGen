import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, Shield, Clock, Award, CheckCircle2, Wrench, Building2, Home, Hospital } from "lucide-react";
import IndiaServiceMap from "@/components/IndiaServiceMap";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import CTASection from "@/components/CTASection";
import Testimonials from "@/components/Testimonials";
import heroImg from "@/assets/hero-elevator.jpg";
import installationImg from "@/assets/installation-service.jpg";
import repairImg from "@/assets/repair-service.jpg";
import modernizationImg from "@/assets/modernization-service.jpg";
import amcImg from "@/assets/amc-service.jpg";
import residentialImg from "@/assets/residential-lift.jpg";
import hospitalImg from "@/assets/hospital-lift.jpg";
import commercialImg from "@/assets/commercial-lift.jpg";
import homeElevatorImg from "@/assets/home-elevator.jpg";

const locations = [
  "Odisha", "Assam", "Meghalaya", "Tripura", "Manipur", "Arunachal Pradesh"
];

const TypewriterText = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = locations[currentIndex];
    const speed = isDeleting ? 40 : 80;

    if (!isDeleting && displayed === current) {
      setTimeout(() => setIsDeleting(true), 1500);
      return;
    }
    if (isDeleting && displayed === "") {
      setIsDeleting(false);
      setCurrentIndex((prev) => (prev + 1) % locations.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayed(isDeleting ? current.slice(0, displayed.length - 1) : current.slice(0, displayed.length + 1));
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, currentIndex]);

  return (
    <span className="text-primary">
      {displayed}
      <span className="typewriter-cursor">|</span>
    </span>
  );
};

const services = [
  { title: "Lift Installation", desc: "New elevator installations for residential & commercial buildings.", img: installationImg, href: "/services/installation" },
  { title: "Lift Repair", desc: "Fast, reliable repair services to minimize downtime.", img: repairImg, href: "/services/repair" },
  { title: "Lift Modernization", desc: "Upgrade old lifts with modern technology & safety features.", img: modernizationImg, href: "/services/modernization" },
  { title: "AMC Maintenance", desc: "Annual maintenance contracts for hassle-free lift operations.", img: amcImg, href: "/services/amc" },
];

const industries = [
  { title: "Residential Lifts", icon: Home, img: residentialImg, href: "/industries/residential" },
  { title: "Hospital Lifts", icon: Hospital, img: hospitalImg, href: "/industries/hospital" },
  { title: "Commercial Lifts", icon: Building2, img: commercialImg, href: "/industries/commercial" },
  { title: "Home Elevators", icon: Home, img: homeElevatorImg, href: "/industries/home-elevators" },
];

const whyUs = [
  { icon: Award, title: "Expert Professionals", desc: "Certified technicians with years of elevator industry experience." },
  { icon: Shield, title: "Safety First", desc: "Advanced safety systems meeting all Indian industry standards." },
  { icon: Clock, title: "On-Time Delivery", desc: "Quick installation with guaranteed timelines." },
  { icon: Wrench, title: "Custom Solutions", desc: "Elevators designed specifically for your building needs." },
];

const serviceAreas = ["Odisha", "Assam", "Meghalaya", "Tripura", "Manipur", "Arunachal Pradesh"];

const stats = [
  { value: "250+", label: "Lifts Installed" },
  { value: "7+", label: "Years Experience" },
  { value: "200+", label: "Happy Clients" },
  { value: "24/7", label: "Customer Support" },
];

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative overflow-hidden bg-secondary">
      <div className="container pt-8 pb-16 md:pt-12 md:pb-24 grid lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-primary-light text-primary text-xs font-semibold px-3 py-1.5 rounded-full">
            <span>🏆</span> Trusted Elevator Company in India
          </div>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-foreground">
            Lift Installation Services in{" "}
            <TypewriterText />
          </h1>
          <p className="text-muted-foreground text-base md:text-lg max-w-lg leading-relaxed">
            Reliable elevator installation for homes & commercial buildings. Safe, affordable, and high-quality elevator solutions from planning to installation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/quote">
              <Button size="lg" className="bg-gradient-primary text-primary-foreground gap-2 w-full sm:w-auto">
                Get Free Quote <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a href="tel:+917008201055">
              <Button size="lg" variant="outline" className="gap-2 w-full sm:w-auto">
                <Phone className="w-4 h-4" /> Call Now
              </Button>
            </a>
          </div>
          <div className="flex items-center gap-6 pt-2">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-heading font-bold text-xl text-primary">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <img src={heroImg} alt="Modern elevator installation by Hindwell Elevators" width={1280} height={720} className="rounded-2xl shadow-elevated object-cover w-full max-h-[420px]" />
          <div className="absolute -bottom-4 -left-4 bg-card rounded-xl shadow-card p-4 hidden md:flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-sm font-semibold text-foreground">100% Safe</div>
              <div className="text-xs text-muted-foreground">ISI Certified</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Services */}
    <section className="py-16 md:py-20">
      <div className="container">
        <AnimateOnScroll className="text-center mb-12">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">Our Lift & Elevator Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Comprehensive elevator solutions from installation to maintenance</p>
        </AnimateOnScroll>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <AnimateOnScroll key={s.title} delay={i * 100}>
              <Link to={s.href} className="group block bg-card rounded-xl overflow-hidden shadow-card hover-lift border border-border">
                <div className="h-44 overflow-hidden">
                  <img src={s.img} alt={s.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-semibold text-foreground mb-1">{s.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{s.desc}</p>
                  <span className="text-sm font-medium text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn More <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="py-16 md:py-20 bg-secondary">
      <div className="container">
        <AnimateOnScroll className="text-center mb-12">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">Why Choose Hindwell Elevators?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">We focus on quality, safety, and long-term performance</p>
        </AnimateOnScroll>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyUs.map((item, i) => (
            <AnimateOnScroll key={item.title} delay={i * 100}>
              <div className="bg-card rounded-xl p-6 shadow-card hover-lift border border-border text-center">
                <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>

    {/* Industries */}
    <section className="py-16 md:py-20">
      <div className="container">
        <AnimateOnScroll className="text-center mb-12">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">Industries We Serve</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Specialized elevator solutions for every sector</p>
        </AnimateOnScroll>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((ind, i) => (
            <AnimateOnScroll key={ind.title} delay={i * 100}>
              <Link to={ind.href} className="group block relative rounded-xl overflow-hidden h-64 shadow-card hover-lift">
                <img src={ind.img} alt={ind.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-heading font-semibold text-primary-foreground">{ind.title}</h3>
                  <span className="text-sm text-primary-foreground/70 flex items-center gap-1 mt-1 group-hover:gap-2 transition-all">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>

    {/* Benefits */}
    <section className="py-16 md:py-20 bg-secondary">
      <div className="container">
        <AnimateOnScroll className="text-center mb-12">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">Benefits of Installing a Lift</h2>
        </AnimateOnScroll>
        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {[
            "Increase property value significantly",
            "Improve accessibility for all age groups",
            "Add modern comfort to your building",
            "Enhance safety and convenience",
            "Energy-efficient technology saves costs",
            "Low maintenance & long-lasting design",
          ].map((b, i) => (
            <AnimateOnScroll key={i} delay={i * 80}>
              <div className="flex items-center gap-3 bg-card rounded-lg p-4 shadow-card border border-border">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm font-medium text-foreground">{b}</span>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>

    <IndiaServiceMap />

    <Testimonials />

    <CTASection />
  </Layout>
);

export default Index;

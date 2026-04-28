import { useState } from "react";
import Layout from "@/components/Layout";
import AnimateOnScroll from "@/components/AnimateOnScroll";

import before1 from "@/assets/gallery-before-1.jpg";
import after1 from "@/assets/gallery-after-1.jpg";
import before2 from "@/assets/gallery-before-2.jpg";
import after2 from "@/assets/gallery-after-2.jpg";
import residentialImg from "@/assets/residential-lift.jpg";
import commercialImg from "@/assets/commercial-lift.jpg";
import hospitalImg from "@/assets/hospital-lift.jpg";
import homeElevatorImg from "@/assets/home-elevator.jpg";
import heroImg from "@/assets/hero-elevator.jpg";
import CTASection from "@/components/CTASection";

const beforeAfter = [
  { before: before1, after: after1, title: "Apartment Lift Modernization — Bhubaneswar" },
  { before: before2, after: after2, title: "Commercial Building Elevator Upgrade — Guwahati" },
];

const installations = [
  { img: residentialImg, title: "Residential Lift — Bhubaneswar" },
  { img: commercialImg, title: "Commercial Elevator — Assam" },
  { img: hospitalImg, title: "Hospital Stretcher Lift — Meghalaya" },
  { img: homeElevatorImg, title: "Home Elevator — Tripura" },
  { img: heroImg, title: "Luxury Apartment Lift — Bhubaneswar" },
];

type Tab = "installations" | "modernization";

const Gallery = () => {
  const [tab, setTab] = useState<Tab>("installations");

  return (
    <Layout>
      <section className="bg-secondary pt-8 pb-16 md:pt-12 md:pb-24">
        <div className="container text-center">
          <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-foreground mb-3">Project Gallery</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">See our completed elevator installations and modernization projects across India.</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container">
          <div className="flex justify-center gap-2 mb-10">
            <button
              onClick={() => setTab("installations")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${tab === "installations" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}
            >
              Installations
            </button>
            <button
              onClick={() => setTab("modernization")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${tab === "modernization" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}
            >
              Before & After
            </button>
          </div>

          {tab === "installations" && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {installations.map((item, i) => (
                <AnimateOnScroll key={i} delay={i * 100}>
                  <div className="rounded-xl overflow-hidden shadow-card hover-lift border border-border">
                    <img src={item.img} alt={item.title} loading="lazy" className="w-full h-56 object-cover" />
                    <div className="p-4 bg-card">
                      <p className="text-sm font-medium text-foreground">{item.title}</p>
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          )}

          {tab === "modernization" && (
            <div className="space-y-10">
              {beforeAfter.map((item, i) => (
                <AnimateOnScroll key={i} delay={i * 150}>
                  <div className="bg-card rounded-xl shadow-card border border-border overflow-hidden">
                    <div className="p-4 border-b border-border">
                      <h3 className="font-heading font-semibold text-foreground">{item.title}</h3>
                    </div>
                    <div className="grid sm:grid-cols-2">
                      <div className="relative">
                        <img src={item.before} alt={`Before - ${item.title}`} loading="lazy" className="w-full h-64 object-cover" />
                        <span className="absolute top-3 left-3 bg-destructive text-destructive-foreground text-xs font-semibold px-2 py-1 rounded">Before</span>
                      </div>
                      <div className="relative">
                        <img src={item.after} alt={`After - ${item.title}`} loading="lazy" className="w-full h-64 object-cover" />
                        <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-2 py-1 rounded">After</span>
                      </div>
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection title="Want Similar Results?" subtitle="Contact us for a free consultation and let us transform your elevator." />
    </Layout>
  );
};

export default Gallery;

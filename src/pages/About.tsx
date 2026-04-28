// import Layout from "@/components/Layout";
// import AnimateOnScroll from "@/components/AnimateOnScroll";
// import { Link } from "react-router-dom";
// import { ShieldCheck, Award, HeartHandshake, Clock, Wrench, CheckCircle2, Users, Star } from "lucide-react";

// const stats = [
//   { value: "250+", label: "Lifts Installed" },
//   { value: "7+", label: "Years Experience" },
//   { value: "200+", label: "Happy Clients" },
//   { value: "6", label: "States Served" },
// ];

// const values = [
//   {
//     icon: <ShieldCheck className="w-8 h-8 text-primary" />,
//     title: "Safety First",
//     desc: "Every elevator we install meets the highest Indian safety standards with ISI-certified components and rigorous quality checks.",
//   },
//   {
//     icon: <Award className="w-8 h-8 text-primary" />,
//     title: "Quality Excellence",
//     desc: "We use premium materials and cutting-edge technology to deliver elevators that last for decades with minimal maintenance.",
//   },
//   {
//     icon: <HeartHandshake className="w-8 h-8 text-primary" />,
//     title: "Customer Focus",
//     desc: "From initial consultation to after-sales support, we prioritise transparent communication and complete customer satisfaction.",
//   },
//   {
//     icon: <Clock className="w-8 h-8 text-primary" />,
//     title: "Timely Delivery",
//     desc: "We respect your timelines. Our project management ensures on-time installation without compromising on quality.",
//   },
// ];

// const journey = [
//   { year: "2019", title: "Company Founded", desc: "Hindwell Elevators started operations in Bhubaneswar, Odisha with a small team of 5 skilled technicians." },
//   { year: "2022", title: "100th Installation", desc: "Reached our first major milestone of 100 successful lift installations across Odisha." },
//   { year: "2023", title: "North East Expansion", desc: "Opened our second office in Guwahati, Assam to serve the growing North East India market." },
//   { year: "2024", title: "150+ Installations", desc: "Crossed 150 installations serving residential, commercial, and hospital sectors." },
//   { year: "2025", title: "Modernization Division", desc: "Launched a dedicated lift modernization division to upgrade ageing elevators across the region." },
//   { year: "2026", title: "250+ Installations", desc: "Achieved 250+ successful installations across 6 states with a 98% customer satisfaction rate." },
// ];

// const coreFeatures = [
//   { icon: <Wrench className="w-6 h-6 text-primary" />, title: "Full-Service", subtitle: "Installation to AMC" },
//   { icon: <CheckCircle2 className="w-6 h-6 text-primary" />, title: "ISI Certified", subtitle: "Safety compliant" },
//   { icon: <Users className="w-6 h-6 text-primary" />, title: "200+ Clients", subtitle: "Trusted across India" },
//   { icon: <Star className="w-6 h-6 text-primary" />, title: "98% Satisfaction", subtitle: "Customer rating" },
// ];

// const statesServed = ["Odisha", "Assam", "Meghalaya", "Tripura", "Manipur", "Arunachal Pradesh"];

// const About = () => {
//   return (
//     <Layout>
//       {/* Hero Section */}
//       <div className="bg-secondary pt-8 pb-16 md:pt-12 md:pb-24 relative overflow-hidden">
//         <div className="container relative z-10 text-center max-w-4xl">
//           <AnimateOnScroll>
//             <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-sm tracking-wider uppercase mb-4">
//               Established Since 2019
//             </span>
//             <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">About Hindwell Elevators</h1>
//             <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
//               A trusted name in lift installation, repair, modernization, and maintenance — 
//               proudly serving Odisha & North East India for over 7 years.
//             </p>
//           </AnimateOnScroll>
//         </div>
        
//         {/* Subtle background decoration */}
//         <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
//         <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[300px] h-[300px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />
//       </div>

//       {/* Stats Section */}
//       <section className="py-12 relative bg-background border-b border-border z-10 -mt-8">
//         <div className="container">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
//             {stats.map((stat, i) => (
//               <AnimateOnScroll key={i} delay={i * 100} className="text-center">
//                 <div className="p-6 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col justify-center items-center">
//                   <div className="text-3xl md:text-4xl font-bold font-heading text-primary mb-2">
//                     {stat.value}
//                   </div>
//                   <div className="text-sm md:text-base font-medium text-muted-foreground">
//                     {stat.label}
//                   </div>
//                 </div>
//               </AnimateOnScroll>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Our Story & Features */}
//       <section className="py-16 md:py-24 bg-background">
//         <div className="container">
//           <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
//             <AnimateOnScroll className="order-2 lg:order-1">
//               <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">Our Story</h2>
//               <div className="space-y-4 text-muted-foreground leading-relaxed">
//                 <p>
//                   Hindwell Elevators was founded in 2019 in Bhubaneswar, Odisha, with a clear purpose — to make safe, reliable, and affordable elevator solutions accessible to everyone across Eastern India.
//                 </p>
//                 <p>
//                   What began as a small team of 5 passionate technicians has grown into a full-service elevator company with 250+ successful installations, two regional offices, and a reputation built on trust, quality, and on-time delivery.
//                 </p>
//                 <p>
//                   Today, we serve residential buildings, hospitals, commercial complexes, and private villas across 6 states — Odisha, Assam, Meghalaya, Tripura, Manipur, and Arunachal Pradesh. Our certified engineers and technicians bring decades of combined experience to every project.
//                 </p>
//               </div>
              
//               <div className="mt-8">
//                 <Link to="/quote" className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary-dark transition-colors shadow-soft">
//                   Get Free Quote
//                 </Link>
//               </div>
//             </AnimateOnScroll>

//             <AnimateOnScroll delay={200} className="order-1 lg:order-2">
//               <div className="grid grid-cols-2 gap-4">
//                 {coreFeatures.map((feat, idx) => (
//                   <div key={idx} className="bg-secondary p-5 rounded-2xl border border-border/50">
//                     <div className="bg-white w-12 h-12 flex items-center justify-center rounded-xl shadow-sm mb-4">
//                       {feat.icon}
//                     </div>
//                     <h4 className="font-bold text-foreground mb-1">{feat.title}</h4>
//                     <p className="text-xs text-muted-foreground">{feat.subtitle}</p>
//                   </div>
//                 ))}
//               </div>
//             </AnimateOnScroll>
//           </div>
//         </div>
//       </section>

//       {/* Core Values */}
//       <section className="py-16 md:py-24 bg-secondary">
//         <div className="container">
//           <AnimateOnScroll className="text-center max-w-3xl mx-auto mb-16">
//             <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">Our Core Values</h2>
//             <p className="text-muted-foreground text-lg">The principles that guide every project we undertake.</p>
//           </AnimateOnScroll>

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {values.map((val, idx) => (
//               <AnimateOnScroll key={idx} delay={idx * 100}>
//                 <div className="bg-card p-8 rounded-2xl border border-border shadow-soft h-full hover:shadow-card transition-shadow">
//                   <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
//                     {val.icon}
//                   </div>
//                   <h3 className="text-xl font-bold font-heading text-foreground mb-3">{val.title}</h3>
//                   <p className="text-muted-foreground leading-relaxed">{val.desc}</p>
//                 </div>
//               </AnimateOnScroll>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Timeline Journey */}
//       <section className="py-16 md:py-24 bg-background">
//         <div className="container max-w-5xl">
//           <AnimateOnScroll className="text-center mb-16">
//             <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">Our Journey</h2>
//             <p className="text-muted-foreground text-lg">Key milestones in our growth story.</p>
//           </AnimateOnScroll>

//           <div className="relative border-l-2 border-primary/20 md:mx-auto md:w-[900px] ml-4 md:pl-0 space-y-12">
//             {journey.map((item, index) => (
//               <AnimateOnScroll key={index} delay={index * 100}>
//                 <div className={`relative flex items-center md:justify-between w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
//                   {/* Timeline Dot */}
//                   <div className="absolute left-[-29px] md:left-1/2 md:-ml-3 w-6 h-6 rounded-full bg-primary border-4 border-background z-10 shadow-sm" />
                  
//                   <div className="hidden md:block md:w-1/2" /> {/* Spacer for alternating layout */}
                  
//                   <div className={`pl-8 md:pl-0 w-full md:w-5/12 ${index % 2 === 0 ? 'md:pl-8' : 'md:pr-8 md:text-right'}`}>
//                     <div className="bg-card p-6 md:p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow relative group">
//                       <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold font-heading tracking-wider mb-3 group-hover:bg-primary group-hover:text-white transition-colors">
//                         {item.year}
//                       </span>
//                       <h3 className="text-xl font-bold font-heading text-foreground mb-3">{item.title}</h3>
//                       <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
//                     </div>
//                   </div>
//                 </div>
//               </AnimateOnScroll>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* States We Serve */}
//       <section className="py-16 md:py-20 bg-secondary border-t border-border">
//         <div className="container">
//           <AnimateOnScroll className="text-center">
//             <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-8">States We Serve</h2>
//             <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
//               {statesServed.map((state, i) => (
//                 <div key={i} className="bg-card px-6 py-3 rounded-full border border-border font-medium text-foreground shadow-sm">
//                   {state}
//                 </div>
//               ))}
//             </div>
//           </AnimateOnScroll>
//         </div>
//       </section>

//     </Layout>
//   );
// };

// export default About;

import { Award, Shield, Users, Clock, CheckCircle2, Building2, Wrench, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import CTASection from "@/components/CTASection";

const values = [
  { icon: Shield, title: "Safety First", desc: "Every elevator we install meets the highest Indian safety standards with ISI-certified components and rigorous quality checks." },
  { icon: Award, title: "Quality Excellence", desc: "We use premium materials and cutting-edge technology to deliver elevators that last for decades with minimal maintenance." },
  { icon: Users, title: "Customer Focus", desc: "From initial consultation to after-sales support, we prioritise transparent communication and complete customer satisfaction." },
  { icon: Clock, title: "Timely Delivery", desc: "We respect your timelines. Our project management ensures on-time installation without compromising on quality." },
];

const stats = [
  { value: "250+", label: "Lifts Installed" },
  { value: "7+", label: "Years Experience" },
  { value: "200+", label: "Happy Clients" },
  { value: "24/7", label: "Customer Support" },
];

const milestones = [
  { year: "2019", title: "Company Founded", desc: "Hindwell Elevators started operations in Bhubaneswar, Odisha with a small team of 5 skilled technicians." },
  { year: "2022", title: "100th Installation", desc: "Reached our first major milestone of 100 successful lift installations across Odisha." },
  { year: "2023", title: "North East Expansion", desc: "Opened our second office in Guwahati, Assam to serve the growing North East India market." },
  { year: "2024", title: "150+ Installations", desc: "Crossed 150 installations serving residential, commercial, and hospital sectors." },
  { year: "2025", title: "Modernization Division", desc: "Launched a dedicated lift modernization division to upgrade ageing elevators across the region." },
  { year: "2026", title: "250+ Installations", desc: "Achieved 250+ successful installations across 6 states with a 98% customer satisfaction rate." },
];

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="bg-secondary pt-8 pb-14 md:pt-12 md:pb-20">
      <div className="container">
        <AnimateOnScroll className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary-light text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <Building2 className="w-3.5 h-3.5" /> Established Since 2019
          </div>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            About Hindwell Elevators
          </h1>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            A trusted name in lift installation, repair, modernization, and maintenance — proudly serving Odisha & North East India for over 7 years.
          </p>
        </AnimateOnScroll>
      </div>
    </section>

    {/* Stats Bar */}
    <section className="py-10 border-b border-border">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <AnimateOnScroll key={s.label} delay={i * 100} className="text-center">
              <div className="font-heading text-3xl md:text-4xl font-extrabold text-primary">{s.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>

    {/* Our Story */}
    <section className="py-14 md:py-20">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <AnimateOnScroll>
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Hindwell Elevators was founded in 2019 in Bhubaneswar, Odisha, with a clear purpose — to make safe, reliable, and affordable elevator solutions accessible to everyone across Eastern India.
                </p>
                <p>
                  What began as a small team of 5 passionate technicians has grown into a full-service elevator company with <strong className="text-foreground">250+ successful installations</strong>, two regional offices, and a reputation built on trust, quality, and on-time delivery.
                </p>
                <p>
                  Today, we serve residential buildings, hospitals, commercial complexes, and private villas across <strong className="text-foreground">6 states</strong> — Odisha, Assam, Meghalaya, Tripura, Manipur, and Arunachal Pradesh. Our certified engineers and technicians bring decades of combined experience to every project.
                </p>
              </div>
              <div className="mt-6">
                <Link to="/quote">
                  <Button className="bg-gradient-primary text-primary-foreground">Get Free Quote</Button>
                </Link>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={150}>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card rounded-xl p-5 shadow-card border border-border text-center">
                <Wrench className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="font-heading font-bold text-foreground">Full-Service</div>
                <p className="text-xs text-muted-foreground mt-1">Installation to AMC</p>
              </div>
              <div className="bg-card rounded-xl p-5 shadow-card border border-border text-center">
                <Shield className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="font-heading font-bold text-foreground">ISI Certified</div>
                <p className="text-xs text-muted-foreground mt-1">Safety compliant</p>
              </div>
              <div className="bg-card rounded-xl p-5 shadow-card border border-border text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="font-heading font-bold text-foreground">200+ Clients</div>
                <p className="text-xs text-muted-foreground mt-1">Trusted across India</p>
              </div>
              <div className="bg-card rounded-xl p-5 shadow-card border border-border text-center">
                <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="font-heading font-bold text-foreground">98% Satisfaction</div>
                <p className="text-xs text-muted-foreground mt-1">Customer rating</p>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>

    {/* Core Values */}
    <section className="py-14 md:py-20 bg-secondary">
      <div className="container">
        <AnimateOnScroll className="text-center mb-12">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">Our Core Values</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">The principles that guide every project we undertake</p>
        </AnimateOnScroll>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <AnimateOnScroll key={v.title} delay={i * 100}>
              <div className="bg-card rounded-xl p-6 shadow-card border border-border text-center h-full">
                <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>

    {/* Journey / Timeline */}
    <section className="py-14 md:py-20">
      <div className="container max-w-3xl">
        <AnimateOnScroll className="text-center mb-12">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">Our Journey</h2>
          <p className="text-muted-foreground">Key milestones in our growth story</p>
        </AnimateOnScroll>
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-px" />
          {milestones.map((m, i) => (
            <AnimateOnScroll key={m.year} delay={i * 100}>
              <div className={`relative flex items-start gap-6 mb-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                <div className="hidden md:block md:w-1/2" />
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary border-2 border-card -translate-x-1/2 mt-1.5 z-10" />
                <div className="pl-10 md:pl-0 md:w-1/2">
                  <div className={`bg-card rounded-xl p-5 shadow-card border border-border ${i % 2 === 0 ? "md:ml-8" : "md:mr-8"}`}>
                    <div className="text-xs font-bold text-primary mb-1">{m.year}</div>
                    <h3 className="font-heading font-semibold text-foreground mb-1">{m.title}</h3>
                    <p className="text-sm text-muted-foreground">{m.desc}</p>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>

    {/* States We Serve */}
    <section className="py-14 md:py-20 bg-secondary">
      <div className="container max-w-2xl">
        <AnimateOnScroll className="text-center mb-8">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">States We Serve</h2>
        </AnimateOnScroll>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {["Odisha", "Assam", "Meghalaya", "Tripura", "Manipur", "Arunachal Pradesh"].map((state, i) => (
            <AnimateOnScroll key={state} delay={i * 80}>
              <div className="flex items-center gap-2 bg-card rounded-lg p-3 shadow-card border border-border">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                <span className="text-sm font-medium text-foreground">{state}</span>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>

    <CTASection />
  </Layout>
);

export default About;


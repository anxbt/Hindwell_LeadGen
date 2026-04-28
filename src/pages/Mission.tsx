// import { Link } from "react-router-dom";
// import { CheckCircle2, ChevronRight, Phone, ArrowUpRight, Target, Eye, ShieldCheck, HeartHandshake, Zap, Building2, Scale } from "lucide-react";
// import Layout from "@/components/Layout";
// import AnimateOnScroll from "@/components/AnimateOnScroll";

// const Mission = () => {
//   return (
//     <Layout>
//       {/* Hero Section */}
//       <section className="bg-secondary pt-8 pb-16 md:pt-12 md:pb-24 overflow-hidden relative">
//         <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
//         <div className="container relative z-10 text-center">
//           <AnimateOnScroll>
//             <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-light border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider mb-5">
//               <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
//               Our Purpose
//             </div>
//             <h1 className="font-heading text-3xl md:text-5xl font-extrabold text-foreground mb-4 leading-tight">
//               Mission & Vision
//             </h1>
//             <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
//               What drives us every day — our purpose, our direction, and our promise to every customer.
//             </p>
//           </AnimateOnScroll>
//         </div>
//       </section>

//       {/* Mission & Vision Split */}
//       <section className="py-16 md:py-24 relative">
//         <div className="container">
//           <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
//             {/* Our Mission */}
//             <AnimateOnScroll>
//               <div className="bg-card border border-border shadow-soft rounded-2xl p-8 h-full flex flex-col relative overflow-hidden group hover:border-primary/30 transition-colors">
//                 <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
//                 <div className="w-14 h-14 bg-primary-light text-primary rounded-xl flex items-center justify-center mb-6">
//                   <Target className="w-7 h-7" />
//                 </div>
//                 <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Our Mission</h2>
//                 <p className="text-muted-foreground leading-relaxed mb-6">
//                   To provide safe, reliable, and affordable elevator solutions that improve the quality of life for people across Eastern India. We are committed to delivering world-class vertical transportation systems with the highest standards of engineering, safety, and customer service.
//                 </p>
//                 <div className="mt-auto space-y-3">
//                   {[
//                     "Make elevator access available to every residential and commercial building in our service regions",
//                     "Maintain zero-compromise safety standards across all installations and services",
//                     "Deliver cost-effective solutions without sacrificing quality or longevity"
//                   ].map((item, i) => (
//                     <div key={i} className="flex gap-3">
//                       <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5">
//                         <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
//                       </div>
//                       <p className="text-sm text-muted-foreground">{item}</p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </AnimateOnScroll>

//             {/* Our Vision */}
//             <AnimateOnScroll delay={100}>
//               <div className="bg-card border border-border shadow-soft rounded-2xl p-8 h-full flex flex-col relative overflow-hidden group hover:border-primary/30 transition-colors">
//                 <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
//                 <div className="w-14 h-14 bg-primary-light text-primary rounded-xl flex items-center justify-center mb-6">
//                   <Eye className="w-7 h-7" />
//                 </div>
//                 <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Our Vision</h2>
//                 <p className="text-muted-foreground leading-relaxed mb-6">
//                   To become the most trusted and preferred elevator company in Eastern India — known for innovation, reliability, and an unwavering commitment to customer satisfaction.
//                 </p>
//                 <div className="mt-auto space-y-3">
//                   {[
//                     "Expand our presence to every district in Odisha and all North East states by 2030",
//                     "Pioneer smart elevator technology adoption in the region with IoT-enabled monitoring",
//                     "Achieve 1,000+ installations and a 99% customer satisfaction rate by 2028"
//                   ].map((item, i) => (
//                     <div key={i} className="flex gap-3">
//                       <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-0.5">
//                         <ArrowUpRight className="w-3.5 h-3.5 text-blue-600" />
//                       </div>
//                       <p className="text-sm text-muted-foreground">{item}</p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </AnimateOnScroll>
//           </div>
//         </div>
//       </section>

//       {/* Our Commitments */}
//       <section className="bg-muted/30 py-16 md:py-24 border-y border-border">
//         <div className="container">
//           <div className="text-center max-w-2xl mx-auto mb-12">
//             <h2 className="font-heading text-3xl font-bold text-foreground mb-4">Our Commitments</h2>
//             <p className="text-muted-foreground">The principles that shape every decision we make and every project we build.</p>
//           </div>

//           <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             <AnimateOnScroll delay={0}>
//               <div className="bg-card p-6 rounded-2xl shadow-card border border-border/50 text-center hover:-translate-y-1 transition-all duration-300">
//                 <div className="w-12 h-12 bg-primary-light text-primary rounded-xl flex items-center justify-center mx-auto mb-4">
//                   <HeartHandshake className="w-6 h-6" />
//                 </div>
//                 <h3 className="font-heading font-semibold text-lg mb-2">Customer-Centric Approach</h3>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   We listen, understand, and deliver tailored elevator solutions that exceed expectations at every touchpoint.
//                 </p>
//               </div>
//             </AnimateOnScroll>

//             <AnimateOnScroll delay={100}>
//               <div className="bg-card p-6 rounded-2xl shadow-card border border-border/50 text-center hover:-translate-y-1 transition-all duration-300">
//                 <div className="w-12 h-12 bg-primary-light text-primary rounded-xl flex items-center justify-center mx-auto mb-4">
//                   <Zap className="w-6 h-6" />
//                 </div>
//                 <h3 className="font-heading font-semibold text-lg mb-2">Innovation & Technology</h3>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   Continuous adoption of latest elevator technologies including energy-efficient drives, IoT-enabled monitoring, and smart safety systems.
//                 </p>
//               </div>
//             </AnimateOnScroll>

//             <AnimateOnScroll delay={200}>
//               <div className="bg-card p-6 rounded-2xl shadow-card border border-border/50 text-center hover:-translate-y-1 transition-all duration-300">
//                 <div className="w-12 h-12 bg-primary-light text-primary rounded-xl flex items-center justify-center mx-auto mb-4">
//                   <Building2 className="w-6 h-6" />
//                 </div>
//                 <h3 className="font-heading font-semibold text-lg mb-2">Regional Impact</h3>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   Committed to building modern vertical transportation infrastructure across Odisha & North East India, bridging the gap in under-served markets.
//                 </p>
//               </div>
//             </AnimateOnScroll>

//             <AnimateOnScroll delay={300}>
//               <div className="bg-card p-6 rounded-2xl shadow-card border border-border/50 text-center hover:-translate-y-1 transition-all duration-300">
//                 <div className="w-12 h-12 bg-primary-light text-primary rounded-xl flex items-center justify-center mx-auto mb-4">
//                   <Scale className="w-6 h-6" />
//                 </div>
//                 <h3 className="font-heading font-semibold text-lg mb-2">Integrity & Transparency</h3>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   Honest pricing, clear timelines, and open communication — no hidden costs or surprises at any stage of the project.
//                 </p>
//               </div>
//             </AnimateOnScroll>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-16 md:py-24">
//         <div className="container">
//           <div className="bg-gradient-primary rounded-3xl p-8 md:p-12 text-center text-primary-foreground relative overflow-hidden shadow-2xl">
//             <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
//             <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 rounded-full bg-black/10 blur-3xl" />
            
//             <div className="relative z-10">
//               <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Partner With Us</h2>
//               <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8 text-lg font-medium">
//                 Whether you are a homeowner, builder, hospital administrator, or business owner — we are here to deliver the perfect elevator solution for you.
//               </p>
              
//               <div className="flex flex-col sm:flex-row gap-4 justify-center">
//                 <Link to="/quote">
//                   <button className="w-full sm:w-auto h-12 px-8 bg-white text-primary font-semibold rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 border border-white">
//                     Request Free Quote <ChevronRight className="w-4 h-4 text-primary shrink-0" />
//                   </button>
//                 </Link>
//                 <Link to="/about">
//                   <button className="w-full sm:w-auto h-12 px-8 bg-transparent text-white font-semibold rounded-lg border-2 border-white/30 hover:border-white/60 hover:bg-white/10 transition-all flex items-center justify-center gap-2">
//                     Learn About Us
//                   </button>
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//     </Layout>
//   );
// };

// export default Mission;





import { Target, Eye, Heart, Lightbulb, Globe, Handshake, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import CTASection from "@/components/CTASection";

const commitments = [
  { icon: Heart, title: "Customer-Centric Approach", desc: "We listen, understand, and deliver tailored elevator solutions that exceed expectations at every touchpoint." },
  { icon: Lightbulb, title: "Innovation & Technology", desc: "Continuous adoption of latest elevator technologies including energy-efficient drives, IoT-enabled monitoring, and smart safety systems." },
  { icon: Globe, title: "Regional Impact", desc: "Committed to building modern vertical transportation infrastructure across Odisha & North East India, bridging the gap in under-served markets." },
  { icon: Handshake, title: "Integrity & Transparency", desc: "Honest pricing, clear timelines, and open communication — no hidden costs or surprises at any stage of the project." },
];

const MissionVision = () => (
  <Layout>
    {/* Hero */}
    <section className="bg-secondary pt-8 pb-10 md:pt-12 md:pb-14">
      <div className="container text-center max-w-3xl mx-auto">
        <AnimateOnScroll>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            Mission & Vision
          </h1>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            What drives us every day — our purpose, our direction, and our promise to every customer.
          </p>
        </AnimateOnScroll>
      </div>
    </section>

    {/* Mission & Vision Cards */}
    <section className="py-14 md:py-20">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <AnimateOnScroll>
            <div className="bg-card rounded-2xl p-8 md:p-10 shadow-card border border-border h-full relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-primary" />
              <div className="w-14 h-14 rounded-xl bg-primary-light flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To provide <strong className="text-foreground">safe, reliable, and affordable elevator solutions</strong> that improve the quality of life for people across Eastern India. We are committed to delivering world-class vertical transportation systems with the highest standards of engineering, safety, and customer service.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <ArrowRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Make elevator access available to every residential and commercial building in our service regions</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <ArrowRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Maintain zero-compromise safety standards across all installations and services</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <ArrowRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Deliver cost-effective solutions without sacrificing quality or longevity</span>
                </li>
              </ul>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={150}>
            <div className="bg-card rounded-2xl p-8 md:p-10 shadow-card border border-border h-full relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-primary" />
              <div className="w-14 h-14 rounded-xl bg-primary-light flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To become the <strong className="text-foreground">most trusted and preferred elevator company in Eastern India</strong> — known for innovation, reliability, and an unwavering commitment to customer satisfaction.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <ArrowRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Expand our presence to every district in Odisha and all North East states by 2030</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <ArrowRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Pioneer smart elevator technology adoption in the region with IoT-enabled monitoring</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <ArrowRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Achieve 1,000+ installations and a 99% customer satisfaction rate by 2028</span>
                </li>
              </ul>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>

    {/* Our Commitments */}
    <section className="py-14 md:py-20 bg-secondary">
      <div className="container">
        <AnimateOnScroll className="text-center mb-12">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">Our Commitments</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">The principles that shape every decision we make</p>
        </AnimateOnScroll>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {commitments.map((c, i) => (
            <AnimateOnScroll key={c.title} delay={i * 100}>
              <div className="bg-card rounded-xl p-6 shadow-card border border-border text-center h-full">
                <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center mx-auto mb-4">
                  <c.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{c.title}</h3>
                <p className="text-sm text-muted-foreground">{c.desc}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>



    <CTASection />
  </Layout>
);

export default MissionVision;

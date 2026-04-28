// import Layout from "@/components/Layout";
// import AnimateOnScroll from "@/components/AnimateOnScroll";
// import { Link } from "react-router-dom";
// import { MapPin, Phone, PhoneCall, Mail, Clock, MessageCircle, FileText } from "lucide-react";

// const Contact = () => {
//   return (
//     <Layout>
//       {/* Hero Header */}
//       <div className="bg-secondary pt-8 pb-16 md:pt-12 md:pb-24 border-b border-border">
//         <div className="container max-w-4xl text-center">
//           <AnimateOnScroll>
//             <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">Contact Us</h1>
//             <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
//               Get in touch with our team for any enquiries, service requests, or support.
//             </p>
//           </AnimateOnScroll>
//         </div>
//       </div>

//       <section className="py-16 md:py-24 bg-background">
//         <div className="container max-w-6xl">
//           <div className="grid lg:grid-cols-2 gap-8 md:gap-12">

//             {/* Odisha Office */}
//             <AnimateOnScroll>
//               <div className="bg-card rounded-2xl border border-border shadow-soft p-8 h-full">
//                 <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-sm tracking-wider uppercase mb-6">
//                   Headquarters
//                 </div>
//                 <h2 className="font-heading text-2xl font-bold text-foreground mb-8">Odisha Office</h2>

//                 <div className="space-y-6">
//                   <div className="flex items-start gap-4">
//                     <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
//                       <MapPin className="w-5 h-5 text-primary" />
//                     </div>
//                     <div>
//                       <p className="font-medium text-foreground mb-1">Address</p>
//                       <p className="text-muted-foreground leading-relaxed">Plot No. 235/4729, Lane No. 4, Jaydev Vihar, BBSR, Khorda, Odisha, 751012</p>
//                     </div>
//                   </div>

//                   <div className="flex items-start gap-4">
//                     <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
//                       <Phone className="w-5 h-5 text-primary" />
//                     </div>
//                     <div>
//                       <p className="font-medium text-foreground mb-1">Call Us</p>
//                       <div className="flex flex-col gap-1 text-muted-foreground">
//                         <a href="tel:+917008201055" className="hover:text-primary transition-colors">+91 70082 01055</a>
//                         <a href="tel:+917377201055" className="hover:text-primary transition-colors">+91 73772 01055</a>
//                         <a href="tel:06744514209" className="flex items-center gap-1.5 hover:text-primary transition-colors mt-1"><PhoneCall className="w-3.5 h-3.5" /> 0674-4514209</a>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex items-start gap-4">
//                     <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
//                       <Mail className="w-5 h-5 text-primary" />
//                     </div>
//                     <div>
//                       <p className="font-medium text-foreground mb-1">Email</p>
//                       <a href="mailto:info@hindwellelevators.com" className="text-muted-foreground hover:text-primary transition-colors">info@hindwellelevators.com</a>
//                     </div>
//                   </div>

//                   <div className="flex items-start gap-4">
//                     <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
//                       <Clock className="w-5 h-5 text-primary" />
//                     </div>
//                     <div>
//                       <p className="font-medium text-foreground mb-1">Working Hours</p>
//                       <p className="text-muted-foreground">Mon–Sat: 10:00 AM to 7:00 PM</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </AnimateOnScroll>

//             {/* North East Office */}
//             <AnimateOnScroll delay={200}>
//               <div className="bg-card rounded-2xl border border-border shadow-soft p-8 h-full">
//                 <div className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent font-bold text-sm tracking-wider uppercase mb-6">
//                   Regional Office
//                 </div>
//                 <h2 className="font-heading text-2xl font-bold text-foreground mb-8">North East Office</h2>

//                 <div className="space-y-6">
//                   <div className="flex items-start gap-4">
//                     <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
//                       <MapPin className="w-5 h-5 text-primary" />
//                     </div>
//                     <div>
//                       <p className="font-medium text-foreground mb-1">Address</p>
//                       <p className="text-muted-foreground leading-relaxed">House No. 09, Sankar Dev Path, Padumbari, Jalokbadi, Guwahati, Assam, 781014</p>
//                     </div>
//                   </div>

//                   <div className="flex items-start gap-4">
//                     <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
//                       <Phone className="w-5 h-5 text-primary" />
//                     </div>
//                     <div>
//                       <p className="font-medium text-foreground mb-1">Call Us</p>
//                       <div className="flex flex-col gap-1 text-muted-foreground">
//                         <a href="tel:+917008201055" className="hover:text-primary transition-colors">+91 70082 01055</a>
//                         <a href="tel:+917377201055" className="hover:text-primary transition-colors">+91 73772 01055</a>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex items-start gap-4">
//                     <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
//                       <Mail className="w-5 h-5 text-primary" />
//                     </div>
//                     <div>
//                       <p className="font-medium text-foreground mb-1">Email</p>
//                       <a href="mailto:northeast@hindwellelevators.com" className="text-muted-foreground hover:text-primary transition-colors">northeast@hindwellelevators.com</a>
//                     </div>
//                   </div>

//                   <div className="flex items-start gap-4">
//                     <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
//                       <Clock className="w-5 h-5 text-primary" />
//                     </div>
//                     <div>
//                       <p className="font-medium text-foreground mb-1">Working Hours</p>
//                       <p className="text-muted-foreground">Mon–Sat: 10:00 AM to 7:00 PM</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </AnimateOnScroll>

//           </div>

//           {/* Quick Actions */}
//           <AnimateOnScroll delay={300} className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
//             <a 
//               href="https://wa.me/917377201055?text=Hi%2C%20I%20am%20interested%20in%20your%20elevator%20services.%20Please%20share%20details." 
//               target="_blank" 
//               rel="noopener noreferrer"
//               className="inline-flex items-center justify-center gap-2 h-14 px-8 rounded-full bg-[#25D366] text-white font-semibold hover:-translate-y-1 transition-transform shadow-soft text-lg"
//             >
//               <MessageCircle className="w-5 h-5" />
//               WhatsApp Us
//             </a>

//             <Link 
//               to="/quote" 
//               className="inline-flex items-center justify-center gap-2 h-14 px-8 rounded-full bg-primary text-primary-foreground font-semibold hover:-translate-y-1 transition-transform shadow-soft text-lg"
//             >
//               <FileText className="w-5 h-5" />
//               Request Free Quote
//             </Link>
//           </AnimateOnScroll>
//         </div>
//       </section>
//     </Layout>
//   );
// };

// export default Contact;


import { Phone, Mail, MapPin, PhoneCall, Clock, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const Contact = () => (
  <Layout>
    <section className="bg-secondary py-12 md:py-16">
      <div className="container text-center">
        <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-foreground mb-3">Contact Us</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">Get in touch with our team for any enquiries, service requests, or support.</p>
      </div>
    </section>

    <section className="py-12 md:py-16">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <AnimateOnScroll>
            <div className="bg-card rounded-xl p-6 shadow-card border border-border space-y-5">
              <h2 className="font-heading text-xl font-bold text-foreground">Odisha Office</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Plot No. 235/4729, Lane No. 4, Jaydev Vihar, Bhubaneswar, Khorda, Odisha, 751012</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>
                    <a href="tel:+917008201055" className="hover:text-primary transition-colors">+91 70082 01055</a>{" / "}
                    <a href="tel:+917377201055" className="hover:text-primary transition-colors">+91 73772 01055</a>
                  </span>
                </div>
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <PhoneCall className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <a href="tel:06744514209" className="hover:text-primary transition-colors">0674-4514209</a>
                </div>
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <a href="mailto:info@hindwellelevators.com" className="hover:text-primary transition-colors">info@hindwellelevators.com</a>
                    <a href="mailto:sales@hindwellelevators.com" className="hover:text-primary transition-colors">sales@hindwellelevators.com</a>
                    <a href="mailto:service@hindwellelevators.com" className="hover:text-primary transition-colors">service@hindwellelevators.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Mon–Sat: 10:00 AM to 7:00 PM</span>
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={100}>
            <div className="bg-card rounded-xl p-6 shadow-card border border-border space-y-5">
              <h2 className="font-heading text-xl font-bold text-foreground">North East Office</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>House No. 09, Sankar Dev Path, Padumbari, Jalokbadi, Guwahati, Assam, 781014</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>
                    <a href="tel:+917008201055" className="hover:text-primary transition-colors">+91 70082 01055</a>{" / "}
                    <a href="tel:+917377201055" className="hover:text-primary transition-colors">+91 73772 01055</a>
                  </span>
                </div>
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <PhoneCall className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <a href="tel:06744514209" className="hover:text-primary transition-colors">0674-4514209</a>
                </div>
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <a href="mailto:info@hindwellelevators.com" className="hover:text-primary transition-colors">info@hindwellelevators.com</a>
                    <a href="mailto:sales@hindwellelevators.com" className="hover:text-primary transition-colors">sales@hindwellelevators.com</a>
                    <a href="mailto:service@hindwellelevators.com" className="hover:text-primary transition-colors">service@hindwellelevators.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Mon–Sat: 10:00 AM to 7:00 PM</span>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>

        <AnimateOnScroll delay={200} className="text-center mt-10">
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="https://wa.me/917377201055" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-[#25D366] hover:bg-[#20BE5A] text-white gap-2 border-0 shadow-sm">
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </Button>
            </a>
            <Link to="/quote">
              <Button size="lg" variant="outline" className="gap-2">
                Request Free Quote
              </Button>
            </Link>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  </Layout>
);

export default Contact;

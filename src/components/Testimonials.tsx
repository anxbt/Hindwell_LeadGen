import { useRef, useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const testimonials = [
  {
    name: "Rajesh Patel",
    role: "Apartment Complex Owner, Bhubaneswar",
    text: "Hindwell Elevators installed 3 lifts in our residential complex. The quality is outstanding and the team completed the project ahead of schedule. Highly recommended!",
    rating: 5,
  },
  {
    name: "Dr. Meena Sharma",
    role: "Hospital Administrator, Guwahati",
    text: "We needed a reliable stretcher lift for our hospital. Hindwell delivered a smooth, safe, and noise-free elevator that our staff and patients trust every day.",
    rating: 5,
  },
  {
    name: "Amit Gogoi",
    role: "Commercial Building Developer, Assam",
    text: "From site survey to final handover, the entire process was seamless. Their team is professional, punctual, and the lift quality is top-notch for our office building.",
    rating: 5,
  },
  {
    name: "Sunita Devi",
    role: "Homeowner, Bhubaneswar",
    text: "We installed a home elevator for my elderly parents. It has transformed their daily life. The installation was quick and the team was very respectful of our home.",
    rating: 5,
  },
  {
    name: "Priya Bora",
    role: "Hotel Owner, Meghalaya",
    text: "Our guests love the new elevator. Hindwell's team understood our requirements perfectly and delivered a premium lift that matches the aesthetics of our hotel.",
    rating: 5,
  },
  {
    name: "Suresh Mohanty",
    role: "Builder & Developer, Odisha",
    text: "We've partnered with Hindwell for over 5 years now. Their AMC service is excellent — zero breakdowns and always on time for scheduled maintenance.",
    rating: 5,
  },
];

const Testimonials = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPressed, setIsPressed] = useState(false);
  const animationRef = useRef<number>();
  const scrollSpeedRef = useRef(0.5);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const animate = () => {
      if (!isPressed && el) {
        el.scrollLeft += scrollSpeedRef.current;
        // Reset to start for infinite loop
        if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 1) {
          el.scrollLeft = 0;
        }
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPressed]);

  return (
    <section className="py-16 md:py-20 bg-secondary">
      <div className="container">
        <AnimateOnScroll className="text-center mb-12">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Trusted by homeowners, hospitals, and businesses across Odisha & North East India
          </p>
        </AnimateOnScroll>
      </div>
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto px-4 md:px-8 pb-2 cursor-grab active:cursor-grabbing"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => setIsPressed(false)}
        onTouchStart={() => setIsPressed(true)}
        onTouchEnd={() => setIsPressed(false)}
      >
        <style>{`div::-webkit-scrollbar { display: none; }`}</style>
        {[...testimonials, ...testimonials].map((t, i) => (
          <div
            key={i}
            className="bg-card rounded-xl p-6 shadow-card border border-border flex flex-col min-w-[300px] max-w-[340px] shrink-0 select-none"
          >
            <Quote className="w-8 h-8 text-primary/20 mb-3" />
            <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">
              "{t.text}"
            </p>
            <div className="flex items-center gap-1 mb-3">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} className="w-4 h-4 fill-primary text-primary" />
              ))}
            </div>
            <div>
              <div className="font-heading font-semibold text-sm text-foreground">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.role}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;

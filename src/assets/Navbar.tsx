import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const serviceLinks = [
  { label: "Lift Installation", href: "/services/installation" },
  { label: "Lift Repair", href: "/services/repair" },
  { label: "Lift Modernization", href: "/services/modernization" },
  { label: "AMC Maintenance", href: "/services/amc" },
];

const industryLinks = [
  { label: "Residential Lifts", href: "/industries/residential" },
  { label: "Hospital Lifts", href: "/industries/hospital" },
  { label: "Commercial Lifts", href: "/industries/commercial" },
  { label: "Home Elevators", href: "/industries/home-elevators" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Mission & Vision", href: "/mission-vision" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
    setIndustriesOpen(false);
    setCompanyOpen(false);
  }, [location]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-card/95 backdrop-blur-md shadow-soft" : "bg-card/80 backdrop-blur-sm"}`}>
      <nav className="container flex items-center justify-between h-16 md:h-18">
        <Link to="/" className="flex items-center gap-2 font-heading font-bold text-xl text-primary">
          <img src="/favicon.png" alt="Hindwell Elevators" className="w-8 h-8" />
          <span>Hindwell Elevators</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Home</Link>

          <div className="relative group">
            <button className="flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
              Company <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="bg-card rounded-lg shadow-elevated border border-border p-2 min-w-[200px]">
                {companyLinks.map((link) => (
                  <Link key={link.href} to={link.href} className="block px-3 py-2 text-sm rounded-md hover:bg-primary-light text-foreground/80 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="relative group">
            <button className="flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
              Services <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="bg-card rounded-lg shadow-elevated border border-border p-2 min-w-[200px]">
                {serviceLinks.map((link) => (
                  <Link key={link.href} to={link.href} className="block px-3 py-2 text-sm rounded-md hover:bg-primary-light text-foreground/80 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="relative group">
            <button className="flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
              Industries <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="bg-card rounded-lg shadow-elevated border border-border p-2 min-w-[200px]">
                {industryLinks.map((link) => (
                  <Link key={link.href} to={link.href} className="block px-3 py-2 text-sm rounded-md hover:bg-primary-light text-foreground/80 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link to="/gallery" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Gallery</Link>
          <Link to="/quote" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Get Quote</Link>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:+919876543210">
            <Button variant="outline" size="sm" className="gap-2">
              <Phone className="w-4 h-4" /> Call Now
            </Button>
          </a>
          <Link to="/quote">
            <Button size="sm" className="bg-gradient-primary text-primary-foreground">Get Free Quote</Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 text-foreground">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-card border-t border-border animate-fade-in-up">
          <div className="container py-4 space-y-2">
            <Link to="/" className="block py-2 text-sm font-medium text-foreground/80">Home</Link>

            <div>
              <button onClick={() => setCompanyOpen(!companyOpen)} className="flex items-center justify-between w-full py-2 text-sm font-medium text-foreground/80">
                Company <ChevronDown className={`w-4 h-4 transition-transform ${companyOpen ? "rotate-180" : ""}`} />
              </button>
              {companyOpen && (
                <div className="pl-4 space-y-1">
                  {companyLinks.map((link) => (
                    <Link key={link.href} to={link.href} className="block py-1.5 text-sm text-muted-foreground hover:text-primary">{link.label}</Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button onClick={() => setServicesOpen(!servicesOpen)} className="flex items-center justify-between w-full py-2 text-sm font-medium text-foreground/80">
                Services <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>
              {servicesOpen && (
                <div className="pl-4 space-y-1">
                  {serviceLinks.map((link) => (
                    <Link key={link.href} to={link.href} className="block py-1.5 text-sm text-muted-foreground hover:text-primary">{link.label}</Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button onClick={() => setIndustriesOpen(!industriesOpen)} className="flex items-center justify-between w-full py-2 text-sm font-medium text-foreground/80">
                Industries <ChevronDown className={`w-4 h-4 transition-transform ${industriesOpen ? "rotate-180" : ""}`} />
              </button>
              {industriesOpen && (
                <div className="pl-4 space-y-1">
                  {industryLinks.map((link) => (
                    <Link key={link.href} to={link.href} className="block py-1.5 text-sm text-muted-foreground hover:text-primary">{link.label}</Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/gallery" className="block py-2 text-sm font-medium text-foreground/80">Gallery</Link>
            <Link to="/quote" className="block py-2 text-sm font-medium text-foreground/80">Get Quote</Link>

            <div className="flex gap-2 pt-2">
              <a href="tel:+919876543210" className="flex-1">
                <Button variant="outline" size="sm" className="w-full gap-2"><Phone className="w-4 h-4" /> Call</Button>
              </a>
              <Link to="/quote" className="flex-1">
                <Button size="sm" className="w-full bg-gradient-primary text-primary-foreground">Free Quote</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

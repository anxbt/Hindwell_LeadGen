import { Link } from "react-router-dom";
import { Phone, PhoneCall, Mail, MapPin, Clock } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground relative">
    <div className="container pt-12 pb-6 md:pt-16 md:pb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h3 className="font-heading font-bold text-lg mb-4">Hindwell Elevators</h3>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            Trusted elevator company providing professional lift installation, repair, modernization & maintenance services across Odisha & North East India.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4">Our Services</h4>
          <ul className="space-y-2">
            <li><Link to="/services/installation" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">Lift Installation</Link></li>
            <li><Link to="/services/repair" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">Lift Repair</Link></li>
            <li><Link to="/services/modernization" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">Lift Modernization</Link></li>
            <li><Link to="/services/amc" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">AMC Maintenance</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4">Odisha Office</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-2 text-sm text-primary-foreground/70">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
              <span>Plot No. 235/4729, Lane No. 4, Jaydev Vihar, Bhubaneswar, Khorda, Odisha, 751012</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-primary-foreground/70">
              <Phone className="w-4 h-4 mt-0.5 shrink-0" />
              <div className="flex flex-wrap gap-1 leading-tight mt-0.5">
                <a href="tel:+917008201055" className="hover:text-primary transition-colors">+91 70082 01055</a>
                <span>/</span>
                <a href="tel:+917377201055" className="hover:text-primary transition-colors">+91 73772 01055</a>
              </div>
            </li>
            <li className="flex items-start gap-2 text-sm text-primary-foreground/70">
              <PhoneCall className="w-4 h-4 mt-0.5 shrink-0" />
              <a href="tel:06744514209" className="hover:text-primary transition-colors mt-0.5">0674-4514209</a>
            </li>
            <li className="flex items-start gap-2 text-sm text-primary-foreground/70">
              <Mail className="w-4 h-4 mt-0.5 shrink-0" />
              <div className="flex flex-col gap-1">
                <a href="mailto:info@hindwellelevators.com" className="hover:text-primary transition-colors">info@hindwellelevators.com</a>
                <a href="mailto:sales@hindwellelevators.com" className="hover:text-primary transition-colors">sales@hindwellelevators.com</a>
                <a href="mailto:service@hindwellelevators.com" className="hover:text-primary transition-colors">service@hindwellelevators.com</a>
              </div>
            </li>
            <li className="flex items-start gap-2 text-sm text-primary-foreground/70">
              <Clock className="w-4 h-4 mt-0.5 shrink-0" />
              <span>Mon–Sat: 10:00 AM to 7:00 PM</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4">North East Office</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-2 text-sm text-primary-foreground/70">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
              <span>House No. 09, Sankar Dev Path, Padumbari, Jalokbadi, Guwahati, Assam, 781014</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-primary-foreground/70">
              <Phone className="w-4 h-4 mt-0.5 shrink-0" />
              <div className="flex flex-wrap gap-1 leading-tight mt-0.5">
                <a href="tel:+917008201055" className="hover:text-primary transition-colors">+91 70082 01055</a>
                <span>/</span>
                <a href="tel:+917377201055" className="hover:text-primary transition-colors">+91 73772 01055</a>
              </div>
            </li>
            <li className="flex items-start gap-2 text-sm text-primary-foreground/70">
              <PhoneCall className="w-4 h-4 mt-0.5 shrink-0" />
              <a href="tel:06744514209" className="hover:text-primary transition-colors mt-0.5">0674-4514209</a>
            </li>
            <li className="flex items-start gap-2 text-sm text-primary-foreground/70">
              <Mail className="w-4 h-4 mt-0.5 shrink-0" />
              <div className="flex flex-col gap-1">
                <a href="mailto:info@hindwellelevators.com" className="hover:text-primary transition-colors">info@hindwellelevators.com</a>
                <a href="mailto:sales@hindwellelevators.com" className="hover:text-primary transition-colors">sales@hindwellelevators.com</a>
                <a href="mailto:service@hindwellelevators.com" className="hover:text-primary transition-colors">service@hindwellelevators.com</a>
              </div>
            </li>
            <li className="flex items-start gap-2 text-sm text-primary-foreground/70">
              <Clock className="w-4 h-4 mt-0.5 shrink-0" />
              <span>Mon–Sat: 10:00 AM to 7:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
        <div className="flex flex-wrap justify-center md:justify-start gap-3 text-xs text-primary-foreground/50 items-center">
          <Link to="/quote" className="hover:text-primary transition-colors font-semibold text-primary">Get Quote</Link>
          <span className="text-primary-foreground/30">|</span>
          <Link to="/gallery" className="hover:text-primary transition-colors">Gallery</Link>
          <span className="text-primary-foreground/30">|</span>
          <Link to="/about" className="hover:text-primary transition-colors">About</Link>
          <span className="text-primary-foreground/30">|</span>
          <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
          <span className="text-primary-foreground/30">|</span>
          <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <span className="text-primary-foreground/30">|</span>
          <Link to="/terms-conditions" className="hover:text-primary transition-colors">Terms</Link>
        </div>
        <p className="text-xs text-primary-foreground/50 md:text-right">© {new Date().getFullYear()} Hindwell Elevators. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;

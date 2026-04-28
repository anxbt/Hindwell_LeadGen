import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Installation from "./pages/services/Installation";
import Repair from "./pages/services/Repair";
import Modernization from "./pages/services/Modernization";
import AMC from "./pages/services/AMC";
import Residential from "./pages/industries/Residential";
import HospitalLifts from "./pages/industries/Hospital";
import Commercial from "./pages/industries/Commercial";
import HomeElevators from "./pages/industries/HomeElevators";
import Gallery from "./pages/Gallery";
import Quote from "./pages/Quote";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import About from "./pages/About";
import Mission from "./pages/Mission";
import Contact from "./pages/Contact";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

// Fires fbq PageView on every client-side route change
// The initial PageView on first load is handled by index.html
const MetaPixel = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (typeof (window as any).fbq === "function") {
      (window as any).fbq("track", "PageView");
    }
  }, [pathname]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <MetaPixel />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services/installation" element={<Installation />} />
          <Route path="/services/repair" element={<Repair />} />
          <Route path="/services/modernization" element={<Modernization />} />
          <Route path="/services/amc" element={<AMC />} />
          <Route path="/industries/residential" element={<Residential />} />
          <Route path="/industries/hospital" element={<HospitalLifts />} />
          <Route path="/industries/commercial" element={<Commercial />} />
          <Route path="/industries/home-elevators" element={<HomeElevators />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/quote" element={<Quote />} />
          <Route path="/privacy-policy" element={<Privacy />} />
          <Route path="/terms-conditions" element={<Terms />} />
          <Route path="/about" element={<About />} />
          <Route path="/mission-vision" element={<Mission />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

// import { useState, useEffect, useRef } from "react";
// import { MapPin, X, Phone, PhoneCall, Mail } from "lucide-react";
// import AnimateOnScroll from "@/components/AnimateOnScroll";
// import India from "@react-map/india";

// interface OfficeInfo {
//   officeName: string;
//   address: string;
//   phones: string[];
//   telephone?: string;
//   emails: string[];
// }

// const offices: Record<string, OfficeInfo> = {
//   odisha: {
//     officeName: "Odisha Office (Head Office)",
//     address: "Plot No. 235/4729, Lane No. 4, Jaydev Vihar, BBSR, Khorda, Odisha, 751012",
//     phones: ["+91 70082 01055", "+91 73772 01055"],
//     telephone: "0674-4514209",
//     emails: ["info@hindwellelevators.com", "sales@hindwellelevators.com"],
//   },
//   northeast: {
//     officeName: "North East Office (Guwahati)",
//     address: "House No. 09, Sankar Dev Path, Padumbari, Jalokbadi, Guwahati, Assam, 781014",
//     phones: ["+91 70082 01055", "+91 73772 01055"],
//     emails: ["service@hindwellelevators.com", "info@hindwellelevators.com"],
//   },
// };

// const stateToOffice: Record<string, string> = {
//   Odisha: "odisha",
//   "Arunachal Pradesh": "northeast",
//   Assam: "northeast",
//   Manipur: "northeast",
//   Meghalaya: "northeast",
//   Tripura: "northeast",
// };

// const serviceStateColors = Object.keys(stateToOffice).reduce(
//   (acc, state) => ({ ...acc, [state]: "#1d4ed8" }),
//   {} as Record<string, string>
// );

// const IndiaServiceMap = () => {
//   const [selectedState, setSelectedState] = useState<string | null>(null);
//   const [popupAnchor, setPopupAnchor] = useState<{ vpX: number; vpY: number } | null>(null);
//   const [mapSize, setMapSize] = useState(460);
//   const mapContainerRef = useRef<HTMLDivElement>(null);
//   const popupRef = useRef<HTMLDivElement>(null);
//   // mousedown fires before onSelect — store viewport coords here
//   const pendingPos = useRef<{ vpX: number; vpY: number } | null>(null);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 500) setMapSize(window.innerWidth - 48);
//       else if (window.innerWidth < 768) setMapSize(Math.min(window.innerWidth - 48, 420));
//       else setMapSize(520);
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   // Close popup when clicking anything outside it
//   useEffect(() => {
//     if (!selectedState) return;
//     const handler = (e: MouseEvent | TouchEvent) => {
//       if (popupRef.current && !popupRef.current.contains(e.target as Node)) {
//         setSelectedState(null);
//         setPopupAnchor(null);
//       }
//     };
//     const timer = setTimeout(() => {
//       document.addEventListener("mousedown", handler);
//       document.addEventListener("touchstart", handler);
//     }, 80);
//     return () => {
//       clearTimeout(timer);
//       document.removeEventListener("mousedown", handler);
//       document.removeEventListener("touchstart", handler);
//     };
//   }, [selectedState]);

//   const close = () => { setSelectedState(null); setPopupAnchor(null); };

//   const isServiceState = selectedState ? !!stateToOffice[selectedState] : false;
//   const office = selectedState && isServiceState ? offices[stateToOffice[selectedState]] : null;

//   // Compute fixed-position values for the popup
//   const getPopupStyle = () => {
//     if (!popupAnchor) return null;
//     const isMobile = window.innerWidth < 640;
//     // On mobile use almost full width; on desktop cap at 320px
//     const W = isMobile ? window.innerWidth - 32 : Math.min(320, window.innerWidth - 32);
//     const { vpX, vpY } = popupAnchor;
//     // Clamp horizontal so popup never exits screen
//     const left = Math.max(W / 2 + 16, Math.min(window.innerWidth - W / 2 - 16, vpX));
//     // Safe vertical range: below navbar (70px) and above bottom (20px)
//     const NAVBAR_H = 70;
//     const showAbove = vpY - 14 > NAVBAR_H + (isMobile ? 260 : 300);
//     const top = showAbove
//       ? Math.max(NAVBAR_H, vpY - 14)      // above click point, never above navbar
//       : Math.min(window.innerHeight - 20, vpY + 14); // below click point, never past bottom
//     return { left, top, W, showAbove, isMobile };
//   };

//   const ps = getPopupStyle();

//   return (
//     <section className="py-16 md:py-20">
//       <div className="container">
//         <AnimateOnScroll className="text-center mb-10">
//           <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">Our Service Areas</h2>
//           <p className="text-muted-foreground">Searching for "lift installation near me"? We are just one call away.</p>
//           <p className="text-xs text-muted-foreground/70 mt-2">
//             Tap a <span className="text-primary font-semibold">highlighted state</span> on the map to see office details
//           </p>
//         </AnimateOnScroll>

//         <div className="flex justify-center">
//           {/* Capture mousedown to record viewport coords BEFORE onSelect fires */}
//           <div
//             ref={mapContainerRef}
//             className="relative inline-block"
//             style={{ width: mapSize }}
//             onMouseDown={(e) => { pendingPos.current = { vpX: e.clientX, vpY: e.clientY }; }}
//             onTouchStart={(e) => { pendingPos.current = { vpX: e.touches[0].clientX, vpY: e.touches[0].clientY }; }}
//           >
//             <India
//               type="select-single"
//               size={mapSize}
//               mapColor="#e2e8f0"
//               strokeColor="#94a3b8"
//               strokeWidth={1}
//               hoverColor="#93c5fd"
//               selectColor={selectedState && isServiceState ? "#1d4ed8" : "#94a3b8"}
//               cityColors={serviceStateColors}
//               hints={false}
//               onSelect={(state) => {
//                 if (state) {
//                   setSelectedState(state);
//                   // Use coords captured in mousedown
//                   setPopupAnchor(pendingPos.current);
//                 } else {
//                   close();
//                 }
//               }}
//             />
//           </div>
//         </div>
//       </div>

//       {/* Fixed-position popup — never overflows viewport */}
//       {selectedState && popupAnchor && ps && (
//         <div
//           ref={popupRef}
//           className="fixed z-[9999] pointer-events-auto"
//           style={{
//             left: `${ps.left}px`,
//             top: `${ps.top}px`,
//             width: `${ps.W}px`,
//             transform: ps.showAbove ? "translate(-50%, -100%)" : "translate(-50%, 0)",
//           }}
//         >
//           {/* Arrow ABOVE popup (pointing down toward state) */}
//           {ps.showAbove && (
//             <div className="flex justify-center">
//               <div className="w-0 h-0" style={{ borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderTop: "12px solid white", filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.1))" }} />
//             </div>
//           )}

//           {isServiceState && office ? (
//             <div
//               key={selectedState}
//               className="bg-white rounded-2xl shadow-2xl border border-gray-200 relative overflow-y-auto"
//               style={{
//                 animation: "popIn 0.2s ease-out",
//                 padding: ps.isMobile ? "14px" : "20px",
//                 maxHeight: ps.isMobile ? "60vh" : "80vh",
//               }}
//             >
//               <button onClick={(e) => { e.stopPropagation(); close(); }} className="absolute top-2 right-2 w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center hover:bg-red-100 hover:text-red-500 transition-colors z-10" aria-label="Close">
//                 <X className="w-4 h-4" />
//               </button>
//               <div className="flex items-start gap-2 mb-1">
//                 <MapPin className={`text-primary mt-0.5 shrink-0 ${ps.isMobile ? "w-4 h-4" : "w-5 h-5"}`} />
//                 <h3 className={`font-heading font-bold text-foreground leading-tight pr-8 ${ps.isMobile ? "text-base" : "text-lg"}`}>{selectedState}</h3>
//               </div>
//               <p className={`text-primary font-semibold mb-2 ml-6 ${ps.isMobile ? "text-xs" : "text-sm"}`}>{office.officeName}</p>
//               <p className={`text-muted-foreground leading-relaxed mb-3 ml-6 ${ps.isMobile ? "text-xs" : "text-sm"}`}>{office.address}</p>
//               <div className={`space-y-1.5 ml-6 ${ps.isMobile ? "text-xs" : "text-sm"}`}>
//                 {office.phones.map((phone, i) => (
//                   <a key={i} href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
//                     <Phone className={`text-primary shrink-0 ${ps.isMobile ? "w-3 h-3" : "w-4 h-4"}`} />{phone}
//                   </a>
//                 ))}
//                 {office.telephone && (
//                   <a href={`tel:${office.telephone.replace(/\s|-/g, "")}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
//                     <PhoneCall className={`text-primary shrink-0 ${ps.isMobile ? "w-3 h-3" : "w-4 h-4"}`} />{office.telephone}
//                   </a>
//                 )}
//                 {office.emails.map((email, i) => (
//                   <a key={i} href={`mailto:${email}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
//                     <Mail className={`text-primary shrink-0 ${ps.isMobile ? "w-3 h-3" : "w-4 h-4"}`} />{email}
//                   </a>
//                 ))}
//               </div>
//             </div>
//           ) : (
//             <div key={selectedState} className="bg-white rounded-xl shadow-lg border border-gray-200 px-4 py-2.5 flex items-center gap-2 whitespace-nowrap relative" style={{ animation: "popIn 0.15s ease-out" }}>
//               <button onClick={(e) => { e.stopPropagation(); close(); }} className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center hover:bg-red-100 hover:text-red-500 transition-colors" aria-label="Close">
//                 <X className="w-3 h-3" />
//               </button>
//               <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
//               <span className="font-heading font-semibold text-sm text-foreground">{selectedState}</span>
//             </div>
//           )}

//           {/* Arrow BELOW popup (pointing up toward state) */}
//           {!ps.showAbove && (
//             <div className="flex justify-center">
//               <div className="w-0 h-0" style={{ borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderBottom: "12px solid white", filter: "drop-shadow(0 -2px 2px rgba(0,0,0,0.08))" }} />
//             </div>
//           )}
//         </div>
//       )}

//       <style>{`
//         @keyframes popIn {
//           from { opacity: 0; transform: scale(0.95) translateY(6px); }
//           to   { opacity: 1; transform: scale(1) translateY(0); }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default IndiaServiceMap;



import { useState, useCallback, useRef, useEffect } from "react";
import { MapPin, Phone, Mail, PhoneCall, X } from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { statePaths } from "@/data/indiaStatePaths";

interface OfficeInfo {
  label: string;
  address: string;
  phones: string[];
  telephone: string;
  emails: string[];
}

const offices: Record<string, OfficeInfo> = {
  odisha: {
    label: "Odisha Office (Head Office)",
    address: "Plot No. 235/4729, Lane No. 4, Jaydev Vihar, Bhubaneswar, Khorda, Odisha, 751012",
    phones: ["+91 70082 01055", "+91 73772 01055"],
    telephone: "0674-4514209",
    emails: ["info@hindwellelevators.com", "sales@hindwellelevators.com", "service@hindwellelevators.com"],
  },
  northeast: {
    label: "North East Office (Guwahati)",
    address: "House No. 09, Sankar Dev Path, Padumbari, Jalokbadi, Guwahati, Assam, 781014",
    phones: ["+91 70082 01055", "+91 73772 01055"],
    telephone: "0674-4514209",
    emails: ["info@hindwellelevators.com", "sales@hindwellelevators.com", "service@hindwellelevators.com"],
  },
};

const serviceStates: Record<string, string> = {
  "Odisha": "odisha",
  "Arunachal Pradesh": "northeast",
  "Assam": "northeast",
  "Manipur": "northeast",
  "Meghalaya": "northeast",
  "Tripura": "northeast",
};

const IndiaServiceMap = () => {
  const [activeState, setActiveState] = useState<string | null>(null);
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0, globalX: 0 });
  const [activePos, setActivePos] = useState({ x: 0, y: 0, globalX: 0 });
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const isServiceState = (state: string) => state in serviceStates;

  // Get center of a state path's bounding box in container-relative pixels
  const getStateCenterPos = useCallback((stateEl: SVGPathElement) => {
    if (!svgRef.current || !containerRef.current) return { x: 0, y: 0, globalX: 0 };
    const svgRect = svgRef.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    const bbox = stateEl.getBBox();

    // Convert SVG coords to screen coords
    const viewBox = svgRef.current.viewBox.baseVal;
    const scaleX = svgRect.width / viewBox.width;
    const scaleY = svgRect.height / viewBox.height;

    const cx = bbox.x + bbox.width / 2;
    const cy = bbox.y + bbox.height / 2;

    return {
      x: (cx * scaleX) + (svgRect.left - containerRect.left),
      y: (cy * scaleY) + (svgRect.top - containerRect.top),
      globalX: (cx * scaleX) + svgRect.left,
    };
  }, []);

  const handleClick = useCallback((state: string, e: React.MouseEvent) => {
    if (!isServiceState(state)) return;
    const pathEl = e.currentTarget as SVGPathElement;
    const pos = getStateCenterPos(pathEl);
    setActivePos(pos);
    setActiveState(prev => prev === state ? null : state);
  }, [getStateCenterPos]);

  const handleMouseMove = useCallback((state: string, e: React.MouseEvent) => {
    setHoveredState(state);
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      setHoverPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, globalX: e.clientX });
    }
  }, []);

  const closePopup = useCallback(() => {
    setActiveState(null);
  }, []);

  // Close popup on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (activeState && containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setActiveState(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [activeState]);

  const office = activeState ? offices[serviceStates[activeState]] : null;

  return (
    <section className="py-16 md:py-20">
      <div className="container">
        <AnimateOnScroll className="text-center mb-10">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">
            Our Service Areas
          </h2>
          <p className="text-muted-foreground">
            Searching for "lift installation near me"? We are just one call away across Eastern & North East India.
          </p>
        </AnimateOnScroll>

        <div className="flex justify-center flex-col items-center max-w-6xl mx-auto">
          {/* Map */}
          <AnimateOnScroll className="w-full">
            <div className="relative" ref={containerRef}>
              <svg
                ref={svgRef}
                viewBox="0 0 612 696"
                className="w-full max-w-lg mx-auto"
                style={{ filter: "drop-shadow(0 4px 12px hsl(var(--primary) / 0.08))" }}
              >
                {Object.entries(statePaths).map(([state, d]) => {
                  const served = isServiceState(state);
                  const isHovered = hoveredState === state;
                  const isActive = activeState === state;

                  let fill = "#e2e8f0";
                  if (served) {
                    fill = isActive
                      ? "hsl(var(--primary))"
                      : isHovered
                        ? "hsl(var(--primary) / 0.55)"
                        : "hsl(var(--primary) / 0.18)";
                  } else if (isHovered) {
                    fill = "#cbd5e1";
                  }

                  return (
                    <path
                      key={state}
                      d={d}
                      fill={fill}
                      stroke={served ? "hsl(var(--primary))" : "#94a3b8"}
                      strokeWidth={served ? 1.6 : 0.8}
                      className="cursor-pointer transition-all duration-200"
                      onMouseEnter={(e) => handleMouseMove(state, e)}
                      onMouseMove={(e) => handleMouseMove(state, e)}
                      onMouseLeave={() => setHoveredState(null)}
                      onClick={(e) => handleClick(state, e)}
                    />
                  );
                })}
              </svg>

              {/* Hover tooltip - follows cursor, shows state name only */}
              {hoveredState && !activeState && (() => {
                 let shiftX = 0;
                 if (typeof window !== 'undefined') {
                    const tooltipW = 140; // rough width estimation
                    const halfW = tooltipW / 2;
                    if (hoverPos.globalX < halfW + 16) {
                       shiftX = (halfW + 16) - hoverPos.globalX;
                    } else if (hoverPos.globalX > window.innerWidth - halfW - 16) {
                       shiftX = (window.innerWidth - halfW - 16) - hoverPos.globalX;
                    }
                 }
                 return (
                  <div
                    className="absolute z-30 pointer-events-none transition-transform duration-75"
                    style={{
                      left: `${hoverPos.x}px`,
                      top: `${hoverPos.y - 8}px`,
                      transform: `translate(calc(-50% + ${shiftX}px), -100%)`,
                    }}
                  >
                    <div className="bg-card border border-border rounded-lg shadow-card px-3 py-1.5 whitespace-nowrap flex items-center gap-2">
                       <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                       <span className="font-heading font-semibold text-xs text-foreground mt-0.5">
                         {hoveredState}
                       </span>
                       {isServiceState(hoveredState) && (
                         <span className="text-[10px] text-primary font-medium ml-1 mt-0.5">• We Serve</span>
                       )}
                    </div>
                  </div>
                 );
              })()}

              {/* Active state popup - anchored to state center with pointer */}
              {activeState && office && (() => {
                  let shiftX = 0;
                  if (typeof window !== 'undefined') {
                    const popupWidth = 288; // w-72 approx = 288px
                    const halfWidth = popupWidth / 2;
                    const padding = 20; // gap from edges of screen
                    if (activePos.globalX < halfWidth + padding) {
                      shiftX = (halfWidth + padding) - activePos.globalX;
                    } else if (activePos.globalX > window.innerWidth - halfWidth - padding) {
                      shiftX = (window.innerWidth - halfWidth - padding) - activePos.globalX;
                    }
                  }

                  return (
                    <div
                      className="absolute z-40 pointer-events-auto flex flex-col items-center"
                      style={{
                        left: `${activePos.x}px`,
                        top: `${activePos.y - 12}px`,
                        transform: "translate(-50%, -100%)",
                      }}
                    >
                      <div 
                        className="bg-card border border-primary/30 rounded-xl shadow-elevated p-4 w-72 max-w-[calc(100vw-32px)] relative"
                        style={{ transform: `translateX(${shiftX}px)` }}
                      >
                    {/* Close button */}
                    <button
                      onClick={closePopup}
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-muted hover:bg-destructive/10 flex items-center justify-center transition-colors"
                    >
                      <X className="w-3.5 h-3.5 text-muted-foreground hover:text-destructive" />
                    </button>

                    <div className="flex items-center gap-2 mb-2 pr-6">
                      <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <MapPin className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <div>
                        <span className="font-heading font-semibold text-sm text-foreground block leading-tight">
                          {activeState}
                        </span>
                        <span className="text-[10px] text-primary font-medium">{office.label}</span>
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                      {office.address}
                    </p>

                    <div className="text-xs text-muted-foreground space-y-2.5">
                      <div className="flex items-start gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                        <div className="flex flex-wrap gap-1 leading-tight pt-[1px]">
                          {office.phones.map((p, i) => (
                            <span key={i}>
                              <a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-primary transition-colors">{p}</a>
                              {i < office.phones.length - 1 && <span className="mx-1 text-primary/40">/</span>}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <PhoneCall className="w-3.5 h-3.5 text-primary shrink-0" />
                        <a href={`tel:${office.telephone.replace(/\s|-/g, "")}`} className="hover:text-primary transition-colors pt-[1px]">
                          {office.telephone}
                        </a>
                      </div>
                      <div className="flex items-start gap-1.5 pt-0.5">
                        <Mail className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                        <div className="flex flex-col gap-1 pt-[1px]">
                          {office.emails.map((em, i) => (
                            <a key={i} href={`mailto:${em}`} className="break-all hover:text-primary transition-colors inline-block">{em}</a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Pointer arrow pointing down to state */}
                  <div
                    className="w-3 h-3 rotate-45 bg-card border-r border-b border-primary/30 -mt-1.5 relative z-10"
                  />
                </div>
              );})()}

              {/* Legend */}
              <div className="flex items-center justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: "hsl(var(--primary) / 0.2)", border: "1px solid hsl(var(--primary))" }} />
                  <span className="text-xs text-muted-foreground">Service Areas</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-muted border border-border" />
                  <span className="text-xs text-muted-foreground">Other States</span>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default IndiaServiceMap;

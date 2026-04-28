import { useState, useRef, useEffect } from "react";
import { Phone, PhoneCall, Mail, MapPin, Clock, ShieldCheck, Loader2, ShieldAlert, Star, CheckCircle2, Award, Shield, BadgeCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Layout from "@/components/Layout";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { useToast } from "@/hooks/use-toast";
import { auth, RecaptchaVerifier, signInWithPhoneNumber } from "@/lib/firebase";
import type { ConfirmationResult } from "firebase/auth";
import quoteElevatorImg from "@/assets/quote-elevator.jpg";
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbxiS1ze-l_QU6lt8bVrySF8FVDtc5XOs02gr81UvIomWygC-y_Jy2Vm1aotA8FPWp4/exec";

const Quote = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: "", phone: "", email: "", city: "",
    service: "", buildingType: "", floors: "", message: "",
  });
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const cleanPhone = form.phone.replace(/\D/g, "");
  const isValidPhone = cleanPhone.length === 10;
  
  const isFormValid = 
    form.name.trim() !== "" &&
    isValidPhone &&
    form.city.trim() !== "" &&
    form.service !== "" &&
    form.buildingType !== "" &&
    privacyAccepted;

  // OTP state
  const [otpStep, setOtpStep] = useState<"form" | "otp" | "verified">("form");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [confirmResult, setConfirmResult] = useState<ConfirmationResult | null>(null);
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const recaptchaRef = useRef<HTMLDivElement>(null);

  // Countdown timer for resend
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  // -------- Send OTP --------
  const handleSendOtp = async () => {
    const phoneNum = form.phone.trim();
    if (!phoneNum || phoneNum.replace(/\D/g, "").length < 10) {
      toast({ title: "Invalid number", description: "Please enter a valid 10-digit mobile number.", variant: "destructive" });
      return;
    }

    setSending(true);
    try {
      // Always clear old reCAPTCHA before creating new one
      if ((window as any).recaptchaVerifier) {
        try { (window as any).recaptchaVerifier.clear(); } catch { }
        (window as any).recaptchaVerifier = null;
      }
      // Reset the container div to avoid "already rendered" error
      const container = recaptchaRef.current!;
      container.innerHTML = "";

      (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, container, {
        size: "invisible",
      });
      const verifier = (window as any).recaptchaVerifier;
      const formattedPhone = phoneNum.startsWith("+") ? phoneNum : `+91${phoneNum.replace(/\D/g, "")}`;
      const result = await signInWithPhoneNumber(auth, formattedPhone, verifier);
      setConfirmResult(result);
      setOtpStep("otp");
      setCountdown(30);
      toast({ title: "OTP Sent!", description: `A 6-digit code has been sent to ${formattedPhone}` });
    } catch (err: any) {
      console.error("OTP Send Error:", err);
      if ((window as any).recaptchaVerifier) {
        try { (window as any).recaptchaVerifier.clear(); } catch { }
        (window as any).recaptchaVerifier = null;
      }
      toast({ title: "Failed to send OTP", description: err.message || "Please try again.", variant: "destructive" });
    } finally {
      setSending(false);
    }
  };

  // -------- Verify OTP --------
  const handleVerifyOtp = async () => {
    const code = otp.join("");
    if (code.length !== 6) {
      toast({ title: "Enter full OTP", description: "Please enter all 6 digits.", variant: "destructive" });
      return;
    }
    setVerifying(true);
    try {
      await confirmResult!.confirm(code);
      setOtpStep("verified");
      toast({ title: "Mobile Verified! ✅", description: "Your number has been verified successfully." });
    } catch {
      toast({ title: "Invalid OTP", description: "The code you entered is incorrect. Please try again.", variant: "destructive" });
    } finally {
      setVerifying(false);
    }
  };

  // -------- OTP input handlers --------
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const newOtp = [...otp];
    text.split("").forEach((d, i) => { newOtp[i] = d; });
    setOtp(newOtp);
    otpRefs.current[Math.min(text.length, 5)]?.focus();
  };

  // -------- Submit to Google Sheet --------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast({ title: "Required fields", description: "Please fill in your name and mobile number.", variant: "destructive" });
      return;
    }

    if (cleanPhone.length !== 10) {
      toast({ title: "Invalid phone number", description: "Please enter exactly 10 digits for your mobile number.", variant: "destructive" });
      return;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (form.email && !emailRegex.test(form.email.trim())) {
      toast({ title: "Invalid email", description: "Please enter a valid email address.", variant: "destructive" });
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name: form.name,
        phone: form.phone,
        email: form.email,
        city: form.city,
        service: form.service,
        buildingType: form.buildingType,
        floors: form.floors,
        message: form.message,
        // verified: otpStep === "verified",
      };

      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(payload),
      });

      toast({ title: "Quote Request Submitted! 🎉", description: "Our team will contact you within 30 minutes." });
      setForm({ name: "", phone: "", email: "", city: "", service: "", buildingType: "", floors: "", message: "" });
      setPrivacyAccepted(false);
      setOtpStep("form");
      setOtp(["", "", "", "", "", ""]);
      setConfirmResult(null);
    } catch (err: any) {
      console.error("Submit error:", err);
      toast({ title: "Submission failed", description: "Please try again or contact us directly.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <section className="bg-secondary pt-8 pb-8 md:pt-12 md:pb-12">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-primary/10 backdrop-blur-md border border-primary/20 shadow-sm text-primary text-sm font-semibold px-4 py-2 rounded-full">
                <BadgeCheck className="w-4 h-4" /> Trusted Elevator Experts Since 2019
              </div>
              <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground leading-tight">
                Get Your Free Lift Quote in <span className="text-primary">Just 30 Minutes</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Looking for safe, certified and affordable elevator solutions for your home, building or hospital? Share your requirements and our certified engineers will respond with a transparent, no-obligation quote — fast.
              </p>
              
              <ul className="space-y-3 pt-2">
                {[
                  "Free site inspection by certified engineers",
                  "Transparent pricing — no hidden charges",
                  "ISO-compliant safety standards & genuine parts",
                  "200+ happy customers across Odisha & North East India"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                    <span className="text-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="flex flex-wrap items-center gap-6 mt-6">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-primary fill-primary" />
                  <div className="flex items-baseline gap-1.5">
                    <div className="font-bold text-foreground leading-none">4.7/5</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Customer Rating</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                  <div className="flex items-baseline gap-1.5">
                    <div className="font-bold text-foreground leading-none">100%</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Safety Certified</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <div className="flex items-baseline gap-1.5">
                    <div className="font-bold text-foreground leading-none">30 Min</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Response</div>
                  </div>
                </div>
              </div>
              

            </div>

            {/* Right Content */}
            <div className="relative rounded-2xl overflow-hidden shadow-elevated border border-border bg-card max-w-sm mx-auto lg:max-w-md lg:ml-auto">
              <img
                src={quoteElevatorImg}
                alt="Modern stainless steel passenger elevator interior in an upscale Indian residential building"
                width={832}
                height={1024}
                className="w-full h-auto object-cover aspect-[4/5]"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-card/95 backdrop-blur-sm rounded-xl p-3 border border-border shadow-card">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-foreground">Certified & Insured Engineers</div>
                    <div className="text-xs text-muted-foreground">Trained as per Indian elevator safety codes</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          

        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Form */}
            <div className="lg:col-span-3">
              <AnimateOnScroll>
                <form onSubmit={handleSubmit} className="bg-card rounded-xl p-6 md:p-8 shadow-card border border-border space-y-5">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-2">Request a Free Quote</h2>

                  {/* Row 1: Name + Mobile */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Full Name *</label>
                      <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Enter your name" required />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Mobile Number *</label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-medium">
                            +91
                          </span>
                          <Input
                            type="tel"
                            value={form.phone}
                            maxLength={10}
                            onChange={(e) => {
                              const val = e.target.value.replace(/\D/g, "");
                              setForm({ ...form, phone: val });
                            }}
                            placeholder="Enter 10-digit number"
                            required
                            pattern="\d{10}"
                            title="Please enter exactly 10 digits"
                            className="pl-10"
                          />
                        </div>
                        {/* {otpStep === "form" && (
                          <Button
                            type="button"
                            onClick={handleSendOtp}
                            disabled={sending || !form.phone.trim()}
                            className="shrink-0 bg-gradient-primary text-primary-foreground text-xs px-3"
                            size="sm"
                          >
                            {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Verify"}
                          </Button>
                        )}
                        {otpStep === "verified" && (
                          <div className="shrink-0 flex items-center gap-1 text-green-600 text-xs font-semibold px-2">
                            <ShieldCheck className="w-4 h-4" /> Verified
                          </div>
                        )} */}
                      </div>
                      {/* Soft prompt below mobile field */}
                      {/* {otpStep !== "verified" && (
                        <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1">
                          <ShieldAlert className="w-3 h-3" />
                          Please verify your number so we can call you back and confirm the correct number was entered.
                        </p>
                      )} */}
                    </div>
                  </div>

                  {/* OTP Input Row */}
                  {/* {otpStep === "otp" && (
                    <div className="bg-primary-light border border-primary/20 rounded-xl p-5 space-y-4 animate-fade-in-up">
                      <div className="text-center">
                        <p className="text-sm font-semibold text-foreground">Enter the 6-digit OTP sent to your mobile</p>
                        <p className="text-xs text-muted-foreground mt-1">Didn't receive it? {countdown > 0 ? `Resend in ${countdown}s` : (
                          <button type="button" onClick={handleSendOtp} className="text-primary font-medium hover:underline">Resend OTP</button>
                        )}</p>
                      </div>
                      <div className="flex justify-center gap-2">
                        {otp.map((digit, i) => (
                          <input
                            key={i}
                            ref={(el) => { otpRefs.current[i] = el; }}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleOtpChange(i, e.target.value)}
                            onKeyDown={(e) => handleOtpKeyDown(i, e)}
                            onPaste={i === 0 ? handleOtpPaste : undefined}
                            className="w-11 h-12 text-center text-lg font-bold border-2 border-border rounded-lg bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                          />
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => { setOtpStep("form"); setOtp(["", "", "", "", "", ""]); }}
                          className="flex-1"
                        >
                          Cancel
                        </Button>
                        <Button
                          type="button"
                          onClick={handleVerifyOtp}
                          disabled={verifying || otp.join("").length !== 6}
                          className="flex-1 bg-gradient-primary text-primary-foreground"
                        >
                          {verifying ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Verifying...</> : "Verify OTP"}
                        </Button>
                      </div>
                    </div>
                  )} */}

                  {/* Row 2: Email + City */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Email</label>
                      <Input 
                        type="email" 
                        value={form.email} 
                        onChange={(e) => setForm({ ...form, email: e.target.value })} 
                        placeholder="Enter your email" 
                        pattern="^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$"
                        title="Please enter a valid email address."
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">City / Location *</label>
                      <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Enter your city" required />
                    </div>
                  </div>

                  {/* Row 3: Dropdowns */}
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Service *</label>
                      <Select required value={form.service} onValueChange={(val) => setForm({ ...form, service: val })}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Lift Installation">Lift Installation</SelectItem>
                          <SelectItem value="Lift Repair">Lift Repair</SelectItem>
                          <SelectItem value="Lift Modernization">Lift Modernization</SelectItem>
                          <SelectItem value="AMC Maintenance">AMC Maintenance</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Building Type *</label>
                      <Select required value={form.buildingType} onValueChange={(val) => setForm({ ...form, buildingType: val })}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Building type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Residential">Residential</SelectItem>
                          <SelectItem value="Commercial">Commercial</SelectItem>
                          <SelectItem value="Hospital">Hospital</SelectItem>
                          <SelectItem value="Home/Villa">Home/Villa</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Floors</label>
                      <Select value={form.floors} onValueChange={(val) => setForm({ ...form, floors: val })}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="No. of floors" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="G+1">G+1</SelectItem>
                          <SelectItem value="G+2">G+2</SelectItem>
                          <SelectItem value="G+3">G+3</SelectItem>
                          <SelectItem value="G+4">G+4</SelectItem>
                          <SelectItem value="G+5">G+5</SelectItem>
                          <SelectItem value="More than G+5">More than G+5</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Additional Details */}
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Additional Details</label>
                    <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your requirements or any additional details..." rows={4} />
                  </div>

                  {/* Privacy Policy Checkbox */}
                  <div className="flex items-start gap-3">
                    <input 
                      type="checkbox" 
                      id="privacyCheck" 
                      required
                      checked={privacyAccepted}
                      onChange={(e) => setPrivacyAccepted(e.target.checked)}
                      className="mt-1 w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer shrink-0"
                    />
                    <label htmlFor="privacyCheck" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                      I agree to the <Link to="/privacy-policy" target="_blank" className="text-primary hover:underline font-medium">Privacy Policy</Link> and allow Hindwell Elevators to contact me regarding my request. *
                    </label>
                  </div>

                  {/* Submit — always enabled */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-primary text-primary-foreground transition-opacity"
                    disabled={submitting || !isFormValid}
                  >
                    {submitting ? (
                      <span className="flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</span>
                    ) : (
                      "Get Quote Request"
                    )}
                  </Button>
                </form>
              </AnimateOnScroll>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <AnimateOnScroll delay={100}>
                <div className="bg-card rounded-xl p-6 shadow-card border border-border">
                  <h3 className="font-heading font-semibold text-foreground mb-4">Reach Us Directly</h3>
                  <div className="space-y-4">
                    <a href="tel:+917008201055" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                      <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">Call Now</div>
                        <div>+91 70082 01055 / +91 73772 01055</div>
                      </div>
                    </a>
                    <a href="tel:06744514209" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                      <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center shrink-0">
                        <PhoneCall className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">Telephone</div>
                        <div>0674-4514209</div>
                      </div>
                    </a>
                    <a href="https://wa.me/917377201055" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                      <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center shrink-0">
                        <WhatsAppIcon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">WhatsApp Enquiry</div>
                        <div>Chat with us instantly</div>
                      </div>
                    </a>
                    <div className="flex items-start gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                      <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <div className="font-medium text-foreground mb-1">Email Us</div>
                        <a href="mailto:info@hindwellelevators.com" className="hover:text-primary transition-colors">info@hindwellelevators.com</a>
                        <a href="mailto:sales@hindwellelevators.com" className="hover:text-primary transition-colors">sales@hindwellelevators.com</a>
                        <a href="mailto:service@hindwellelevators.com" className="hover:text-primary transition-colors">service@hindwellelevators.com</a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-muted-foreground">
                      <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">Odisha Office</div>
                        <div>Plot No. 235/4729, Lane No. 4, Jaydev Vihar, Bhubaneswar, Khorda, Odisha, 751012</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-muted-foreground">
                      <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">North East Office</div>
                        <div>House No. 09, Sankar Dev Path, Padumbari, Jalokbadi, Guwahati, Assam, 781014</div>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll delay={200}>
                <div className="bg-primary-light rounded-xl p-6 border border-primary/10">
                  <div className="flex items-center gap-3 mb-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <h3 className="font-heading font-semibold text-primary">Quick Response</h3>
                  </div>
                  <p className="text-sm text-primary/80">We respond to all enquiries within 30 minutes during business hours. Get expert guidance and a free site inspection.</p>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Invisible reCAPTCHA container */}
      <div ref={recaptchaRef} id="recaptcha-container" />
    </Layout>
  );
};

export default Quote;

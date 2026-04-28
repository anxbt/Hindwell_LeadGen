import Layout from "@/components/Layout";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const Terms = () => {
  return (
    <Layout>
      <div className="bg-secondary pt-8 pb-16 md:pt-12 md:pb-24">
        <div className="container max-w-4xl">
          <AnimateOnScroll>
            <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">Terms & Conditions</h1>
            <p className="text-muted-foreground text-lg">Last updated: 8 April 2026</p>
          </AnimateOnScroll>
        </div>
      </div>

      <div className="container max-w-4xl py-12 md:py-16">
        <AnimateOnScroll delay={100}>
          <div className="prose prose-blue max-w-none text-muted-foreground">
            <div className="space-y-8">

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">1. Acceptance of Terms</h2>
                <p>
                  By accessing and using the Hindwell Elevators website ("Site"), you agree to be bound by these Terms & Conditions ("Terms"). If you do not agree with any part of these Terms, please do not use our Site.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">2. Services</h2>
                <p>
                  Hindwell Elevators provides elevator and lift installation, repair, modernization, and maintenance services across Odisha and North East India. The information on this Site is for general informational purposes and does not constitute a binding offer or contract.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">3. Quote Requests</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Submitting a quote request through our Site does not create a contractual obligation on either party.</li>
                  <li>All quotes provided are estimates and subject to change after a detailed site inspection.</li>
                  <li>Final pricing, terms, and scope of work will be outlined in a separate written agreement.</li>
                  <li>We reserve the right to decline any service request at our sole discretion.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">4. User Responsibilities</h2>
                <p className="mb-4">When using our Site, you agree to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide accurate and complete information in all forms and communications.</li>
                  <li>Not use the Site for any unlawful or fraudulent purpose.</li>
                  <li>Not attempt to interfere with the proper functioning of the Site.</li>
                  <li>Not impersonate any person or entity or misrepresent your affiliation.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">5. Intellectual Property</h2>
                <p>
                  All content on this Site — including text, graphics, logos, images, videos, and software — is the property of Hindwell Elevators or its licensors and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our prior written consent.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">6. Third-Party Links & Advertising</h2>
                <p>
                  Our Site may contain links to third-party websites or services, including advertising platforms such as Meta (Facebook/Instagram). We are not responsible for the content, privacy practices, or terms of any third-party sites. Your interaction with third-party services is governed by their respective terms and policies.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">7. Disclaimer of Warranties</h2>
                <p className="mb-4">The Site and its content are provided "as is" and "as available" without warranties of any kind, either express or implied. We do not warrant that:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>The Site will be uninterrupted, error-free, or secure.</li>
                  <li>The information on the Site is accurate, complete, or current.</li>
                  <li>Any defects will be corrected in a timely manner.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">8. Limitation of Liability</h2>
                <p>
                  To the maximum extent permitted by law, Hindwell Elevators shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Site, even if we have been advised of the possibility of such damages. Our total liability shall not exceed the amount paid by you, if any, for accessing the Site.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">9. Indemnification</h2>
                <p>
                  You agree to indemnify and hold harmless Hindwell Elevators, its directors, employees, and agents from any claims, damages, losses, or expenses arising from your use of the Site or violation of these Terms.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">10. Privacy</h2>
                <p>
                  Your use of the Site is also governed by our Privacy Policy, which explains how we collect, use, and protect your personal data.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">11. Governing Law</h2>
                <p>
                  These Terms are governed by and construed in accordance with the laws of India. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts in Bhubaneswar, Odisha.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">12. Modifications</h2>
                <p>
                  We reserve the right to update or modify these Terms at any time without prior notice. Changes will be effective immediately upon posting on this page. Your continued use of the Site constitutes acceptance of the revised Terms.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">13. Contact Us</h2>
                <p className="mb-4">For questions about these Terms, please contact us:</p>
                <ul className="space-y-2">
                  <li><strong>Email:</strong> <a href="mailto:info@hindwellelevators.com" className="text-primary hover:underline">info@hindwellelevators.com</a></li>
                  <li><strong>Phone:</strong> +91 70082 01055 / +91 73772 01055 / 0674-4514209</li>
                  <li><strong>Address:</strong> Plot No. 235/4729, Lane No. 4, Jaydev Vihar, Bhubaneswar, Khorda, Odisha, 751012</li>
                </ul>
              </section>

            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </Layout>
  );
};

export default Terms;

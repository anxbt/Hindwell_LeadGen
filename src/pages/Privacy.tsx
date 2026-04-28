import Layout from "@/components/Layout";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const Privacy = () => {
  return (
    <Layout>
      <div className="bg-secondary pt-8 pb-16 md:pt-12 md:pb-24">
        <div className="container max-w-4xl">
          <AnimateOnScroll>
            <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">Privacy Policy</h1>
            <p className="text-muted-foreground text-lg">Last updated: 8 April 2026</p>
          </AnimateOnScroll>
        </div>
      </div>

      <div className="container max-w-4xl py-12 md:py-16">
        <AnimateOnScroll delay={100}>
          <div className="prose prose-blue max-w-none text-muted-foreground">
            <div className="space-y-8">
              
              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">1. Introduction</h2>
                <p>
                  Hindwell Elevators ("we," "our," or "us") respects your privacy and is committed to protecting the personal data you share with us. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website hindwellelevators.com (the "Site") or interact with our advertisements on platforms such as Facebook and Instagram (collectively, "Services").
                </p>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">2. Information We Collect</h2>
                <p className="mb-4">We may collect the following categories of information:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Personal Information:</strong> Name, email address, phone number, city/location, and any additional details you provide when submitting a quote request or contacting us.</li>
                  <li><strong>Usage Data:</strong> IP address, browser type, operating system, pages visited, time spent on pages, referring URL, and other diagnostic data collected automatically.</li>
                  <li><strong>Cookies & Tracking Technologies:</strong> We use cookies, pixel tags (including the Meta/Facebook Pixel), and similar technologies to analyse traffic, personalise content, and measure the effectiveness of our advertising campaigns.</li>
                  <li><strong>Device Information:</strong> Device type, unique device identifiers, and mobile network information.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">3. How We Use Your Information</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>To process and respond to your quote requests and enquiries.</li>
                  <li>To communicate with you about our services, promotions, and updates.</li>
                  <li>To personalise your experience and deliver relevant content and advertisements.</li>
                  <li>To run and optimise advertising campaigns on Facebook, Instagram, and other platforms.</li>
                  <li>To analyse website usage and improve our Site and Services.</li>
                  <li>To comply with legal obligations and protect our rights.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">4. Facebook & Meta Advertising</h2>
                <p className="mb-4">We use the Meta (Facebook) Pixel and Conversions API to:</p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Measure the effectiveness of our Facebook and Instagram ad campaigns.</li>
                  <li>Create Custom Audiences for targeted advertising.</li>
                  <li>Build Lookalike Audiences to reach potential customers similar to our existing visitors.</li>
                  <li>Optimise ad delivery and conversion tracking.</li>
                </ul>
                <p>
                  Data shared with Meta is governed by Meta's Privacy Policy. You can manage your ad preferences through your Facebook account settings or opt out via the Digital Advertising Alliance.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">5. Sharing of Information</h2>
                <p className="mb-4">We do not sell your personal data. We may share information with:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Service Providers:</strong> Third-party vendors who assist us with website hosting, analytics, email delivery, and advertising (e.g., Meta, Google Analytics).</li>
                  <li><strong>Legal Compliance:</strong> When required by law, regulation, or legal process.</li>
                  <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">6. Data Retention</h2>
                <p>
                  We retain your personal information only as long as necessary to fulfil the purposes outlined in this policy, or as required by law. Quote request data is retained for a maximum of 24 months unless you request earlier deletion.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">7. Your Rights</h2>
                <p className="mb-4">Depending on your jurisdiction, you may have the right to:</p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Access, correct, or delete your personal data.</li>
                  <li>Withdraw consent for data processing at any time.</li>
                  <li>Object to or restrict certain processing activities.</li>
                  <li>Request data portability.</li>
                </ul>
                <p>
                  To exercise any of these rights, contact us at <a href="mailto:info@hindwellelevators.com" className="text-primary hover:underline">info@hindwellelevators.com</a>.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">8. Cookies</h2>
                <p>
                  Our Site uses cookies to enhance your browsing experience. You can control cookie preferences through your browser settings. Disabling cookies may limit certain features of the Site.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">9. Security</h2>
                <p>
                  We implement industry-standard security measures including SSL encryption, secure servers, and access controls to protect your personal data. However, no method of electronic transmission or storage is 100% secure.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">10. Children's Privacy</h2>
                <p>
                  Our Services are not directed to individuals under the age of 18. We do not knowingly collect personal data from children.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">11. Changes to This Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated "Last updated" date. We encourage you to review this page periodically.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-heading font-semibold text-foreground mb-3">12. Contact Us</h2>
                <p className="mb-4">If you have questions about this Privacy Policy, please contact us:</p>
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

export default Privacy;

export default function TermsOfServicePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-[var(--color-shadow-grey-50)]">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="heading-lg mb-4">Terms of Service</h1>
            <p className="text-[var(--color-shadow-grey-500)]">Last Updated: January 2025</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto prose prose-lg">
            <div className="space-y-8">
              {/* Introduction */}
              <div>
                <h2 className="heading-md mb-4">1. Introduction</h2>
                <p className="text-[var(--color-shadow-grey-600)]">
                  Welcome to Rahdel Digital Solutions. By accessing or using our website rahdel.lk ("the Site"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use the Site.
                </p>
              </div>

              {/* Use of the Website */}
              <div>
                <h2 className="heading-md mb-4">2. Use of the Website</h2>
                <p className="text-[var(--color-shadow-grey-600)] mb-4">
                  You may use our website for lawful purposes only. You agree not to:
                </p>
                <ul className="list-disc list-inside text-[var(--color-shadow-grey-600)] space-y-2">
                  <li>Use the Site in any way that violates applicable laws or regulations</li>
                  <li>Attempt to gain unauthorized access to any part of the Site</li>
                  <li>Interfere with or disrupt the Site or its servers</li>
                  <li>Transmit any malicious code or harmful content</li>
                  <li>Collect information about other users without their consent</li>
                </ul>
              </div>

              {/* Intellectual Property */}
              <div>
                <h2 className="heading-md mb-4">3. Intellectual Property</h2>
                <p className="text-[var(--color-shadow-grey-600)] mb-4">
                  All content on this website, including text, graphics, logos, images, and software, is the property of Rahdel Digital Solutions or its content suppliers and is protected by intellectual property laws.
                </p>
                <p className="text-[var(--color-shadow-grey-600)]">
                  You may not reproduce, distribute, modify, or create derivative works from any content on this Site without our prior written permission.
                </p>
              </div>

              {/* Services */}
              <div>
                <h2 className="heading-md mb-4">4. Services</h2>
                <p className="text-[var(--color-shadow-grey-600)] mb-4">
                  The services described on this website are for informational purposes. Actual services are subject to separate agreements between Rahdel Digital Solutions and clients.
                </p>
                <p className="text-[var(--color-shadow-grey-600)]">
                  We reserve the right to modify, suspend, or discontinue any service at any time without notice.
                </p>
              </div>

              {/* Disclaimer of Warranties */}
              <div>
                <h2 className="heading-md mb-4">5. Disclaimer of Warranties</h2>
                <p className="text-[var(--color-shadow-grey-600)]">
                  The Site is provided "as is" and "as available" without warranties of any kind, either express or implied. We do not warrant that the Site will be uninterrupted, error-free, or free of viruses or other harmful components.
                </p>
              </div>

              {/* Limitation of Liability */}
              <div>
                <h2 className="heading-md mb-4">6. Limitation of Liability</h2>
                <p className="text-[var(--color-shadow-grey-600)]">
                  To the fullest extent permitted by law, Rahdel Digital Solutions shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Site or services.
                </p>
              </div>

              {/* Indemnification */}
              <div>
                <h2 className="heading-md mb-4">7. Indemnification</h2>
                <p className="text-[var(--color-shadow-grey-600)]">
                  You agree to indemnify and hold harmless Rahdel Digital Solutions, its officers, directors, employees, and agents from any claims, damages, or expenses arising from your use of the Site or violation of these Terms.
                </p>
              </div>

              {/* Third-Party Links */}
              <div>
                <h2 className="heading-md mb-4">8. Third-Party Links</h2>
                <p className="text-[var(--color-shadow-grey-600)]">
                  Our Site may contain links to third-party websites. We are not responsible for the content or practices of these websites. Accessing them is at your own risk.
                </p>
              </div>

              {/* Changes to Terms */}
              <div>
                <h2 className="heading-md mb-4">9. Changes to Terms</h2>
                <p className="text-[var(--color-shadow-grey-600)]">
                  We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting. Your continued use of the Site after changes constitutes acceptance of the modified Terms.
                </p>
              </div>

              {/* Governing Law */}
              <div>
                <h2 className="heading-md mb-4">10. Governing Law</h2>
                <p className="text-[var(--color-shadow-grey-600)]">
                  These Terms shall be governed by and construed in accordance with the laws of Sri Lanka. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts of Sri Lanka.
                </p>
              </div>

              {/* Contact Us */}
              <div>
                <h2 className="heading-md mb-4">11. Contact Us</h2>
                <p className="text-[var(--color-shadow-grey-600)]">
                  If you have questions about these Terms of Service, contact us at:
                </p>
                <p className="text-[var(--color-shadow-grey-600)] mt-2">
                  <strong>Email:</strong>{' '}
                  <a href="mailto:hello@rahdel.lk" className="text-[var(--color-pearl-aqua-600)] hover:underline">
                    hello@rahdel.lk
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-[var(--color-shadow-grey-50)]">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="heading-lg mb-4">Privacy Policy</h1>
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
                  Rahdel Digital Solutions ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website rahdel.lk or use our services.
                </p>
              </div>

              {/* Information We Collect */}
              <div>
                <h2 className="heading-md mb-4">2. Information We Collect</h2>
                <p className="text-[var(--color-shadow-grey-600)] mb-4">
                  We may collect the following types of information:
                </p>
                <p className="text-[var(--color-shadow-grey-600)] mb-4">
                  <strong>Personal Information:</strong> When you fill out our contact form, we collect your name, email address, phone number (if provided), company name (if provided), and any information you include in your message.
                </p>
                <p className="text-[var(--color-shadow-grey-600)] mb-4">
                  <strong>Usage Data:</strong> We automatically collect certain information when you visit our website, including your IP address, browser type, pages visited, time spent on pages, and referring website.
                </p>
                <p className="text-[var(--color-shadow-grey-600)]">
                  <strong>Cookies:</strong> We use cookies to improve your experience on our website. See Section 5 for more details.
                </p>
              </div>

              {/* How We Use Your Information */}
              <div>
                <h2 className="heading-md mb-4">3. How We Use Your Information</h2>
                <p className="text-[var(--color-shadow-grey-600)] mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside text-[var(--color-shadow-grey-600)] space-y-2">
                  <li>Respond to your inquiries and provide customer support</li>
                  <li>Send you information about our services (only if you've requested it)</li>
                  <li>Improve our website and services</li>
                  <li>Analyze website usage and trends</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </div>

              {/* Data Sharing */}
              <div>
                <h2 className="heading-md mb-4">4. Data Sharing</h2>
                <p className="text-[var(--color-shadow-grey-600)] mb-4">
                  We do not sell, trade, or rent your personal information to third parties.
                </p>
                <p className="text-[var(--color-shadow-grey-600)] mb-4">
                  We may share your information with:
                </p>
                <ul className="list-disc list-inside text-[var(--color-shadow-grey-600)] space-y-2">
                  <li>Service providers who help us operate our website (hosting, analytics)</li>
                  <li>Professional advisors (lawyers, accountants) when necessary</li>
                  <li>Law enforcement when required by law</li>
                </ul>
              </div>

              {/* Cookies */}
              <div>
                <h2 className="heading-md mb-4">5. Cookies</h2>
                <p className="text-[var(--color-shadow-grey-600)] mb-4">
                  Our website uses cookies to:
                </p>
                <ul className="list-disc list-inside text-[var(--color-shadow-grey-600)] space-y-2 mb-4">
                  <li>Remember your preferences</li>
                  <li>Understand how you use our website</li>
                  <li>Improve your browsing experience</li>
                </ul>
                <p className="text-[var(--color-shadow-grey-600)]">
                  You can control cookies through your browser settings. Disabling cookies may affect some functionality of our website.
                </p>
              </div>

              {/* Data Security */}
              <div>
                <h2 className="heading-md mb-4">6. Data Security</h2>
                <p className="text-[var(--color-shadow-grey-600)]">
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
                </p>
              </div>

              {/* Your Rights */}
              <div>
                <h2 className="heading-md mb-4">7. Your Rights</h2>
                <p className="text-[var(--color-shadow-grey-600)] mb-4">
                  You have the right to:
                </p>
                <ul className="list-disc list-inside text-[var(--color-shadow-grey-600)] space-y-2 mb-4">
                  <li>Access the personal information we hold about you</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your information</li>
                  <li>Opt out of marketing communications</li>
                </ul>
                <p className="text-[var(--color-shadow-grey-600)]">
                  To exercise these rights, contact us at{' '}
                  <a href="mailto:hello@rahdel.lk" className="text-[var(--color-pearl-aqua-600)] hover:underline">
                    hello@rahdel.lk
                  </a>.
                </p>
              </div>

              {/* Third-Party Links */}
              <div>
                <h2 className="heading-md mb-4">8. Third-Party Links</h2>
                <p className="text-[var(--color-shadow-grey-600)]">
                  Our website may contain links to third-party websites. We are not responsible for the privacy practices of these websites. We encourage you to read their privacy policies.
                </p>
              </div>

              {/* Changes to This Policy */}
              <div>
                <h2 className="heading-md mb-4">9. Changes to This Policy</h2>
                <p className="text-[var(--color-shadow-grey-600)]">
                  We may update this Privacy Policy from time to time. The updated version will be indicated by the "Last Updated" date. We encourage you to review this page periodically.
                </p>
              </div>

              {/* Contact Us */}
              <div>
                <h2 className="heading-md mb-4">10. Contact Us</h2>
                <p className="text-[var(--color-shadow-grey-600)]">
                  If you have questions about this Privacy Policy, contact us at:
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
import Link from 'next/link';

const features = [
  'Internal dashboards and admin panels',
  'Workflow automation and process management',
  'Reporting and data visualization tools',
  'Employee and task management systems',
  'Document management and file organization',
  'CRM and customer tracking',
  'API integrations with third-party tools',
  'Role-based user access and permissions',
  'Custom calculators and tools',
  'Anything else your business needs',
];

const whoItsFor = [
  'Businesses with unique workflows',
  'Companies outgrowing spreadsheets',
  'Organizations needing internal tools',
  'Anyone with a process that could be automated',
];

export default function CustomSoftwarePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[var(--color-taupe-grey-50)] via-white to-[var(--color-shadow-grey-50)] relative overflow-hidden">
        <div className="absolute top-20 right-10 w-96 h-96 bg-[var(--color-pearl-aqua-100)] rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-[var(--color-taupe-grey-100)] rounded-full blur-3xl opacity-30" />
        
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <Link 
              href="/services" 
              className="inline-flex items-center gap-2 text-[var(--color-shadow-grey-500)] hover:text-[var(--color-pearl-aqua-600)] transition-colors mb-6"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Services
            </Link>
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--color-pearl-aqua-500)] to-[var(--color-mint-cream-500)] flex items-center justify-center text-white mb-6">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h1 className="heading-xl mb-6">Custom Business Software</h1>
            <p className="text-lg text-[var(--color-shadow-grey-600)]">
              Tailored software solutions for any workflow. If your business has a process, we can build a system to manage it better.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="heading-lg mb-6">What We Build</h2>
              <div className="space-y-4 text-[var(--color-shadow-grey-600)]">
                <p>
                  Not every business fits into an off-the-shelf solution. We build custom software designed around your specific workflows, processes, and goals. Internal dashboards, reporting tools, CRM systems, automation — whatever your business needs to run more efficiently.
                </p>
                <p>
                  From replacing spreadsheet chaos to automating repetitive tasks, we create tools that save time, reduce errors, and let your team focus on what matters.
                </p>
              </div>

              <div className="mt-8">
                <Link 
                  href="/contact?service=custom-software" 
                  className="btn btn-primary"
                >
                  Get a Quote for Custom Software
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Features */}
            <div className="bg-[var(--color-shadow-grey-50)] rounded-2xl p-8 lg:p-10">
              <h3 className="heading-sm mb-6">What We Can Build</h3>
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-[var(--color-pearl-aqua-500)] mt-0.5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-[var(--color-shadow-grey-700)]">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Who It's For Section */}
      <section className="section section-alt">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-lg mb-6">Who It's For</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {whoItsFor.map((item, index) => (
                <div
                  key={index}
                  className="px-6 py-3 bg-white rounded-full border border-[var(--color-shadow-grey-200)] text-[var(--color-shadow-grey-700)] shadow-sm"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-r from-[var(--color-pearl-aqua-600)] to-[var(--color-tropical-teal-600)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full dot-pattern" />
        </div>
        
        <div className="container relative z-10 text-center">
          <h2 className="heading-lg text-white mb-4">Have a process that needs a system?</h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Let's talk about your workflows and build software that makes your operations run smoother.
          </p>
          <Link href="/contact?service=custom-software" className="btn bg-white text-[var(--color-pearl-aqua-700)] hover:bg-[var(--color-shadow-grey-50)]">
            Get a Quote for Custom Software
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Other Services */}
      <section className="section bg-white">
        <div className="container">
          <h2 className="heading-md mb-8 text-center">Other Services</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Link href="/services/pos-systems" className="card group text-center">
              <h3 className="font-semibold mb-2 group-hover:text-[var(--color-pearl-aqua-600)] transition-colors">POS Systems</h3>
              <p className="text-sm text-[var(--color-shadow-grey-500)]">Point-of-sale solutions</p>
            </Link>
            <Link href="/services/ai-integrations" className="card group text-center">
              <h3 className="font-semibold mb-2 group-hover:text-[var(--color-pearl-aqua-600)] transition-colors">AI Integrations</h3>
              <p className="text-sm text-[var(--color-shadow-grey-500)]">Intelligent automation</p>
            </Link>
            <Link href="/services/ecommerce" className="card group text-center">
              <h3 className="font-semibold mb-2 group-hover:text-[var(--color-pearl-aqua-600)] transition-colors">E-commerce</h3>
              <p className="text-sm text-[var(--color-shadow-grey-500)]">Online stores that convert</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

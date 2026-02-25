import Link from 'next/link';

// Service data
const services = [
  {
    title: 'POS Systems',
    description: 'Complete point-of-sale solutions with inventory management, receipt printing, multi-store sync, and real-time dashboards — online and offline.',
    href: '/services/pos-systems',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Booking & Reservation Systems',
    description: 'Streamlined booking platforms for hotels, clinics, salons, and service businesses. Real-time availability, automated confirmations, and easy management.',
    href: '/services/booking-systems',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'E-commerce Stores',
    description: 'Fully-featured online stores with secure payment gateways, product management, order tracking, and shipping integration — built to convert.',
    href: '/services/ecommerce',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
  },
  {
    title: 'LMS Platforms',
    description: 'Learning management systems for educators and businesses. Video lessons, quizzes, progress tracking, certificates, and student dashboards.',
    href: '/services/lms',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: 'Custom Business Software',
    description: 'Tailored software for any workflow — internal dashboards, reporting tools, CRM systems, and automation built around how your business actually works.',
    href: '/services/custom-software',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: 'AI Integrations',
    description: 'Smart features that make your systems intelligent. Chatbots, recommendations, demand forecasting, automated insights, and content generation.',
    href: '/services/ai-integrations',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    title: 'Email & SMS Marketing',
    description: 'Reach your customers directly with automated campaigns, newsletters, SMS promotions, and drip sequences — fully integrated with your systems.',
    href: '/services/email-sms-marketing',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

// Why choose us data
const whyChooseUs = [
  {
    title: 'Custom-Built, Not Templates',
    description: 'Every system we build is designed from scratch to fit your exact needs. No cookie-cutter solutions — just software that works the way you work.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    ),
  },
  {
    title: 'End-to-End Service',
    description: 'From initial concept to deployment and beyond — we handle everything. Design, development, testing, launch, and ongoing support.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    title: 'Scalable Solutions',
    description: 'Built to grow with your business. Whether you\'re running one location or twenty, our systems scale without breaking.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    title: 'Ongoing Support',
    description: 'We don\'t disappear after launch. Maintenance packages, updates, and support — we\'re here for the long haul.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    title: 'Modern Tech Stack',
    description: 'We use the latest technologies to keep your systems fast, secure, and future-proof. No outdated frameworks or legacy headaches.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    title: 'Clear Communication',
    description: 'No jargon. No ghosting. You\'ll always know exactly where your project stands and what\'s happening next.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
];

// Process steps
const processSteps = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We start by understanding your business, your goals, and your pain points. No assumptions — just listening.',
  },
  {
    number: '02',
    title: 'Proposal',
    description: 'You receive a clear scope, realistic timeline, and transparent quote. No surprises, no hidden fees.',
  },
  {
    number: '03',
    title: 'Design & Development',
    description: 'We build your solution with regular updates and feedback loops. You\'re involved every step of the way.',
  },
  {
    number: '04',
    title: 'Testing & Launch',
    description: 'Rigorous testing across devices and scenarios before we go live. We don\'t ship until it\'s ready.',
  },
  {
    number: '05',
    title: 'Support & Growth',
    description: 'Ongoing maintenance, feature updates, and scaling support as your business grows.',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-pearl-aqua-50)] via-white to-[var(--color-mint-cream-50)]" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[var(--color-tropical-teal-50)] to-transparent opacity-50" />

        {/* Decorative shapes */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--color-pearl-aqua-200)] rounded-full blur-3xl opacity-30 animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--color-mint-cream-200)] rounded-full blur-3xl opacity-30 animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-[var(--color-tropical-teal-200)] rounded-full blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }} />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left — Text Content */}
            <div>
              <div className="animate-fade-in-up">
                <span className="inline-block px-4 py-2 mb-6 text-sm font-medium text-[var(--color-pearl-aqua-700)] bg-[var(--color-pearl-aqua-100)] rounded-full">
                  Digital Agency from Sri Lanka
                </span>
              </div>

              <h1 className="heading-xl mb-6 animate-fade-in-up delay-100" style={{ opacity: 0 }}>
                We Build Software That{' '}
                <span className="gradient-text">Runs Your Business</span>
              </h1>

              <p className="text-lg text-[var(--color-shadow-grey-600)] mb-10 max-w-xl animate-fade-in-up delay-200" style={{ opacity: 0 }}>
                From POS systems to e-commerce stores, booking platforms to AI-powered tools — we develop custom digital solutions that help businesses operate smarter, serve customers better, and grow faster.
              </p>

              <div className="flex flex-wrap gap-4 animate-fade-in-up delay-300" style={{ opacity: 0 }}>
                <Link href="#services" className="btn btn-primary">
                  Explore Our Services
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Link>
                <Link href="/contact" className="btn btn-secondary">
                  Get in Touch
                </Link>
              </div>
            </div>

            {/* Right — Hero Image */}
            <div className="hidden lg:flex items-center justify-center animate-fade-in-up delay-200" style={{ opacity: 0 }}>
              <div className="relative w-full" style={{ maxWidth: '180%', marginRight: '-25%' }}>
                {/* Subtle glow behind the illustration */}
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-pearl-aqua-200)] to-[var(--color-mint-cream-200)] rounded-3xl blur-2xl opacity-40 scale-95" />
                <img
                  src="/hero-image.svg"
                  alt="Team building digital solutions"
                  className="relative w-full h-auto drop-shadow-xl animate-float"
                  style={{ animationDelay: '0.5s' }}
                />
              </div>
            </div>

          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-[var(--color-shadow-grey-400)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <div className="accent-line mx-auto mb-6" />
            <h2 className="heading-lg mb-4">What We Build</h2>
            <p className="text-lg text-[var(--color-shadow-grey-600)] max-w-2xl mx-auto">
              End-to-end digital solutions tailored to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Link
                key={service.title}
                href={service.href}
                className="card group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--color-pearl-aqua-100)] to-[var(--color-mint-cream-100)] flex items-center justify-center text-[var(--color-pearl-aqua-600)] mb-5 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="heading-sm mb-3 group-hover:text-[var(--color-pearl-aqua-600)] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-[var(--color-shadow-grey-600)] mb-4">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-2 text-[var(--color-pearl-aqua-600)] font-medium text-sm group-hover:gap-3 transition-all duration-300">
                  Learn More
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-[var(--color-shadow-grey-600)] mb-4">Have something else in mind?</p>
            <Link href="/contact" className="btn btn-secondary">
              Let's Talk
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section section-alt">
        <div className="container">
          <div className="text-center mb-16">
            <div className="accent-line mx-auto mb-6" />
            <h2 className="heading-lg mb-4">Why Rahdel?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center text-[var(--color-pearl-aqua-600)] shadow-sm flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-[var(--color-shadow-grey-600)]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <div className="accent-line mx-auto mb-6" />
            <h2 className="heading-lg mb-4">How We Work</h2>
            <p className="text-lg text-[var(--color-shadow-grey-600)] max-w-2xl mx-auto">
              Simple, transparent, and collaborative
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {processSteps.map((step, index) => (
              <div key={step.number} className="flex gap-6 mb-12 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[var(--color-pearl-aqua-500)] to-[var(--color-mint-cream-500)] flex items-center justify-center text-white font-bold text-lg">
                    {step.number}
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="w-0.5 h-full bg-gradient-to-b from-[var(--color-pearl-aqua-300)] to-[var(--color-shadow-grey-200)] mt-4" />
                  )}
                </div>
                <div className="flex-1 pb-12">
                  <h3 className="heading-sm mb-2">{step.title}</h3>
                  <p className="text-[var(--color-shadow-grey-600)]">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section section-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full grid-pattern" />
        </div>

        <div className="container relative z-10">
          <div className="text-center mb-16">
            <div className="accent-line mx-auto mb-6" />
            <h2 className="heading-lg mb-4">What Our Clients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-[var(--color-shadow-grey-900)] rounded-2xl p-8 border border-[var(--color-shadow-grey-800)]">
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-[var(--color-pearl-aqua-400)]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-[var(--color-shadow-grey-300)] mb-6 italic">
                  "Testimonial placeholder — real client feedback coming soon."
                </p>
                <div>
                  <p className="font-semibold text-white">Client Name</p>
                  <p className="text-sm text-[var(--color-shadow-grey-500)]">Company Name</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section bg-gradient-to-r from-[var(--color-pearl-aqua-600)] to-[var(--color-tropical-teal-600)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full dot-pattern" />
        </div>

        <div className="container relative z-10 text-center">
          <h2 className="heading-lg text-white mb-6">Ready to digitize your business?</h2>
          <Link href="/contact" className="btn bg-white text-[var(--color-pearl-aqua-700)] hover:bg-[var(--color-shadow-grey-50)]">
            Get a Free Quote
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
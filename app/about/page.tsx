import Link from 'next/link';

const values = [
  {
    title: 'Quality Over Shortcuts',
    description: 'We build things right the first time. Cutting corners creates problems down the road — we\'d rather invest the effort upfront.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    title: 'Transparency',
    description: 'No hidden fees, no surprises, no jargon. You\'ll always know where your project stands and what it costs.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    title: 'Partnership',
    description: 'We\'re not just vendors — we\'re an extension of your team. Your success is our success.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: 'Continuous Improvement',
    description: 'Technology evolves, and so do we. We stay updated with the latest tools and best practices to deliver better results.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

const expertise = [
  'Full-Stack Development',
  'UI/UX Design',
  'Mobile Development',
  'Cloud Infrastructure',
  'Database Architecture',
  'Project Management',
];

export default function AboutPage() {
  return (
    <>
    <div style={{ height: '120px', width: '100%', display: 'block', clear: 'both' }} />

      {/* Hero Section */}
      <section className="pb-20 bg-gradient-to-br from-[var(--color-shadow-grey-0)] to-white relative overflow-hidden">
        <div className="absolute top-20 right-10 w-80 h-80 bg-[var(--color-tropical-teal-100)] rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-10 left-70 w-96 h-96 bg-[var(--color-pearl-aqua-100)] rounded-full blur-3xl opacity-45" />
        
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="accent-line mb-6" />
            <h1 className="heading-xl mb-6">About Rahdel Digital Solutions</h1>
            <p className="text-lg text-[var(--color-shadow-grey-600)]">
              A team dedicated to building software that works as hard as you do.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="heading-lg mb-6">Who We Are</h2>
              <div className="space-y-4 text-[var(--color-shadow-grey-600)]">
                <p>
                  Rahdel Digital Solutions is a software development agency focused on building systems that help businesses operate more efficiently. From point-of-sale software to custom platforms, we work with businesses of all sizes to bring their ideas to life.
                </p>
                <p>
                  We started with a simple belief: businesses deserve software that actually fits how they work — not the other way around. Too many companies are stuck using generic tools that don't quite fit, or cobbling together spreadsheets and workarounds. We build the solutions that eliminate those compromises.
                </p>
                <p>
                  Based in Sri Lanka, we serve clients locally and internationally. Distance doesn't matter when communication is clear and the work speaks for itself.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-[var(--color-pearl-aqua-100)] to-[var(--color-mint-cream-100)] rounded-3xl p-10 lg:p-12">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h3 className="heading-md mb-4 gradient-text">Our Mission</h3>
                  <p className="text-[var(--color-shadow-grey-700)] text-lg leading-relaxed">
                    To empower businesses with digital tools that simplify operations, improve customer experiences, and drive growth — all through clean, scalable, and reliable software.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="section section-alt">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="accent-line mx-auto mb-6" />
            <h2 className="heading-lg mb-6">Our Team</h2>
            <p className="text-lg text-[var(--color-shadow-grey-600)]">
              Our team of 8 brings together expertise in full-stack development, UI/UX design, mobile development, cloud infrastructure, database architecture, and project management.
            </p>
            <p className="text-[var(--color-shadow-grey-600)] mt-4">
              Whether it's a complex multi-store POS system or a sleek e-commerce platform, we have the skills to deliver. We work collaboratively, communicate clearly, and treat every project like it's our own.
            </p>
          </div>

          {/* Expertise Tags */}
          <div className="flex flex-wrap justify-center gap-4">
            {expertise.map((skill) => (
              <div
                key={skill}
                className="px-6 py-3 bg-white rounded-full border border-[var(--color-shadow-grey-200)] text-[var(--color-shadow-grey-700)] font-medium shadow-sm hover:border-[var(--color-pearl-aqua-400)] hover:text-[var(--color-pearl-aqua-600)] transition-colors duration-300"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <div className="accent-line mx-auto mb-6" />
            <h2 className="heading-lg mb-4">What We Stand For</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {values.map((value) => (
              <div key={value.title} className="flex gap-5">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--color-pearl-aqua-100)] to-[var(--color-mint-cream-100)] flex items-center justify-center text-[var(--color-pearl-aqua-600)] flex-shrink-0">
                  {value.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-[var(--color-shadow-grey-600)]">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-[var(--color-pearl-aqua-600)] to-[var(--color-tropical-teal-600)]">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">8</div>
              <div className="text-[var(--color-pearl-aqua-100)]">Team Members</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">7</div>
              <div className="text-[var(--color-pearl-aqua-100)]">Core Services</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">24h</div>
              <div className="text-[var(--color-pearl-aqua-100)]">Response Time</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">100%</div>
              <div className="text-[var(--color-pearl-aqua-100)]">Commitment</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-[var(--color-shadow-grey-950)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full grid-pattern" />
        </div>
        
        <div className="container relative z-10 text-center">
          <h2 className="heading-lg text-white mb-4">Want to work with us?</h2>
          <p className="text-lg text-[var(--color-shadow-grey-400)] mb-8 max-w-2xl mx-auto">
            Let's discuss your project and see how we can help your business grow.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Start a Project
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
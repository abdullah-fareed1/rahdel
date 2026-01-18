import Link from 'next/link';

const features = [
  'Course creation with modules, lessons, and chapters',
  'Video hosting and streaming',
  'Quizzes, assignments, and assessments',
  'Progress tracking and completion certificates',
  'Student and instructor dashboards',
  'Payment integration for paid courses',
  'Discussion forums and messaging',
  'Multi-instructor support',
  'Drip content and scheduled releases',
  'Mobile-friendly learning experience',
];

const whoItsFor = [
  'Independent course creators',
  'Training and coaching businesses',
  'Educational institutions',
  'Corporate training departments',
  'Membership and subscription-based educators',
];

export default function LMSPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[var(--color-pearl-aqua-50)] via-white to-[var(--color-mint-cream-50)] relative overflow-hidden">
        <div className="absolute top-20 right-10 w-96 h-96 bg-[var(--color-pearl-aqua-100)] rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-[var(--color-mint-cream-100)] rounded-full blur-3xl opacity-30" />
        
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h1 className="heading-xl mb-6">LMS Platforms</h1>
            <p className="text-lg text-[var(--color-shadow-grey-600)]">
              Learning management systems for educators, trainers, and course creators. Deliver courses, track progress, and engage students — all online.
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
                  We develop learning platforms that make online education seamless. Whether you're an independent course creator, a training company, or an educational institution, our LMS solutions handle everything from content delivery to student management to payments.
                </p>
                <p>
                  Our platforms are built to engage learners and simplify administration, so you can focus on creating great content while we handle the technology.
                </p>
              </div>

              <div className="mt-8">
                <Link 
                  href="/contact?service=lms" 
                  className="btn btn-primary"
                >
                  Get a Quote for LMS
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Features */}
            <div className="bg-[var(--color-shadow-grey-50)] rounded-2xl p-8 lg:p-10">
              <h3 className="heading-sm mb-6">Features</h3>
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
          <h2 className="heading-lg text-white mb-4">Ready to launch your learning platform?</h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Let's build an LMS that delivers exceptional learning experiences and grows your education business.
          </p>
          <Link href="/contact?service=lms" className="btn bg-white text-[var(--color-pearl-aqua-700)] hover:bg-[var(--color-shadow-grey-50)]">
            Get a Quote for LMS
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
            <Link href="/services/custom-software" className="card group text-center">
              <h3 className="font-semibold mb-2 group-hover:text-[var(--color-pearl-aqua-600)] transition-colors">Custom Software</h3>
              <p className="text-sm text-[var(--color-shadow-grey-500)]">Tailored business solutions</p>
            </Link>
            <Link href="/services/ai-integrations" className="card group text-center">
              <h3 className="font-semibold mb-2 group-hover:text-[var(--color-pearl-aqua-600)] transition-colors">AI Integrations</h3>
              <p className="text-sm text-[var(--color-shadow-grey-500)]">Smart learning features</p>
            </Link>
            <Link href="/services/email-sms-marketing" className="card group text-center">
              <h3 className="font-semibold mb-2 group-hover:text-[var(--color-pearl-aqua-600)] transition-colors">Email & SMS Marketing</h3>
              <p className="text-sm text-[var(--color-shadow-grey-500)]">Student engagement</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

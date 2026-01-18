import Link from 'next/link';

const features = [
  'Real-time availability calendar',
  'Online booking with instant confirmation',
  'Automated email and SMS reminders',
  'Multi-location and multi-service support',
  'Staff scheduling and assignment',
  'Payment integration for deposits and prepayments',
  'Customer management and booking history',
  'Admin dashboard with booking analytics',
  'Waitlist and cancellation management',
  'Integration with Google Calendar and other tools',
];

const whoItsFor = [
  'Hotels and resorts',
  'Clinics and healthcare providers',
  'Salons, spas, and beauty services',
  'Consultants and coaches',
  'Fitness studios and gyms',
  'Event venues and rental spaces',
];

export default function BookingSystemsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[var(--color-mint-cream-50)] via-white to-[var(--color-tropical-teal-50)] relative overflow-hidden">
        <div className="absolute top-20 right-10 w-96 h-96 bg-[var(--color-mint-cream-100)] rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-[var(--color-tropical-teal-100)] rounded-full blur-3xl opacity-30" />
        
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h1 className="heading-xl mb-6">Booking & Reservation Systems</h1>
            <p className="text-lg text-[var(--color-shadow-grey-600)]">
              Streamlined booking platforms that let your customers schedule appointments, reserve rooms, or book services — anytime, anywhere.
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
                  We create booking systems that eliminate the back-and-forth of manual scheduling. Your customers see real-time availability, book instantly, and receive automated confirmations. You get a clean dashboard to manage everything without the chaos.
                </p>
                <p>
                  Whether you're managing hotel rooms, salon appointments, clinic visits, or consultation sessions, our booking systems adapt to your specific needs and integrate seamlessly with your existing tools.
                </p>
              </div>

              <div className="mt-8">
                <Link 
                  href="/contact?service=booking-system" 
                  className="btn btn-primary"
                >
                  Get a Quote for Booking System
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
          <h2 className="heading-lg text-white mb-4">Ready to automate your bookings?</h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Let's build a booking system that saves you time and makes it easy for customers to schedule with you.
          </p>
          <Link href="/contact?service=booking-system" className="btn bg-white text-[var(--color-pearl-aqua-700)] hover:bg-[var(--color-shadow-grey-50)]">
            Get a Quote for Booking System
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
            <Link href="/services/ecommerce" className="card group text-center">
              <h3 className="font-semibold mb-2 group-hover:text-[var(--color-pearl-aqua-600)] transition-colors">E-commerce</h3>
              <p className="text-sm text-[var(--color-shadow-grey-500)]">Online stores that convert</p>
            </Link>
            <Link href="/services/email-sms-marketing" className="card group text-center">
              <h3 className="font-semibold mb-2 group-hover:text-[var(--color-pearl-aqua-600)] transition-colors">Email & SMS Marketing</h3>
              <p className="text-sm text-[var(--color-shadow-grey-500)]">Automated campaigns</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

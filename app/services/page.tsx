import Link from 'next/link';

const services = [
  {
    title: 'POS Systems',
    description: 'Complete point-of-sale solutions for retail, restaurants, and service businesses. Manage sales, inventory, and customers — all from one powerful system.',
    href: '/services/pos-systems',
    features: [
      'Receipt printing with thermal printer integration',
      'Real-time inventory management and stock alerts',
      'Multi-store synchronization with centralized control',
      'Online and offline functionality',
      'Multi-user access with role-based permissions',
      'Sales reporting and analytics dashboards',
    ],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Booking & Reservation Systems',
    description: 'Streamlined booking platforms that let your customers schedule appointments, reserve rooms, or book services — anytime, anywhere.',
    href: '/services/booking-systems',
    features: [
      'Real-time availability calendar',
      'Online booking with instant confirmation',
      'Automated email and SMS reminders',
      'Multi-location and multi-service support',
      'Staff scheduling and assignment',
      'Payment integration for deposits',
    ],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'E-commerce Stores',
    description: 'Fully-featured online stores built to convert visitors into customers. Sell products, accept payments, and manage orders — all in one place.',
    href: '/services/ecommerce',
    features: [
      'Product catalog with categories and filters',
      'Shopping cart and streamlined checkout',
      'Payment gateway integration',
      'Order management and fulfillment tracking',
      'Shipping and delivery integration',
      'Mobile-responsive design',
    ],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
  },
  {
    title: 'LMS Platforms',
    description: 'Learning management systems for educators, trainers, and course creators. Deliver courses, track progress, and engage students — all online.',
    href: '/services/lms',
    features: [
      'Course creation with modules and lessons',
      'Video hosting and streaming',
      'Quizzes, assignments, and assessments',
      'Progress tracking and certificates',
      'Student and instructor dashboards',
      'Payment integration for paid courses',
    ],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: 'Custom Business Software',
    description: 'Tailored software solutions for any workflow. If your business has a process, we can build a system to manage it better.',
    href: '/services/custom-software',
    features: [
      'Internal dashboards and admin panels',
      'Workflow automation and process management',
      'Reporting and data visualization',
      'Employee and task management',
      'CRM and customer tracking',
      'API integrations with third-party tools',
    ],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: 'AI Integrations',
    description: 'Smart features that make your systems intelligent. Automate decisions, predict trends, and serve customers better with AI-powered tools.',
    href: '/services/ai-integrations',
    features: [
      'Chatbots and virtual assistants',
      'AI-powered search and recommendations',
      'Automated data analysis and insights',
      'Inventory and demand forecasting',
      'Content generation tools',
      'Sentiment analysis for feedback',
    ],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    title: 'Email & SMS Marketing',
    description: 'Reach your customers directly with automated campaigns that drive engagement, sales, and loyalty.',
    href: '/services/email-sms-marketing',
    features: [
      'Campaign design and custom templates',
      'Automated drip sequences and workflows',
      'SMS notifications and promotions',
      'Audience segmentation and targeting',
      'A/B testing for optimization',
      'Analytics and performance tracking',
    ],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export default function ServicesPage() {
  return (
    <>
      <div style={{ height: '120px', width: '100%', display: 'block', clear: 'both' }} />

      {/* Hero Section */}
      <section className="pb-20 bg-gradient-to-br from-[var(--color-shadow-grey-0)] to-white relative overflow-hidden">
        <div className="absolute top-20 right-10 w-80 h-80 bg-[var(--color-tropical-teal-100)] rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-10 left-70 w-96 h-96 bg-[var(--color-pearl-aqua-100)] rounded-full blur-3xl opacity-45" />
        
        <div className="container relative z-0">
          <div className="max-w-3xl">
            <div className="accent-line mb-6" />
            <h1 className="heading-xl mb-6">Our Services</h1>
            <p className="text-lg text-[var(--color-shadow-grey-600)]">
              We design, develop, and deploy software solutions that solve real business problems. From simple tools to complex systems — we build what you need.
            </p>
          </div>
        </div>
      </section>

      {/* Services List (Clean Border + Hover Effect) */}
      <section className="section bg-white">
        <div className="container">
          {/* gap-8 creates perfect spacing between the bordered items */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 ">
            {services.map((service) => (
              <div 
                key={service.title} 
                className="flex flex-col h-full p-16 lg:p-10 rounded-3xl border border-[var(--color-shadow-grey-200)] bg-white transition-all duration-300 hover:border-[var(--color-pearl-aqua-500)] hover:shadow-2xl hover:shadow-[var(--color-pearl-aqua-100)] hover:-translate-y-2"
              >
                
                {/* 1. Icon */}
                <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-[var(--color-pearl-aqua-100)] to-[var(--color-mint-cream-100)] flex items-center justify-center text-[var(--color-pearl-aqua-600)] mb-6 transition-transform duration-300 group-hover:scale-110">
                  {service.icon}
                </div>

                {/* 2. Title & Description */}
                <h2 className="heading-md mb-4">{service.title}</h2>
                <p className="text-lg text-[var(--color-shadow-grey-600)] mb-8">
                  {service.description}
                </p>

                {/* 3. Key Features */}
                <div className="mb-10 flex-grow">
                  <h3 className="font-semibold text-lg mb-4 text-[var(--color-shadow-grey-800)]">
                    Key Features
                  </h3>
                  <ul className="space-y-3">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <svg
                          className="w-5 h-5 text-[var(--color-pearl-aqua-500)] mt-0.5 flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-[var(--color-shadow-grey-700)]">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 4. Button */}
                <Link
                  href={`/contact?service=${encodeURIComponent(
                    service.title.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')
                  )}`}
                  className="btn btn-primary w-fit mt-auto"
                >
                  Get a Quote
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                  <div className="rounded-3xl"> </div>
                </Link>
                
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-[var(--color-shadow-grey-950)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full grid-pattern" />
        </div>
        
        <div className="container relative z-10 text-center">
          <h2 className="heading-lg text-white mb-4">Not sure what you need?</h2>
          <p className="text-lg text-[var(--color-shadow-grey-400)] mb-8 max-w-2xl mx-auto">
            Let's figure it out together. Tell us about your business and we'll recommend the right solution.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Contact Us
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
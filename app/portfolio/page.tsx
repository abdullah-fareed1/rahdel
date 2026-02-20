import Link from 'next/link';

// Placeholder projects - replace with real data
const projects = [
  {
    id: 1,
    title: 'Project Coming Soon',
    description: 'We\'re working on exciting projects. Check back soon for case studies.',
    industry: 'Various',
    service: 'Multiple Services',
    image: null,
    slug: '#',
  },
  {
    id: 2,
    title: 'Project Coming Soon',
    description: 'We\'re working on exciting projects. Check back soon for case studies.',
    industry: 'Various',
    service: 'Multiple Services',
    image: null,
    slug: '#',
  },
  {
    id: 3,
    title: 'Project Coming Soon',
    description: 'We\'re working on exciting projects. Check back soon for case studies.',
    industry: 'Various',
    service: 'Multiple Services',
    image: null,
    slug: '#',
  },
];

const filters = [
  'All',
  'POS Systems',
  'Booking Systems',
  'E-commerce',
  'LMS',
  'Custom Software',
  'AI',
  'Marketing',
];

export default function PortfolioPage() {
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
            <h1 className="heading-xl mb-[10px]">Our Work</h1>
            <p className="text-lg text-[var(--color-shadow-grey-600)]">
              Real projects. Real results. Here's what we've built for businesses like yours.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      
      <section className="pt-3 pb-3 bg-white border-b border-[var(--color-shadow-grey-100)] sticky top-20 z-40">
        <div className="container">
          <div className="flex flex-wrap gap-2 justify-center">
            {filters.map((filter, index) => (
              <button
                key={filter}
                className={` flex items-center justify-center min-h-[30px] min-w-[120px] px-8 py-3 rounded-full text-base font-medium transition-all duration-300 ${
                  index === 0
                    ? 'bg-[var(--color-pearl-aqua-500)] text-white'
                    : 'bg-[var(--color-shadow-grey-100)] text-[var(--color-shadow-grey-600)] hover:bg-[var(--color-pearl-aqua-100)] hover:text-[var(--color-pearl-aqua-700)]'
                }`}
              >
                
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group bg-white rounded-2xl overflow-hidden border border-[var(--color-shadow-grey-100)] hover:border-[var(--color-pearl-aqua-300)] transition-all duration-300 hover:shadow-xl"
              >
                {/* Project Image Placeholder */}
                <div className="aspect-video bg-gradient-to-br from-[var(--color-shadow-grey-100)] to-[var(--color-shadow-grey-50)] flex items-center justify-center">
                  <div className="text-center p-6">
                    <div className="w-16 h-16 rounded-full bg-[var(--color-shadow-grey-200)] flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-[var(--color-shadow-grey-400)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-sm text-[var(--color-shadow-grey-400)]">Coming Soon</p>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="flex gap-2 mb-3">
                    <span className="px-3 py-1 bg-[var(--color-pearl-aqua-50)] text-[var(--color-pearl-aqua-700)] text-xs font-medium rounded-full">
                      {project.industry}
                    </span>
                    <span className="px-3 py-1 bg-[var(--color-shadow-grey-100)] text-[var(--color-shadow-grey-600)] text-xs font-medium rounded-full">
                      {project.service}
                    </span>
                  </div>
                  <h3 className="heading-sm mb-2 group-hover:text-[var(--color-pearl-aqua-600)] transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-[var(--color-shadow-grey-600)] text-sm mb-4">
                    {project.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-[var(--color-pearl-aqua-600)] font-medium text-sm opacity-50 cursor-not-allowed">
                    View Case Study
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State / Coming Soon Message */}
          <div className="mt-16 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 rounded-full bg-[var(--color-pearl-aqua-100)] flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-[var(--color-pearl-aqua-600)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="heading-md mb-4">Portfolio in Progress</h3>
              <p className="text-[var(--color-shadow-grey-600)] mb-6">
                We're currently working on some exciting projects. Our case studies will be available here soon. In the meantime, let's talk about your project!
              </p>
              <Link href="/contact" className="btn btn-primary">
                Start Your Project
              </Link>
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
          <h2 className="heading-lg text-white mb-4">Want your project featured here?</h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Let's build something great together and add your success story to our portfolio.
          </p>
          <Link href="/contact" className="btn bg-white text-[var(--color-pearl-aqua-700)] hover:bg-[var(--color-shadow-grey-50)]">
            Let's Talk
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
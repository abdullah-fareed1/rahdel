import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[var(--color-shadow-grey-50)] via-white to-[var(--color-pearl-aqua-50)] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-[var(--color-pearl-aqua-100)] rounded-full blur-3xl opacity-30 animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--color-mint-cream-100)] rounded-full blur-3xl opacity-30 animate-float" style={{ animationDelay: '1s' }} />
      
      <div className="container relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          {/* 404 Number */}
          <div className="mb-8">
            <span className="text-[10rem] md:text-[14rem] font-bold leading-none gradient-text">
              404
            </span>
          </div>

          {/* Icon */}
          <div className="w-20 h-20 rounded-full bg-[var(--color-pearl-aqua-100)] flex items-center justify-center mx-auto mb-8">
            <svg 
              className="w-10 h-10 text-[var(--color-pearl-aqua-600)]" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={1.5} 
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
              />
            </svg>
          </div>

          {/* Text */}
          <h1 className="heading-lg mb-4">Page Not Found</h1>
          <p className="text-lg text-[var(--color-shadow-grey-600)] mb-10 max-w-md mx-auto">
            Oops! The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="btn btn-primary">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Back to Home
            </Link>
            <Link href="/contact" className="btn btn-secondary">
              Contact Us
            </Link>
          </div>

          {/* Quick Links */}
          <div className="mt-16 pt-10 border-t border-[var(--color-shadow-grey-200)]">
            <p className="text-sm text-[var(--color-shadow-grey-500)] mb-6">
              Or check out these pages:
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                href="/services" 
                className="px-5 py-2 bg-white rounded-full text-sm font-medium text-[var(--color-shadow-grey-700)] border border-[var(--color-shadow-grey-200)] hover:border-[var(--color-pearl-aqua-400)] hover:text-[var(--color-pearl-aqua-600)] transition-all duration-300"
              >
                Services
              </Link>
              <Link 
                href="/about" 
                className="px-5 py-2 bg-white rounded-full text-sm font-medium text-[var(--color-shadow-grey-700)] border border-[var(--color-shadow-grey-200)] hover:border-[var(--color-pearl-aqua-400)] hover:text-[var(--color-pearl-aqua-600)] transition-all duration-300"
              >
                About Us
              </Link>
              <Link 
                href="/portfolio" 
                className="px-5 py-2 bg-white rounded-full text-sm font-medium text-[var(--color-shadow-grey-700)] border border-[var(--color-shadow-grey-200)] hover:border-[var(--color-pearl-aqua-400)] hover:text-[var(--color-pearl-aqua-600)] transition-all duration-300"
              >
                Portfolio
              </Link>
              <Link 
                href="/contact" 
                className="px-5 py-2 bg-white rounded-full text-sm font-medium text-[var(--color-shadow-grey-700)] border border-[var(--color-shadow-grey-200)] hover:border-[var(--color-pearl-aqua-400)] hover:text-[var(--color-pearl-aqua-600)] transition-all duration-300"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

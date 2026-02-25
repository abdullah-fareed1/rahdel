'use client';

import { useState } from 'react';

const services = [
  { value: '', label: 'Select a service...' },
  { value: 'pos-system', label: 'POS System' },
  { value: 'booking-system', label: 'Booking & Reservation System' },
  { value: 'ecommerce', label: 'E-commerce Store' },
  { value: 'lms', label: 'LMS Platform' },
  { value: 'custom-software', label: 'Custom Business Software' },
  { value: 'ai-integration', label: 'AI Integration' },
  { value: 'email-sms-marketing', label: 'Email & SMS Marketing' },
  { value: 'other', label: 'Other / Not Sure' },
];

const budgets = [
  { value: '', label: 'Select budget range...' },
  { value: 'under-1000', label: 'Under $1,000' },
  { value: '1000-5000', label: '$1,000 – $5,000' },
  { value: '5000-15000', label: '$5,000 – $15,000' },
  { value: '15000-plus', label: '$15,000+' },
  { value: 'not-sure', label: 'Not Sure Yet' },
];

const sources = [
  { value: '', label: 'Select...' },
  { value: 'google', label: 'Google Search' },
  { value: 'social-media', label: 'Social Media' },
  { value: 'referral', label: 'Referral' },
  { value: 'other', label: 'Other' },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    details: '',
    budget: '',
    source: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <>
      {/* Spacer for navbar */}
      <div style={{ height: '120px', width: '100%', display: 'block', clear: 'both' }} />

      {/* Hero Section */}
      <section className="pb-20 bg-gradient-to-br from-[var(--color-shadow-grey-0)] to-white relative overflow-hidden">
        <div className="absolute top-20 right-10 w-80 h-80 bg-[var(--color-tropical-teal-100)] rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-10 left-70 w-96 h-96 bg-[var(--color-pearl-aqua-100)] rounded-full blur-3xl opacity-45" />
        
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="accent-line mb-6" />
            <h1 className="heading-xl mb-6">Let's Build Something Together</h1>
            <p className="text-lg text-[var(--color-shadow-grey-600)]">
              Tell us about your project and we'll get back to you within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              {isSubmitted ? (
                <div className="bg-[var(--color-pearl-aqua-50)] rounded-2xl p-10 text-center">
                  <div className="w-20 h-20 rounded-full bg-[var(--color-pearl-aqua-100)] flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-[var(--color-pearl-aqua-600)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="heading-md mb-4">Thanks for reaching out!</h2>
                  <p className="text-[var(--color-shadow-grey-600)] mb-6">
                    We've received your message and will be in touch within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        company: '',
                        service: '',
                        details: '',
                        budget: '',
                        source: '',
                      });
                    }}
                    className="btn btn-secondary"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="form-label">
                        Name <span className="text-[var(--color-pearl-aqua-500)]">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="form-input"
                        placeholder="Your full name"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="form-label">
                        Email <span className="text-[var(--color-pearl-aqua-500)]">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="form-input"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="form-label">
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="Your phone number"
                      />
                    </div>

                    {/* Company */}
                    <div>
                      <label htmlFor="company" className="form-label">
                        Business/Company Name
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="Your company name"
                      />
                    </div>
                  </div>

                  {/* Service */}
                  <div>
                    <label htmlFor="service" className="form-label">
                      Service Interested In <span className="text-[var(--color-pearl-aqua-500)]">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="form-input form-select"
                    >
                      {services.map((service) => (
                        <option key={service.value} value={service.value}>
                          {service.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Project Details */}
                  <div>
                    <label htmlFor="details" className="form-label">
                      Project Details <span className="text-[var(--color-pearl-aqua-500)]">*</span>
                    </label>
                    <textarea
                      id="details"
                      name="details"
                      value={formData.details}
                      onChange={handleChange}
                      required
                      className="form-input form-textarea"
                      placeholder="Tell us about your project, goals, and any specific requirements..."
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Budget */}
                    <div>
                      <label htmlFor="budget" className="form-label">
                        Budget Range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="form-input form-select"
                      >
                        {budgets.map((budget) => (
                          <option key={budget.value} value={budget.value}>
                            {budget.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Source */}
                    <div>
                      <label htmlFor="source" className="form-label">
                        How did you hear about us?
                      </label>
                      <select
                        id="source"
                        name="source"
                        value={formData.source}
                        onChange={handleChange}
                        className="form-input form-select"
                      >
                        {sources.map((source) => (
                          <option key={source.value} value={source.value}>
                            {source.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-primary w-full md:w-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-[var(--color-shadow-grey-50)] rounded-2xl p-8 sticky top-28">
                <h3 className="heading-sm mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  {/* Email */}
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[var(--color-pearl-aqua-600)] shadow-sm flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-[var(--color-shadow-grey-500)] mb-1">Email</p>
                      <a href="mailto:hello@rahdel.lk" className="text-[var(--color-shadow-grey-800)] font-medium hover:text-[var(--color-pearl-aqua-600)] transition-colors">
                        hello@rahdel.lk
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[var(--color-pearl-aqua-600)] shadow-sm flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-[var(--color-shadow-grey-500)] mb-1">Phone</p>
                      <div className="flex flex-col gap-1">
                        <a href="tel:+94761152225" className="text-[var(--color-shadow-grey-800)] font-medium hover:text-[var(--color-pearl-aqua-600)] transition-colors">
                          +94 76 115 2225
                        </a>
                        <a href="tel:+94763831156" className="text-[var(--color-shadow-grey-800)] font-medium hover:text-[var(--color-pearl-aqua-600)] transition-colors">
                          +94 76 383 1156
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[var(--color-pearl-aqua-600)] shadow-sm flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-[var(--color-shadow-grey-500)] mb-1">Address</p>
                      <p className="text-[var(--color-shadow-grey-800)] font-medium leading-relaxed">
                        Sethsiri Mawatha,<br />
                        Attidiya Rd, Ratmalana,<br />
                        Sri Lanka
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="mt-8 pt-8 border-t border-[var(--color-shadow-grey-200)]">
                  <p className="text-sm text-[var(--color-shadow-grey-500)] mb-4">Follow us</p>
                  <div className="flex gap-3">
                    <a
                      href="https://instagram.com/rahdel.lk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[var(--color-shadow-grey-500)] hover:bg-[var(--color-pearl-aqua-500)] hover:text-white transition-all duration-300 shadow-sm"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </a>
                    <a
                      href="https://facebook.com/rahdel.lk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[var(--color-shadow-grey-500)] hover:bg-[var(--color-pearl-aqua-500)] hover:text-white transition-all duration-300 shadow-sm"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </a>
                    <a
                      href="https://linkedin.com/company/rahdel.lk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[var(--color-shadow-grey-500)] hover:bg-[var(--color-pearl-aqua-500)] hover:text-white transition-all duration-300 shadow-sm"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                    <a
                      href="https://x.com/rahdel.lk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[var(--color-shadow-grey-500)] hover:bg-[var(--color-pearl-aqua-500)] hover:text-white transition-all duration-300 shadow-sm"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Response Time */}
                <div className="mt-8 p-4 bg-[var(--color-pearl-aqua-50)] rounded-xl">
                  <div className="flex gap-3">
                    <svg className="w-5 h-5 text-[var(--color-pearl-aqua-600)] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-sm text-[var(--color-pearl-aqua-800)]">
                      <strong>Response within 24 hours.</strong> We read every message and will get back to you as soon as possible.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
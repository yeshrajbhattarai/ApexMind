const services = [
  {
    number: '01',
    title: 'Full-Stack Web Development',
    description: 'End-to-end web applications built with Django and React — from database design to deployed product.',
    featured: false,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Booking & Business Management Systems',
    description: 'Custom booking flows, enquiry handling, and admin dashboards tailored to how your business actually operates — proven in production with ZenHillsJourneys.',
    featured: false,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Secure Backend & REST APIs',
    description: 'Authentication, role-based access control, and well-structured REST APIs your application can actually rely on.',
    featured: false,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Database Design & Architecture',
    description: 'Clean, scalable schemas using PostgreSQL, Supabase, or MongoDB — built for how your data will actually grow.',
    featured: false,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
  },
  {
    number: '05',
    title: 'Practical ML & AI Integration',
    description: 'Predictive models and classification systems integrated directly into your application, where they add real value.',
    featured: false,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" /><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
]

function Services() {
  return (
    <section id="services" className="py-20 md:py-28 px-6 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12 md:mb-16">
          <span className="text-accent text-sm font-semibold tracking-wide uppercase">Services</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mt-3">What I build</h2>
          <p className="mt-4 text-muted text-lg">Focused on what small businesses actually need, not a generic everything-list.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.number}
              className={
                service.featured
                  ? 'group p-6 md:p-7 rounded-2xl border-2 border-accent bg-accent/5 hover:shadow-xl hover:shadow-accent/10 transition-all md:col-span-2 lg:col-span-1 lg:row-span-1'
                  : 'group p-6 rounded-2xl border border-surface bg-bg hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all'
              }
            >
              {service.featured && (
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wide bg-accent text-white px-2.5 py-1 rounded-full mb-4">
                  Core Specialty
                </span>
              )}
              <div className={`inline-flex items-center justify-center w-11 h-11 rounded-xl mb-4 ${service.featured ? 'bg-accent text-white' : 'bg-surface text-accent'}`}>
                {service.icon}
              </div>
              <span className="text-sm font-mono text-accent/60 font-semibold">{service.number}</span>
              <h3 className="font-display font-semibold text-lg mt-2 mb-2">{service.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
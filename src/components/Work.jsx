const featured = {
  name: 'ZenHillsJourneys',
  tag: 'Live · Production',
  description: 'A full production travel booking platform built for a real Sikkim-based tourism business — handling bookings, enquiries, and automated email notifications end to end.',
  stack: ['React', 'Django REST Framework', 'Vercel', 'Cloudinary'],
  link: 'https://zenhillsjourneys.com',
  linkLabel: 'Visit live site',
}

const otherProjects = [
  {
    name: 'MediChain',
    tag: 'Internship Project',
    description: 'A consent-based Electronic Health Record system with role-based access control, SHA-256 data integrity validation, and a CKD risk prediction module.',
    stack: ['Django', 'PostgreSQL', 'React'],
    link: 'https://medichain-frontend-liard.vercel.app',
    linkLabel: 'View demo',
  },
  {
    name: 'AgroAI',
    tag: 'Research Project',
    description: 'A deep learning system for tomato leaf disease detection, using transfer learning on real field image data to classify crop health.',
    stack: ['TensorFlow', 'EfficientNet', 'MobileNet'],
    link: null,
    linkLabel: null,
  },
]

function Work() {
  return (
    <section id="work" className="py-20 md:py-28 px-6 bg-surface/40 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12 md:mb-16">
          <span className="text-accent text-sm font-semibold tracking-wide uppercase">Featured Work</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mt-3">Real projects, real businesses</h2>
          <p className="mt-4 text-muted text-lg">Not concept mockups — things that are actually live or actually shipped.</p>
        </div>

        <div className="rounded-2xl border border-surface bg-bg p-8 md:p-10 mb-6 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all">
          <div className="flex items-center gap-2 mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-xs font-medium text-muted uppercase tracking-wide">{featured.tag}</span>
          </div>
          <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">{featured.name}</h3>
          <p className="text-muted text-sm sm:text-[15px] leading-relaxed max-w-2xl mb-5">{featured.description}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {featured.stack.map((tech) => (
              <span key={tech} className="text-xs font-medium bg-surface text-muted px-3 py-1 rounded-full">{tech}</span>
            ))}
          </div>
          <a href={featured.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent font-medium hover:text-accent-2 transition-colors">{featured.linkLabel} <span aria-hidden="true">→</span></a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {otherProjects.map((project) => (
            <div key={project.name} className="rounded-2xl border border-surface bg-bg p-6 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all">
              <span className="text-xs font-medium text-muted uppercase tracking-wide">{project.tag}</span>
              <h3 className="font-display text-xl font-bold mt-2 mb-2">{project.name}</h3>
              <p className="text-muted text-sm leading-relaxed mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.stack.map((tech) => (
                  <span key={tech} className="text-xs font-medium bg-surface text-muted px-2.5 py-1 rounded-full">{tech}</span>
                ))}
              </div>
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-accent text-sm font-medium hover:text-accent-2 transition-colors">{project.linkLabel} <span aria-hidden="true">→</span></a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work
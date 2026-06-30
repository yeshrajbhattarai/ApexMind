const stack = ['Python', 'Django', 'Django REST Framework', 'React', 'PostgreSQL', 'Supabase', 'MongoDB', 'Tailwind CSS', 'Vercel', 'Git']

function About() {
  return (
    <section id="about" className="py-20 md:py-28 px-6 scroll-mt-20">
      <div className="max-w-5xl mx-auto grid md:grid-cols-[1.1fr_0.9fr] gap-12 md:gap-16">
        <div>
          <span className="text-accent text-sm font-semibold tracking-wide uppercase">About</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mt-3 mb-6">
            Based in Gangtok, building for businesses that need it done right
          </h2>
          <div className="space-y-4 text-muted text-sm sm:text-[15px] leading-relaxed">
            <p>
              I'm Yash, a full-stack developer running ApexMind Technologies as an independent
              freelance practice. I'm currently completing my Master's in Computer Applications
              at Sikkim Manipal Institute of Technology, after a Bachelor's in Computer Applications
              from The ICFAI University, Sikkim.
            </p>
            <p>
              My background spans production travel booking systems, healthcare data platforms,
              and government software — built through real client work and development internships,
              not just coursework. I care about shipping things that actually run for real users,
              not just things that demo well.
            </p>
            <p>
                understand the local business landscape — and I work
              directly with you, with no account managers or relay between you and the person
              actually writing your code.
            </p>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-ink mb-4">Tools & technologies I work with</p>
          <div className="flex flex-wrap gap-2">
            {stack.map((tech) => (
              <span key={tech} className="text-sm font-medium bg-surface text-muted px-3.5 py-1.5 rounded-full">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-surface p-6">
            <p className="text-sm font-semibold text-ink mb-1">Currently</p>
            <p className="text-muted text-sm leading-relaxed">
              Available for new work starting immediately.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
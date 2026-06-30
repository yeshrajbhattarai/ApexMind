const points = [
  { title: 'Direct access', description: "You work with me directly — no account managers, no relay between you and the person writing your code." },
  { title: 'Production-first', description: 'Every project I take on is built to actually deploy and run for real users, not just demo well.' },
  { title: 'Honest scope', description: "Clear pricing and timelines agreed upfront, so there's no scope creep eating into your budget." },
]

function WhyChoose() {
  return (
    <section className="py-20 md:py-28 px-6 bg-dark text-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-accent text-sm font-semibold tracking-wide uppercase">Why work with me</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mt-3 mb-5">
            One developer, full accountability
          </h2>
          <p className="text-white/60 leading-relaxed">
            I'm a freelance full-stack developer, not an agency pretending to be one.
            That means every decision on your project goes through one person who's
            personally accountable for it shipping correctly.
          </p>
        </div>

        <div className="space-y-5">
          {points.map((point) => (
            <div key={point.title} className="rounded-xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition-colors">
              <h3 className="font-display font-semibold text-lg mb-1.5">{point.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChoose
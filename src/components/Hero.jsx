import useTypewriter from '../hooks/useTypewriter'
import CodeWindow from './CodeWindow'
import logo from '../assets/logo variations/mainlogo-nobg.png'

const words = ['web apps', 'full-stack apps', 'booking systems', 'AI-powered tools']

function Hero() {
  const typed = useTypewriter(words)

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 [background-image:radial-gradient(circle,#d4d4d8_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black_30%,transparent_90%)]" />
        <div className="absolute top-[-15%] left-[5%] w-[500px] h-[500px] bg-gradient-to-br from-accent/30 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-[5%] right-[5%] w-[450px] h-[450px] bg-gradient-to-bl from-accent-2/25 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-20 pb-16 md:pt-28 md:pb-24 grid md:grid-cols-2 gap-10 md:gap-12 items-center">
        <div className="min-w-0 text-center md:text-left">
          <span className="inline-flex items-center gap-2 bg-surface text-muted text-xs md:text-sm font-medium px-4 py-1.5 rounded-full mb-5 md:mb-6">
            <span className="w-2 h-2 rounded-full bg-accent"></span>
            Freelance Full-Stack Developer
          </span>

          <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
            <span className="block">Ready to build a</span>
            <span className="block min-h-[1.2em] text-accent">
              {typed}
              <span className="inline-block w-[3px] h-[0.9em] bg-accent ml-1 animate-pulse align-middle" />
              <span className="text-ink">?</span>
            </span>
          </h1>

          <p className="mt-5 md:mt-6 text-base md:text-lg text-muted max-w-xl mx-auto md:mx-0">
            I design and build production-ready web applications and booking systems for small businesses, using Django, React, and PostgreSQL.
          </p>
          <div className="mt-8 md:mt-10 flex flex-wrap items-center justify-center md:justify-start gap-4">
            <a href="#contact" className="bg-accent text-white font-medium px-6 py-3 rounded-lg shadow-lg shadow-accent/25 hover:bg-accent-2 hover:shadow-accent-2/25 transition-all inline-flex items-center gap-2">
              Start a project <span aria-hidden="true">→</span>
            </a>
            <a href="#work" className="text-ink font-medium px-6 py-3 rounded-lg border border-surface hover:bg-surface transition-colors">See my work</a>
          </div>
        </div>

        <div className="min-w-0 flex justify-center md:justify-end">
          <img src={logo} alt="ApexMind Technologies" className="w-56 sm:w-92 md:w-full md:max-w-md object-contain" />
        </div>
      </div>
    </section>
  )
}

export default Hero
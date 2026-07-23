import { lazy, Suspense } from 'react'
import { ArrowRight } from 'lucide-react'
import { m } from 'motion/react'
import useTypewriter from '../../lib/hooks/useTypewriter'
import useCanRender3D from '../../lib/hooks/useCanRender3D'
import { fadeUp, staggerContainer } from '../../lib/animations/variants'
import { heroStats, heroWords } from '../../data/hero'
import Button from '../ui/Button'
import Container from '../ui/Container'

const HeroCanvas = lazy(() => import('../3d/HeroCanvas'))
const heroStagger = staggerContainer(0.12)

function HeroFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-accent/40 via-accent/10 to-transparent blur-2xl" />
    </div>
  )
}

function TypedWord() {
  const typed = useTypewriter(heroWords)
  return (
    <>
      {typed}
      <span className="inline-block w-[3px] h-[0.9em] bg-accent ml-1 animate-pulse align-middle" />
    </>
  )
}

function Hero() {
  const canRender3D = useCanRender3D()

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 [background-image:radial-gradient(circle,#ffffff12_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black_30%,transparent_90%)]" />
        <div className="absolute top-[-15%] left-[5%] w-[500px] h-[500px] bg-accent/25 rounded-full blur-[120px]" />
      </div>

      <Container className="pt-24 pb-16 md:pt-32 md:pb-24 grid md:grid-cols-2 gap-10 md:gap-12 items-center">
        <m.div
          className="min-w-0 text-center md:text-left"
          initial="hidden"
          animate="visible"
          variants={heroStagger}
        >
          <m.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 bg-surface border border-border text-muted text-xs md:text-sm font-medium px-4 py-1.5 rounded-full mb-5 md:mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-status" />
            </span>
            Available for new projects
          </m.span>

          <m.h1
            variants={fadeUp}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]"
          >
            <span className="block">Full-stack developer,</span>
            <span className="block min-h-[1.2em] text-accent">
              building <TypedWord />
            </span>
          </m.h1>

          <m.p variants={fadeUp} className="mt-5 md:mt-6 text-base md:text-lg text-muted max-w-xl mx-auto md:mx-0">
            I design and build production-ready web applications and booking systems for small
            businesses, using Django, React, and PostgreSQL.
          </m.p>

          <m.div
            variants={fadeUp}
            className="mt-8 md:mt-10 flex flex-wrap items-center justify-center md:justify-start gap-4"
          >
            <Button as="a" href="#contact" variant="primary">
              Start a project <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button as="a" href="#work" variant="outline" magnetic={false}>
              See my work
            </Button>
          </m.div>

          <m.div
            variants={fadeUp}
            className="mt-10 md:mt-12 grid grid-cols-3 gap-6 max-w-md mx-auto md:mx-0"
          >
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-xl md:text-2xl font-bold text-ink">{stat.value}</p>
                <p className="text-xs text-muted mt-1">{stat.label}</p>
              </div>
            ))}
          </m.div>
        </m.div>

        <div className="min-w-0 h-[280px] sm:h-[360px] md:h-[480px] relative">
          {canRender3D ? (
            <Suspense fallback={<HeroFallback />}>
              <HeroCanvas />
            </Suspense>
          ) : (
            <HeroFallback />
          )}
        </div>
      </Container>
    </section>
  )
}

export default Hero

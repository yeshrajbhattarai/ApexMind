import { lazy, Suspense } from 'react'
import { MotionProvider } from './lib/animations/MotionProvider'
import Navbar from './components/sections/Navbar'
import Hero from './components/sections/Hero'

const Services = lazy(() => import('./components/sections/Services'))
const Skills = lazy(() => import('./components/sections/Skills'))
const Work = lazy(() => import('./components/sections/Work'))
const Timeline = lazy(() => import('./components/sections/Timeline'))
const About = lazy(() => import('./components/sections/About'))
const Process = lazy(() => import('./components/sections/Process'))
const WhyChoose = lazy(() => import('./components/sections/WhyChoose'))
const Testimonials = lazy(() => import('./components/sections/Testimonials'))
const Comparison = lazy(() => import('./components/sections/Comparison'))
const Faq = lazy(() => import('./components/sections/Faq'))
const CtaBanner = lazy(() => import('./components/sections/CtaBanner'))
const Footer = lazy(() => import('./components/sections/Footer'))

function App() {
  return (
    <MotionProvider>
      <Navbar />
      <Hero />
      <Suspense fallback={null}>
        <Services />
        <Skills />
        <Work />
        <Timeline />
        <About />
        <Process />
        <WhyChoose />
        <Testimonials />
        <Comparison />
        <Faq />
        <CtaBanner />
        <Footer />
      </Suspense>
    </MotionProvider>
  )
}

export default App

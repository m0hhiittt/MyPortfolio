import { useCallback, useEffect, useState } from 'react'

import Architecture from './components/Architecture'
import Background from './components/Background'
import BackToTop from './components/BackToTop'
import Contact from './components/Contact'
import CustomCursor from './components/CustomCursor'
import DevOps from './components/DevOps'
import Experience from './components/Experience'
import FeaturedProject from './components/FeaturedProject'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Intro from './components/Intro'
import KeywordBands from './components/KeywordBands'
import Projects from './components/Projects'
import Reveal from './components/Reveal'
import ScrollProgress from './components/ScrollProgress'
import Stats from './components/Stats'
import TechStack from './components/TechStack'

// App = the whole page. Each section is its own component in /components,
// and the text they show comes from /data/portfolio.ts.
export default function App() {
  // Visitors who turned off animations in their OS skip the intro screen
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // `ready` becomes true when the intro screen finishes.
  // The "go" class then switches on the hero entrance animations (see index.css).
  const [ready, setReady] = useState(reducedMotion)
  const handleIntroDone = useCallback(() => setReady(true), [])

  // No scrolling while the intro is showing
  useEffect(() => {
    document.body.style.overflow = ready ? '' : 'hidden'
  }, [ready])

  return (
    <div className={ready ? 'go' : ''}>
      {!reducedMotion && <Intro onDone={handleIntroDone} />}

      <Background />
      <CustomCursor />
      <ScrollProgress />
      <Header />

      <main>
        <Hero />
        <Reveal><Stats /></Reveal>
        <Reveal><TechStack /></Reveal>
        <Reveal><FeaturedProject /></Reveal>
        <Reveal><Architecture /></Reveal>
        <Reveal><KeywordBands /></Reveal>
        <Reveal><Experience /></Reveal>
        <Reveal><Projects /></Reveal>
        <Reveal><DevOps /></Reveal>
        <Reveal><Contact /></Reveal>
      </main>

      <Reveal><Footer /></Reveal>
      <BackToTop />
    </div>
  )
}

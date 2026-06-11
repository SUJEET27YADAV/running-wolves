import { useState, useEffect } from "react"
import Sidebar from "./components/Sidebar"
import Loader from "./components/Loader"
import Hero from "./components/Hero"
import WhyRunningWolves from "./components/WhyRunningWolves"
import MeetCornelius from "./components/MeetCornelius"
import WhatWeCreate from "./components/WhatWeCreate"
import CommunityImpact from "./components/CommunityImpact"
import FutureVision from "./components/FutureVision"
import FinalCTA from "./components/FinalCTA"
import Footer from "./components/Footer"
import BackToTop from "./components/BackToTop"
import { useActiveSection } from "./hooks/useActiveSection"

function App() {
  const [loaded, setLoaded] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const activeSection = useActiveSection()

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight * 0.8
      setPastHero(window.scrollY > heroHeight)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen">
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}

      <div className={`transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}>
        <Sidebar
          open={sidebarOpen}
          onToggle={() => setSidebarOpen((v) => !v)}
          onClose={() => setSidebarOpen(false)}
          pastHero={pastHero}
          activeSection={activeSection}
        />
        <main className="lg:ml-16 transition-all duration-300">
          <Hero />
          <WhyRunningWolves />
          <MeetCornelius />
          <WhatWeCreate />
          <CommunityImpact />
          <FutureVision />
          <FinalCTA />
          <Footer />
        </main>
        <BackToTop />
      </div>
    </div>
  )
}

export default App

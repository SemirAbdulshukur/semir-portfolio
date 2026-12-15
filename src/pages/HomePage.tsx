import Footer from '../components/Footer'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Expertise from '../sections/Expertise'
import Services from '../sections/Services'
import Process from '../sections/Process'
import Projects from '../sections/Projects'
import Contact from '../sections/Contact'

export default function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Expertise />
        <Services />
        <Process />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

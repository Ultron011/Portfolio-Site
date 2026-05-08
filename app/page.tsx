import { Nav } from '@/components/nav'
import { Hero } from '@/components/hero'
import { Experience } from '@/components/experience'
import { Projects } from '@/components/projects'
import { Contact } from '@/components/contact'

export default function Page() {
  return (
    <main>
      <Nav />
      <Hero />
      <div className="relative">
        <Experience />
        <Projects />
        <Contact />
      </div>
    </main>
  )
}

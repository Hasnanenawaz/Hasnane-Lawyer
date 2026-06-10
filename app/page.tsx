import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Experience } from '@/components/sections/experience'
import { Achievements } from '@/components/sections/achievements'
import { Publications } from '@/components/sections/publications'
import { Skills } from '@/components/sections/skills'
import { BlogPreview } from '@/components/sections/blog-preview'
import { Contact } from '@/components/sections/contact'

function Divider() {
  return <div className="section-divider" />
}

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Divider />
      <About />
      <Divider />
      <Experience />
      <Divider />
      <Achievements />
      <Divider />
      <Publications />
      <Divider />
      <Skills />
      <Divider />
      <BlogPreview />
      <Contact />
    </main>
  )
}

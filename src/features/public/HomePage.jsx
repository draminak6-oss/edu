import { GraduationCap } from 'lucide-react'

export function HomePage() {
  return (
    <main className="shell">
      <section className="hero" aria-labelledby="project-title">
        <span className="brand-mark" aria-hidden="true">
          <GraduationCap size={28} />
        </span>
        <p className="eyebrow">Phase 2 foundation</p>
        <h1 id="project-title">EDU Platform</h1>
        <p className="lede">
          React and Vite are initialized. Authentication, curriculum data, and public pages will be added in later approved phases.
        </p>
        <a className="button" href="https://github.com/draminak6-oss/edu">View repository</a>
      </section>
    </main>
  )
}

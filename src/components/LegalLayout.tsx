import { useEffect } from 'react'
import type { ReactNode } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import OrganicBlob from './ui/OrganicBlob'

export interface LegalSection {
  id: string
  title: string
  body: ReactNode
}

interface LegalLayoutProps {
  badge: string
  title: string
  intro: ReactNode
  effectiveDate: string
  sections: LegalSection[]
  documentTitle: string
}

/**
 * Shared layout for legal documents (Privacy Policy, Terms, Account Deletion).
 * Content is plain, static text so it is readable by app-store reviewers and crawlers.
 */
export default function LegalLayout({
  badge,
  title,
  intro,
  effectiveDate,
  sections,
  documentTitle,
}: LegalLayoutProps) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = `${documentTitle} | BlueDot`
    // Respect in-page anchors such as /privacy-policy#delete-account
    if (window.location.hash) {
      const el = document.getElementById(window.location.hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return () => {
          document.title = previousTitle
        }
      }
    }
    window.scrollTo(0, 0)
    return () => {
      document.title = previousTitle
    }
  }, [documentTitle])

  return (
    <div className="min-h-screen transition-colors duration-300 relative overflow-hidden">
      <Navbar />

      <OrganicBlob color="ocean" position="top-right" size="xl" opacity={0.12} />
      <OrganicBlob color="leaf" position="bottom-left" size="lg" opacity={0.1} />

      <section className="pt-28 sm:pt-32 pb-8 sm:pb-10 relative z-10">
        <div className="legal-hero max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-5 sm:px-6 py-2 bg-[#3551B4]/10 dark:bg-[#3c4faf]/20 text-[#3551B4] dark:text-[#3c4faf] rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wide mb-6 sm:mb-8">
            {badge}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-forest mb-6 break-words">{title}</h1>
          <p className="text-sm text-forest-light">Effective date: {effectiveDate}</p>
        </div>
      </section>

      <section className="pb-12 sm:pb-20 relative z-10">
        <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8">
          <article className="legal-content backdrop-blur-md border border-card rounded-2xl sm:rounded-3xl px-4 py-6 sm:p-8 md:p-12 shadow-xl bg-white/95 dark:bg-[#0f3433]/70 text-forest">
            <div className="text-base sm:text-lg text-forest-light leading-relaxed space-y-4 mb-8 sm:mb-10">{intro}</div>

            <nav aria-label="Contents" className="mb-10 sm:mb-12 rounded-2xl bg-[#3551B4]/5 dark:bg-white/5 p-4 sm:p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-forest mb-4">Contents</h2>
              <ol className="list-decimal list-inside grid sm:grid-cols-2 gap-x-6 gap-y-2 text-forest-light">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="hover:text-[#3551B4] dark:hover:text-[#e8bb49] underline-offset-4 hover:underline">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="space-y-10 sm:space-y-12">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} className="scroll-mt-28">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-forest mb-4">
                    {i + 1}. {s.title}
                  </h2>
                  <div className="text-[15px] sm:text-base text-forest-light leading-relaxed space-y-4">{s.body}</div>
                </section>
              ))}
            </div>
          </article>
        </div>
      </section>

      <Footer />
    </div>
  )
}

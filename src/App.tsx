import { Hero } from '@/components/sections/Hero'
import { PainPoints } from '@/components/sections/PainPoints'
import { AboutPhoto } from '@/components/sections/AboutPhoto'
import { ProcessStages } from '@/components/sections/ProcessStages'
import { Method } from '@/components/sections/Method'
import { Principles } from '@/components/sections/Principles'
import { MainOffer } from '@/components/sections/MainOffer'
import { Faq } from '@/components/sections/Faq'
import { Contact } from '@/components/sections/Contact'
import { INTRO_MESSAGE, whatsappLink } from '@/lib/contact'

export default function App() {
  return (
    <div className="min-h-screen text-center">
      <header className="absolute inset-x-0 top-0 z-20 px-6 py-5 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-10">
          <a href="#" className="font-serif text-lg tracking-wide text-ink">
            מלקם אלמו
          </a>
          <nav className="hidden items-center gap-6 text-sm text-ink-muted sm:flex">
            <a href="#process" className="hover:text-ink">
              התהליך
            </a>
            <a href="#about" className="hover:text-ink">
              אודות
            </a>
            <a href="#faq" className="hover:text-ink">
              שאלות
            </a>
            <a
              href={whatsappLink(INTRO_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink"
            >
              צור קשר
            </a>
          </nav>
        </div>
      </header>

      <main>
        <Hero />
        <PainPoints />
        <AboutPhoto />
        <ProcessStages />
        <Method />
        <Principles />
        <MainOffer />
        <Faq />
        <Contact />
      </main>

      <footer className="bg-ink px-6 py-6 text-center text-sm text-cream/70">
        © {new Date().getFullYear()} מלקם אלמו, אימון רגשי בשיטת MBTR
      </footer>
    </div>
  )
}

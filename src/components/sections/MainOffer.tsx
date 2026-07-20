import { Button } from '@/components/ui/button'
import { INTRO_MESSAGE, whatsappLink } from '@/lib/contact'

export function MainOffer() {
  return (
    <section className="bg-cream-dark/60 px-6 py-14 lg:py-16">
      <div className="mx-auto max-w-lg text-center">
        <div className="rounded-2xl border border-gold/35 bg-[#F9F7F2]/95 px-6 py-6 shadow-sm">
          <p className="text-sm text-ink-soft">בוא נדבר</p>
          <p className="mt-2 font-serif text-3xl text-ink sm:text-4xl">15 מפגשים</p>
          <p className="mt-2 text-base text-ink-muted sm:text-lg">
            של אימון רגשי בליווי שלי
          </p>
          <p className="mt-1 text-base text-ink-muted sm:text-lg">
            במחיר סימלי ומיוחד
          </p>
        </div>

        <Button asChild size="lg" className="mt-6">
          <a
            href={whatsappLink(INTRO_MESSAGE)}
            target="_blank"
            rel="noreferrer"
          >
            לשיחת התאמה בוואטסאפ
          </a>
        </Button>
      </div>
    </section>
  )
}

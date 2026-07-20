import { Button } from '@/components/ui/button'
import { INTRO_MESSAGE, whatsappLink } from '@/lib/contact'

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden">
      <img
        src="/images/hands.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-sand/80" />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 py-20 text-center text-ink lg:py-28">
        <h2 className="font-serif text-3xl leading-tight tracking-wide sm:text-4xl lg:text-5xl">
          First you have the wood
          <br />
          and then you have fire
        </h2>
        <p className="mt-6 max-w-md text-base leading-relaxed text-ink-muted sm:text-lg">
          מוכנה להתחיל? בואי נדבר בשיחת התאמה קצרה בוואטסאפ, בלי לחץ ובלי
          התחייבות. נבדוק יחד אם התהליך מדויק עבורך.
        </p>
        <Button asChild size="lg" className="mt-8">
          <a
            href={whatsappLink(INTRO_MESSAGE)}
            target="_blank"
            rel="noreferrer"
          >
            שיחת התאמה בוואטסאפ
          </a>
        </Button>
      </div>
    </section>
  )
}

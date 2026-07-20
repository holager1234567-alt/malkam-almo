import { Button } from '@/components/ui/button'
import { INTRO_MESSAGE, whatsappLink } from '@/lib/contact'

export function Hero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden bg-cream">
      <img
        src="/images/hero-bg.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-cream/60" />

      <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-3xl flex-col items-center justify-center gap-6 px-6 py-28 text-center sm:py-32">
        <div className="space-y-3">
          <h1 className="text-4xl leading-[1.15] text-ink sm:text-5xl lg:text-[3.4rem]">
            היי, אני מלקם
            <span className="mt-2 block text-2xl font-normal text-ink-muted sm:text-3xl lg:text-[2rem]">
              מאמנת רגשית מוסמכת
            </span>
          </h1>
        </div>

        <p className="max-w-md text-base leading-relaxed text-ink-muted sm:text-lg">
          אני מזמינה אתכם לעבור ביחד איתי מסע לשינוי אמיתי
          <br />
          לדבר את עצמם
          <br />
          ונפץ אמונות מגבילות בחייהם
        </p>

        <div className="w-full max-w-md rounded-2xl border border-gold/35 bg-[#F9F7F2]/90 px-5 py-5 shadow-sm backdrop-blur-sm">
          <p className="font-serif text-3xl text-ink sm:text-4xl">15 מפגשים</p>
          <p className="mt-2 text-base text-ink-muted sm:text-lg">
            של אימון רגשי בליווי שלי
          </p>
          <p className="mt-1 text-base text-ink-muted sm:text-lg">
            במחיר סימלי ומיוחד
          </p>
        </div>

        <div className="flex flex-col items-center gap-3">
          <Button asChild size="lg">
            <a
              href={whatsappLink(INTRO_MESSAGE)}
              target="_blank"
              rel="noreferrer"
            >
              לשיחת התאמה בוואטסאפ
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a
              href={whatsappLink(INTRO_MESSAGE)}
              target="_blank"
              rel="noreferrer"
            >
              אני רוצה לשמוע עוד על התהליך
            </a>
          </Button>
        </div>
      </div>

      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 z-10 h-10 w-full text-cream sm:h-12"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,24 C240,48 480,0 720,24 C960,48 1200,0 1440,24 L1440,48 L0,48 Z"
        />
      </svg>
    </section>
  )
}

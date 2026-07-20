import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { INTRO_MESSAGE, whatsappLink } from '@/lib/contact'

const feelingCards = [
  'זקוקים לעזרה של גורם חיצוני עם עין נקייה ולא שיפוטית',
  'שעשיתם הכל בגבול היכולת שלכם לשנות את חייכם ואתם מבינים שאתם לא יכולים יותר לבד',
  'שאתם תקועים ורוצים להשתנות אך לא מבינים איך',
  'אתם רוצים להגשים חלום שכרגע מרגיש בלתי אפשרי',
  'אתם לא במשבר אך רוצים לגלות עוד רבדים על עצמכם להבין למה אתם פועלים ולמה החיים שלכם נראים כמו שהם נראים',
]

const ROTATE_MS = 4500

function RotatingCards() {
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setVisible(false)
      window.setTimeout(() => {
        setActive((current) => (current + 1) % feelingCards.length)
        setVisible(true)
      }, 350)
    }, ROTATE_MS)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="relative mx-auto mt-12 h-44 max-w-3xl sm:mt-14 sm:h-40">
      <div
        className="absolute inset-x-10 top-5 bottom-0 rounded-sm border border-sage/10 bg-white/40 shadow-sm sm:inset-x-14"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-6 top-2.5 bottom-2 rounded-sm border border-sage/10 bg-white/60 shadow-sm sm:inset-x-10"
        aria-hidden="true"
      />

      <div
        className={cn(
          'absolute inset-x-2 top-0 flex min-h-[9.5rem] items-center justify-center rounded-sm border border-sage/15 bg-white/95 px-5 py-6 shadow-md transition-all duration-500 sm:inset-x-6 sm:min-h-[9rem] sm:px-8',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
        )}
      >
        <p className="text-base leading-relaxed text-ink sm:text-lg">
          {feelingCards[active]}
        </p>
      </div>

      <p className="sr-only" aria-live="polite">
        {feelingCards[active]}
      </p>
    </div>
  )
}

export function PainPoints() {
  return (
    <section id="offer" className="relative bg-cream px-6 py-20 lg:py-28">
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <h2 className="font-serif text-2xl text-sage-light sm:text-3xl lg:text-4xl">
          האם אתם מרגישים בחייכם ש......
        </h2>

        <RotatingCards />

        <h3 className="mt-16 font-serif text-2xl text-sage-light sm:mt-20 sm:text-3xl">
          אם כן שתדעי שאתה/ה לא לבד
        </h3>

        <div className="mx-auto mt-10 max-w-3xl space-y-6 text-base leading-relaxed text-ink sm:text-lg">
          <p>
            באימון רגשי אני לא מחפשת &apos;לתקן&apos; אותך, כי אתם לא מקולקלים.
            <br />
            יחד ניצור מרחב שבו אפשר לפרוס את הקשרים, לפגוש את הכאב בעיניים
            טובות, ולבנות מחדש מערכת יחסים אוהבת ובטוחה עם עצמך.
          </p>
          <p>
            תהליך האימון מבוסס על שיטה הלוקחת אתכם פנימה ומייצרת היכרות עם שלושה
            רבדים מרכזיים:
          </p>
          <div className="space-y-4">
            <p>
              <span className="font-medium">הרובד הרגשי</span> – רגשות ותחושות
              שאנחנו ממחזרים בחיינו.
            </p>
            <p>
              <span className="font-medium">הרובד המנטלי</span> – צורת החשיבה
              שלנו והתפיסות שיש לנו לגבי החיים.
            </p>
            <p>
              <span className="font-medium">הרובד הרוחני</span> – התבוננות על
              המסע שבאנו לעבור, מטרת החיים, המתנות שיש בתוכנו ומה שאנחנו רוצים
              להשאיר פה אחרינו.
            </p>
          </div>
        </div>

        <Button asChild size="lg" className="mt-12 sm:mt-14">
          <a
            href={whatsappLink(INTRO_MESSAGE)}
            target="_blank"
            rel="noreferrer"
          >
            הגיע הזמן לבחור בעצמי
          </a>
        </Button>
      </div>
    </section>
  )
}

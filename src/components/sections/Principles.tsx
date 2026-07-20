import { Anchor } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const principles = [
  {
    title: 'אתה לא תלוי באף אחד',
    description:
      'הכוח לבחור, להרגיש ולהתקדם נמצא אצלך. האימון מחזק עצמאות פנימית, לא תלות במאמנת או באחרים.',
  },
  {
    title: 'אף אחד לא חייב לך כלום',
    description:
      'שחרור ציפיות מאחרים פותח מרחב לחיים שלמים יותר. האחריות על האושר והשינוי שלך, בידיים שלך.',
  },
  {
    title: 'אנחנו פה להתפתח',
    description:
      'כל רגע הוא הזדמנות לצמיחה. גם כשקשה, אפשר ללמוד, להתרכך, ולהתפתח לכיוון שמדויק לך.',
  },
  {
    title: 'שום דבר לא מקרי',
    description:
      'מה שמופיע בחיים שלך מזמין אותך להקשיב. כשמסתכלים כך, גם האתגרים הופכים לשער להתפתחות.',
  },
]

export function Principles() {
  return (
    <section id="principles" className="bg-cream-dark/30 px-6 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl text-ink sm:text-4xl">
          ארבעת עקרונות השיטה
        </h2>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {principles.map((item) => (
            <Card key={item.title} className="text-center">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15">
                  <Anchor className="h-5 w-5 text-ink-muted" strokeWidth={1.5} />
                </div>
                <CardTitle className="mt-2 text-lg sm:text-xl">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed sm:text-[0.95rem]">
                  {item.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

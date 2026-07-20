import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    q: 'מה זה אימון רגשי מנטלי בשיטת MBTR?',
    a: 'זה תהליך אישי שמתמקד בזיהוי דפוסי חשיבה, רגשות ותחושות גוף. השיטה של מעיין בן ציון עוזרת לך להבין מה מנהל אותך מבפנים, ולבחור אחרת, מתוך אחריות אישית.',
  },
  {
    q: 'כמה מפגשים יש ומה העלות?',
    a: 'התהליך כולל 15 מפגשים אישיים, אחת לשבוע. מכיוון שהאימון מתקיים במסגרת סטאז׳, העלות למפגש היא סמלית, כדי לאפשר כניסה נגישה לתהליך עמוק.',
  },
  {
    q: 'יש התחייבות מראש?',
    a: 'לא. אפשר להתחיל במפגש ראשון ולבחון יחד אם יש התאמה. חשוב לי שתרגישי בטוחה ומדויקת לפני שממשיכים.',
  },
  {
    q: 'איפה מתקיימים המפגשים?',
    a: 'המפגשים מתקיימים בזום או בקליניקה בקרית מלאכי, לפי מה שנוח ומדויק לך.',
  },
  {
    q: 'למי זה מתאים?',
    a: 'למי שמרגישה שמשהו בחיים תקוע או חוזר על עצמו, ורוצה מרחב אמיתי להקשיב לעצמה ולהתפתח. האימון מתאים למי שמוכנה לקחת אחריות על השינוי שלה.',
  },
  {
    q: 'איך מתחילים?',
    a: 'פשוט משאירים פרטים או כותבים בוואטסאפ לשיחת התאמה קצרה. נכיר אחת את השנייה, נבין מה את מחפשת, ונראה אם זה מתאים לשתינו.',
  },
]

export function Faq() {
  return (
    <section id="faq" className="bg-cream px-6 py-16 lg:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl text-ink sm:text-4xl">שאלות נפוצות</h2>
        <Accordion type="single" collapsible className="mt-10 w-full">
          {faqs.map((item, i) => (
            <AccordionItem key={item.q} value={`item-${i}`}>
              <AccordionTrigger className="text-base sm:text-lg">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-base">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

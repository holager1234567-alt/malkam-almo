const stages = [
  {
    step: '01',
    title: 'שיחת התאמה',
    description:
      'נכיר, נבין מה אתם מחפשים, ונראה יחד אם התהליך מתאים לכם. בלי לחץ ובלי התחייבות.',
  },
  {
    step: '02',
    title: 'מפגש ראשון',
    description:
      'מתחילים במפגש אחד כדי לבחון התאמה. רק אם זה מדויק לכם, ממשיכים לתהליך המלא.',
  },
  {
    step: '03',
    title: '15 מפגשים אישיים',
    description:
      'תהליך ליווי שבועי שבו נזהה דפוסי חשיבה, רגשות ותחושות גוף, ונלמד לבחור אחרת.',
  },
  {
    step: '04',
    title: 'שינוי יציב',
    description:
      'בונים דרך חדשה שמחוברת לערכים, לרצונות ולמטרות שלכם, עם יותר בהירות וחופש פנימי.',
  },
]

export function ProcessStages() {
  return (
    <section id="process" className="bg-cream px-6 py-16 lg:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl text-ink sm:text-4xl">התהליך בשלבים</h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
          15 מפגשים אישיים
          <br />
          אחת לשבוע
          <br />
          בזום או בקליניקה בקרית מלאכי
        </p>

        <ol className="mt-12 space-y-6 sm:mt-14">
          {stages.map((stage) => (
            <li
              key={stage.step}
              className="rounded-2xl border border-sage/15 bg-white/80 px-6 py-6 shadow-sm backdrop-blur-sm sm:px-8"
            >
              <p className="font-serif text-2xl text-gold sm:text-3xl">
                {stage.step}
              </p>
              <h3 className="mt-2 text-xl font-medium text-ink sm:text-2xl">
                {stage.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-muted sm:text-lg">
                {stage.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

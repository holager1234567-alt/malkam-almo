function SoftFlower({
  className,
  color = '#E8D5C4',
}: {
  className?: string
  color?: string
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill={color}
      aria-hidden="true"
    >
      <ellipse cx="32" cy="18" rx="10" ry="14" opacity="0.9" />
      <ellipse cx="46" cy="32" rx="14" ry="10" opacity="0.85" />
      <ellipse cx="32" cy="46" rx="10" ry="14" opacity="0.9" />
      <ellipse cx="18" cy="32" rx="14" ry="10" opacity="0.85" />
      <circle cx="32" cy="32" r="7" fill="#F7F3EE" />
      <circle cx="32" cy="32" r="3.5" fill="#C9A852" />
    </svg>
  )
}

export function Method() {
  return (
    <section id="method" className="bg-cream px-6 py-16 lg:py-24">
      <div className="relative mx-auto max-w-3xl text-center">
        <SoftFlower
          className="absolute -top-2 right-0 h-12 w-12 rotate-12 opacity-70 sm:right-8"
          color="#E8D5C4"
        />
        <SoftFlower
          className="absolute bottom-0 left-0 h-10 w-10 -rotate-12 opacity-60 sm:left-8"
          color="#C5D4BC"
        />

        <h2 className="text-3xl text-ink sm:text-4xl">השיטה</h2>
        <p className="relative z-10 mt-4 font-serif text-4xl tracking-[0.2em] text-ink sm:text-5xl">
          MBTR
        </p>
        <p className="relative z-10 mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
          אני עובדת בשיטת MBTR של מעיין בן ציון, שיטה שמחברת בין מחשבה, רגש
          ותחושת גוף. האימון מתמקד בזיהוי דפוסים שמנהלים אותך, ובלמידה לבחור
          אחרת, מתוך אחריות אישית, לא מתוך תלות.
        </p>
        <p className="relative z-10 mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
          שיטת אימון רגשי מנטלי שמאפשרת לחיות מתוך בחירה, לא מתוך אוטומט. יחד
          ניצור מרחב בטוח לעצור, להתבונן, ולהתחבר לאני האותנטי שלכם.
        </p>
      </div>
    </section>
  )
}

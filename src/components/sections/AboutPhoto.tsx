const paragraphs = [
  'נעים להכיר, קוראים לי מלקם ואני מאמנת רגשית, ומאמינה שכל שינוי אמיתי מתחיל במקום שבו אנחנו מרגישים בטוחים להיות מי שאנחנו באמת.',
  'כאן ניצור יחד מרחב בטוח שמאפשר לעצור, להתבונן, לשאול שאלות ולצמוח. מרחב שבו הפחדים, הספקות והאמונות המגבילות אינם מכשול אלא שער להבנה עמוקה יותר של עצמכם.',
  'יחד נלמד לזהות את הדפוסים והאמונות המגבילות, נפרק אותם בעדינות, צעד אחר צעד, ונבנה במקומם דרך חדשה שמחוברת לערכים, לרצונות ולמטרות שלכם.',
  'אני לא מאמינה בפתרונות קסם, אלא בתהליך אמיתי שמאפשר לכם להכיר את עצמכם לעומק, להתחבר לאני האותנטי שלכם, וליצור שינוי יציב שמלווה אתכם גם הרבה אחרי שהאימון מסתיים.',
  'המטרה שלי היא שתצאו מכל מפגש עם יותר בהירות, יותר חופש פנימי ויותר אמונה בעצמכם וביכולת שלכם ליצור את החיים שאתם רוצים.',
]

export function AboutPhoto() {
  return (
    <section id="about" className="bg-cream px-6 pb-16 pt-12 text-center lg:pb-20 lg:pt-16">
      <div className="mx-auto w-full max-w-[240px] overflow-hidden rounded-2xl shadow-md sm:max-w-[280px] lg:max-w-[300px]">
        <img
          src="/images/coach-about.png"
          alt="מלקם אלמו"
          className="aspect-[3/4] w-full object-cover object-top"
        />
      </div>

      <div className="mx-auto mt-10 max-w-3xl space-y-6 sm:mt-12">
        {paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  )
}

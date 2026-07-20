import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { INTRO_MESSAGE, whatsappLink } from '@/lib/contact'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const text = [
      INTRO_MESSAGE,
      '',
      name && `שם: ${name}`,
      email && `אימייל: ${email}`,
      message && `הודעה: ${message}`,
    ]
      .filter(Boolean)
      .join('\n')

    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="relative overflow-hidden">
      <img
        src="/images/hands.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-sand/80" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-10 lg:py-24">
        <div className="mx-auto flex max-w-md flex-col items-center text-center text-ink">
          <h2 className="font-serif text-3xl leading-tight tracking-wide sm:text-4xl lg:text-5xl">
            First you have the wood
            <br />
            and then you have fire
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink-muted sm:text-lg">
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

        <form
          onSubmit={handleSubmit}
          className="mx-auto w-full max-w-md space-y-4 rounded-2xl bg-cream/95 p-6 text-center shadow-lg backdrop-blur-sm sm:p-8"
        >
          <div className="space-y-2">
            <Label htmlFor="name" className="block">
              שם
            </Label>
            <Input
              id="name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="השם שלך"
              required
              className="text-center"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="block">
              אימייל
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@email.com"
              required
              dir="ltr"
              className="text-center"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message" className="block">
              הודעה
            </Label>
            <Textarea
              id="message"
              name="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="ספרי בקצרה מה מביא אותך…"
              className="text-center"
            />
          </div>
          <Button type="submit" size="wide">
            שליחה
          </Button>
        </form>
      </div>
    </section>
  )
}

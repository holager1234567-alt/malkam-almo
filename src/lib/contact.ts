/** עדכני כאן את מספר הוואטסאפ שלך (בפורמט בינלאומי בלי +) */
export const WHATSAPP_NUMBER = '972500000000'

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const INTRO_MESSAGE =
  'היי מלקם, אשמח לקבוע שיחת התאמה לאימון רגשי מנטלי בשיטת MBTR'

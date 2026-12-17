/**
 * Turns a filled enquiry form into a WhatsApp or email link, since forms have no backend.
 * @author Joseph Nartey
 */
import { formCopy } from '#/content/forms'
import type { InquiryFormContent } from '#/types'

export function composeInquiry(form: InquiryFormContent, data: FormData) {
  const lines = form.fields.flatMap((field) => {
    const value = String(data.get(field.name) ?? '').trim()
    return value ? [`${field.label}: ${value}`] : []
  })
  return [formCopy.greeting, '', form.subject, '', ...lines].join('\n')
}

export function whatsappHref(number: string, text: string) {
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
}

export function mailtoHref(email: string, subject: string, body: string) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

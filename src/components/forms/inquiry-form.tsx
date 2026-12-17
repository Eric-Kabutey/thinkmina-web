import { useState } from 'react'
import { Icon } from '#/components/common/icon'
import { FormField } from '#/components/forms/form-field'
import { formCopy } from '#/content/forms'
import { useOfficeQuery } from '#/hooks/queries/office.query'
import { composeInquiry, mailtoHref, whatsappHref } from '#/lib/inquiry-message'
import { cn } from '#/lib/utils'
import type { InquiryChannel, InquiryFormContent } from '#/types'
import type { FormEvent } from 'react'

const channels: Array<{ id: InquiryChannel; icon: 'message-circle' | 'mail' }> =
  [
    { id: 'whatsapp', icon: 'message-circle' },
    { id: 'email', icon: 'mail' },
  ]

// The browser validates required fields; the button pressed decides WhatsApp or email.
export function InquiryForm({ form }: { form: InquiryFormContent }) {
  const { data: office } = useOfficeQuery()
  const [opened, setOpened] = useState<InquiryChannel | null>(null)
  const line =
    office?.phones.find((phone) => phone.id === form.line) ??
    office?.phones.at(0)

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!office || !line) return
    const submitter = (event.nativeEvent as SubmitEvent).submitter
    const channel: InquiryChannel =
      submitter instanceof HTMLButtonElement && submitter.value === 'email'
        ? 'email'
        : 'whatsapp'
    const body = composeInquiry(form, new FormData(event.currentTarget))

    if (channel === 'whatsapp') {
      window.open(whatsappHref(line.whatsapp, body), '_blank', 'noopener')
    } else {
      window.location.href = mailtoHref(office.email, form.subject, body)
    }
    setOpened(channel)
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      {form.fields.map((field) => (
        <FormField key={field.id} field={field} formId={form.id} />
      ))}
      {form.note && (
        <p className="flex gap-2 rounded-xl bg-accent-soft px-4 py-3 text-sm text-accent-ink sm:col-span-2">
          <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
          {form.note}
        </p>
      )}
      <div className="grid gap-3 sm:col-span-2 sm:grid-cols-2">
        {channels.map((channel, index) => (
          <button
            key={channel.id}
            type="submit"
            name="channel"
            value={channel.id}
            disabled={!office}
            className={cn(
              'inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-colors disabled:opacity-60',
              index === 0
                ? 'bg-primary text-primary-foreground hover:bg-primary/85'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/70',
            )}
          >
            <Icon name={channel.icon} className="size-4" />
            {formCopy.channels[channel.id]}
          </button>
        ))}
      </div>
      <p className="text-xs text-muted-foreground sm:col-span-2">
        {formCopy.privacy}
      </p>
      {opened && office && line && (
        <div
          role="status"
          className="flex flex-col gap-2 rounded-2xl border border-border p-4 text-sm sm:col-span-2"
        >
          <p className="flex items-center gap-2 font-medium">
            <Icon name="circle-check" className="size-4 text-accent-ink" />
            {formCopy.opened[opened]}
          </p>
          <p className="text-muted-foreground">
            {formCopy.fallback}{' '}
            <a
              href={whatsappHref(line.whatsapp, formCopy.greeting)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              {line.whatsapp}
            </a>{' '}
            ·{' '}
            <a
              href={`mailto:${office.email}`}
              className="font-medium break-all text-foreground underline-offset-4 hover:underline"
            >
              {office.email}
            </a>
          </p>
        </div>
      )}
    </form>
  )
}

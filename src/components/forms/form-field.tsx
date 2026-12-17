import { formCopy } from '#/content/forms'
import { cn } from '#/lib/utils'
import type { FormField as FormFieldProps } from '#/types'

const control =
  'w-full rounded-xl border border-transparent bg-muted px-4 text-[15px] transition-colors outline-none placeholder:text-muted-foreground/70 focus:border-foreground/40 focus:bg-card'

export function FormField({
  field,
  formId,
}: {
  field: FormFieldProps
  formId: string
}) {
  const id = `${formId}-${field.id}`
  const hintId = field.hint ? `${id}-hint` : undefined
  const shared = {
    id,
    name: field.name,
    required: field.required,
    'aria-describedby': hintId,
  }

  return (
    <div className={cn('flex flex-col gap-1.5', field.wide && 'sm:col-span-2')}>
      <label htmlFor={id} className="flex justify-between text-sm font-medium">
        {field.label}
        {!field.required && (
          <span className="font-normal text-muted-foreground">
            {formCopy.optional}
          </span>
        )}
      </label>
      {field.type === 'select' ? (
        <select {...shared} defaultValue="" className={cn(control, 'h-12')}>
          <option value="" disabled>
            {formCopy.choose}
          </option>
          {field.options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : field.type === 'textarea' ? (
        <textarea
          {...shared}
          rows={4}
          placeholder={field.placeholder}
          className={cn(control, 'resize-y py-3')}
        />
      ) : (
        <input
          {...shared}
          type={field.type}
          autoComplete={field.autoComplete}
          placeholder={field.placeholder}
          className={cn(control, 'h-12')}
        />
      )}
      {hintId && (
        <p id={hintId} className="text-xs text-muted-foreground">
          {field.hint}
        </p>
      )}
    </div>
  )
}

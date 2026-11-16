import type { ReactNode, ReactElement } from 'react'
import { useId, isValidElement, cloneElement } from 'react'
import { usePage } from '@inertiajs/react'

export function Field({
  label,
  name,
  children,
  hint,
}: {
  label: string
  name: string
  children: ReactNode
  hint?: string
}) {
  const errors = usePage().props.errors as Record<string, string> | undefined
  const id = useId()
  const control = isValidElement(children)
    ? cloneElement(children as ReactElement<Record<string, unknown>>, {
        'aria-invalid': errors?.[name] ? true : undefined,
        'aria-describedby': errors?.[name] ? `${id}-error` : hint ? `${id}-hint` : undefined,
      })
    : children
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {control}
      {hint && <small id={`${id}-hint`}>{hint}</small>}
      {errors?.[name] && (
        <span id={`${id}-error`} role="alert" className="field-error">
          {errors[name]}
        </span>
      )}
    </div>
  )
}
export function FormErrors({ errors }: { errors: Record<string, string | undefined> }) {
  if (!Object.keys(errors).length) return null
  return (
    <div className="form-errors" role="alert">
      <strong>Vérifiez les informations saisies.</strong>
      <ul>
        {Object.entries(errors).map(([key, value]) => (
          <li key={key}>{value}</li>
        ))}
      </ul>
    </div>
  )
}

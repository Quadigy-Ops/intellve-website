import { cn } from '@/lib/utils'

const control =
  'w-full min-h-12 rounded-full border border-input bg-background px-5 text-foreground aria-invalid:border-destructive'

export function Field({
  label,
  name,
  error,
  required,
  className,
  ...props
}: React.ComponentProps<'input'> & { label: string; name: string; error?: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold">
        {label}
        {!required && <span className="font-normal text-subtle-foreground"> (optional)</span>}
      </label>
      <input
        id={name}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={control}
        {...props}
      />
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-critical">
          {error}
        </p>
      )}
    </div>
  )
}

export function Select({
  label,
  name,
  options,
  error,
  required,
  className,
  ...props
}: React.ComponentProps<'select'> & { label: string; name: string; options: readonly string[]; error?: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold">
        {label}
        {!required && <span className="font-normal text-subtle-foreground"> (optional)</span>}
      </label>
      <select
        id={name}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        defaultValue={props.value === undefined ? '' : undefined}
        className={cn(control, 'pr-4')}
        {...props}
      >
        <option value="">Choose one</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-critical">
          {error}
        </p>
      )}
    </div>
  )
}

export function TextArea({ label, name, className }: { label: string; name: string; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold">
        {label}
        <span className="font-normal text-subtle-foreground"> (optional)</span>
      </label>
      <textarea id={name} name={name} rows={4} maxLength={3000} className={cn(control, 'rounded-md py-3')} />
    </div>
  )
}

/** People never see this field; many bots fill it. */
export function Honeypot() {
  return (
    <div hidden aria-hidden>
      <label htmlFor="website">Leave this empty</label>
      <input id="website" name="website" tabIndex={-1} autoComplete="off" />
    </div>
  )
}

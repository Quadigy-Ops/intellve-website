import { cn } from '@/lib/utils'

/** Vertical rhythm for page bands: 80px on phones, 96px from lg. */
export const band = 'py-20 lg:py-24'

export function Section({
  className,
  children,
  alt,
  ...props
}: React.ComponentProps<'section'> & { alt?: boolean }) {
  return (
    <section
      className={cn(
        'px-4 py-16 lg:px-10 lg:py-28',
        alt && 'border-y border-line-subtle bg-surface-alt',
        className,
      )}
      {...props}
    >
      <div className="mx-auto max-w-site">{children}</div>
    </section>
  )
}

export function SectionHeading({
  title,
  children,
  className,
}: {
  title: string
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('mb-12 max-w-3xl', className)}>
      <h2 className="text-h2">{title}</h2>
      {children && (
        <p className="mt-5 max-w-[65ch] text-body-lg text-muted-foreground">{children}</p>
      )}
    </div>
  )
}

import { cn } from '@/lib/utils'

/** Vertical rhythm for page bands: 80px on phones, 96px from lg. */
export const band = 'py-20 lg:py-24'
/** The same for the long Hub and industry pages: 64px and 80px. */
export const snugBand = 'py-16 lg:py-20'

export function Section({
  className,
  children,
  alt,
  ...props
}: React.ComponentProps<'section'> & { alt?: boolean }) {
  return (
    <section
      className={cn(
        'py-16 lg:py-28',
        alt && 'border-y border-line-subtle bg-surface-alt',
        className,
      )}
      {...props}
    >
      <div className="page-grid">{children}</div>
    </section>
  )
}

export function SectionHeading({
  title,
  split,
  children,
  className,
}: {
  title: string
  /** Sets the text beside the title on desktop, rather than under it. */
  split?: boolean
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('mb-12', split ? 'grid gap-x-16 gap-y-5 lg:flex lg:items-end lg:justify-between' : 'max-w-3xl', className)}>
      <h2 className={cn('text-h2', split && 'lg:max-w-[60%]')}>{title}</h2>
      {children && (
        <p className={cn('text-body-lg text-pretty text-muted-foreground', split ? 'max-w-[65ch] lg:max-w-[46ch]' : 'mt-5 max-w-[65ch]')}>{children}</p>
      )}
    </div>
  )
}

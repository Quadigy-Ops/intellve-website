import Image from 'next/image'

/** The client's official STQC mark, unaltered, on our own sealed plate. */
export function CertificationSeal() {
  return (
    <p className="flex items-center gap-3.5 rounded-md edge-seal py-3 pr-5 pl-3 shadow-[0_16px_40px_rgb(0_0_0/0.45)]">
      <Image src="/brand/certifications/stqc_logo.png" alt="" width={56} height={56} className="size-14 shrink-0 rounded-sm" />
      <span className="font-heading uppercase">
        <span className="block text-[0.9375rem] leading-tight font-bold tracking-[0.06em]">STQC Certified</span>
        <span className="mt-1 block text-[0.6875rem] leading-snug font-medium tracking-[0.08em] text-muted-foreground">
          OWASP Application Security
        </span>
      </span>
    </p>
  )
}

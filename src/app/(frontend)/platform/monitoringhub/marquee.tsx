import Image from 'next/image'

export type Logo = { src: string; alt: string; light?: boolean }

/** A looping row of logos. The second copy is hidden from screen readers. */
export function Marquee({ logos }: { logos: Logo[] }) {
  return (
    <div className="mh-marquee">
      <div>
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined}>
            {logos.map((logo) => (
              <li key={logo.src} className="rounded-md bg-white p-2">
                <Image src={logo.src} alt={copy ? '' : logo.alt} width={144} height={90} className="h-16 w-28 object-contain" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

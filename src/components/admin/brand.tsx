import Image from 'next/image'

import styles from './brand.module.css'

// Intellve's logo and icon in /admin, in place of Payload's. `payload.config.ts` names them under `graphics`.

/** On the login page: the logo for the admin's light theme and the one for its dark theme. The styles show one of them. */
export function AdminLogo() {
  return (
    <>
      <Image src="/brand/intellve-logo-color.png" alt="Intellve" width={200} height={70} loading="eager" className={styles.onLight} />
      <Image src="/brand/intellve-logo-white.png" alt="Intellve" width={200} height={70} loading="eager" className={styles.onDark} />
    </>
  )
}

/** In the top bar: the same drawing as the favicon, `src/app/(frontend)/icon.svg`. Change both together. */
export function AdminIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%">
      <rect width="64" height="64" rx="12" fill="#093977" />
      <rect x="16" y="28" width="16" height="28" fill="#fff" />
      <rect x="16" y="8" width="16" height="16" fill="#1ba9d6" />
      <rect x="36" y="20" width="8" height="8" fill="#1ba9d6" />
      <rect x="44" y="8" width="12" height="12" fill="#1ba9d6" />
    </svg>
  )
}

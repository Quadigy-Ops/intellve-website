/**
 * Artwork in public/brand/integrations. `ink` is the artwork's own colour: 'dark' files (and those with a
 * white background) sit on a white badge, 'light' files are white and go straight on a dark card.
 * Brands without a file are typeset. `art` is where the artwork sits in a file with empty margins: left, top, width, height.
 */
export type Logo = { file: string; width: number; height: number; ink: 'dark' | 'light'; art?: readonly [left: number, top: number, width: number, height: number] }

export const logos: Record<string, Logo> = {
  Axis: { file: 'Cameras & NVRs/Axis Communication.webp', width: 770, height: 421, ink: 'light', art: [22, 79, 721, 260] },
  Dahua: { file: 'Cameras & NVRs/Adhua Technology.webp', width: 770, height: 421, ink: 'light', art: [96, 123, 575, 173] },
  Gallagher: { file: 'ACS/Gallagher.webp', width: 1600, height: 663, ink: 'dark' },
  Infinova: { file: 'Cameras & NVRs/Infinova.webp', width: 1243, height: 415, ink: 'dark' },
  Luxriot: { file: 'VMS/luxriot.svg', width: 702, height: 160, ink: 'light' },
  Matrix: { file: 'Cameras & NVRs/Matrix.webp', width: 1600, height: 600, ink: 'dark' },
  Milestone: { file: 'VMS/milestone.svg', width: 1001, height: 178, ink: 'dark' },
  Mirasys: { file: 'VMS/MIRASYS-COMPANY-LOGO-2048x497.webp', width: 1600, height: 388, ink: 'light' },
  ONVIF: { file: 'Protocols/Onvif logo-white.webp', width: 1519, height: 381, ink: 'light' },
  RAX: { file: 'IDS/Rax.webp', width: 1600, height: 1108, ink: 'dark' },
  Securico: { file: 'IDS/Securico.webp', width: 1600, height: 850, ink: 'dark' },
  SIA: { file: 'Protocols/SIA_2012_logo_white-2.webp', width: 200, height: 73, ink: 'light' },
  'Smart I': { file: 'IDS/smarti.webp', width: 746, height: 481, ink: 'dark', art: [8, 105, 732, 243] },
  Texecom: { file: 'IDS/Texecom.webp', width: 367, height: 72, ink: 'light' },
  Uniview: { file: 'Cameras & NVRs/unv-logo-Better-Security-Better-World.webp', width: 1151, height: 627, ink: 'light' },
  Videonetics: { file: 'VMS/Videonetics.svg', width: 894, height: 299, ink: 'dark' },
  Vighnaharta: { file: 'IDS/Vighnaharta.webp', width: 1600, height: 1042, ink: 'dark', art: [303, 35, 994, 974] },
  Virdi: { file: 'ACS/Virdi.webp', width: 1600, height: 717, ink: 'dark', art: [53, 53, 1494, 629] },
}

/** Encoded per segment: one folder name holds an ampersand. */
export const logoSrc = ({ file }: Logo) => `/brand/integrations/${file.split('/').map(encodeURIComponent).join('/')}`

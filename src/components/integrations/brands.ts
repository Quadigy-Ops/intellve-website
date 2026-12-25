/**
 * Artwork in public/brand/integrations. `ink` is the artwork's own colour: 'dark' files (and those with a
 * white background) sit on a white badge, 'light' files are white, alone or on black, and go straight on a dark card.
 * Brands without a file are typeset. `art` is where the artwork sits in a file with empty margins: left, top, width, height.
 */
export type Logo = { file: string; width: number; height: number; ink: 'dark' | 'light'; art?: readonly [left: number, top: number, width: number, height: number] }

export const logos: Record<string, Logo> = {
  // Partners in the video panel on the Partners page, from their own websites. They are not integrations.
  'Allied Digital': { file: 'Partners/allied-digital.webp', width: 800, height: 451, ink: 'dark', art: [168, 48, 465, 356] },
  'Capital Softs': { file: 'Partners/capital-softs.png', width: 220, height: 115, ink: 'dark', art: [0, 27, 220, 61] },
  eTransit: { file: 'Partners/etransit.png', width: 413, height: 120, ink: 'dark' },
  Mivanta: { file: 'Partners/mivanta-white.svg', width: 240, height: 80, ink: 'light' },

  Ajax: { file: 'IDS/ajax logo.jpg', width: 1200, height: 630, ink: 'light', art: [403, 274, 394, 83] },
  Ambicam: { file: 'Cameras & NVRs/ambicam.png', width: 200, height: 200, ink: 'dark', art: [2, 23, 195, 154] },
  Axis: { file: 'Cameras & NVRs/Axis Communication.webp', width: 770, height: 421, ink: 'light', art: [22, 79, 721, 260] },
  Boparis: { file: 'Video Analytics/Boparis Martial Security.png', width: 333, height: 445, ink: 'dark', art: [10, 34, 315, 370] },
  'CP Plus': { file: 'Cameras & NVRs/CP plus logo.png', width: 709, height: 159, ink: 'dark', art: [31, 27, 647, 104] },
  'D-Link': { file: 'Cameras & NVRs/D-Link_wordmark.svg.webp', width: 3840, height: 772, ink: 'dark' },
  Dahua: { file: 'Cameras & NVRs/Adhua Technology.webp', width: 770, height: 421, ink: 'light', art: [96, 123, 575, 173] },
  Digitals: { file: 'IDS/digitals.png', width: 3000, height: 1422, ink: 'dark', art: [172, 376, 2675, 696] },
  Gallagher: { file: 'ACS/Gallagher.webp', width: 1600, height: 663, ink: 'dark' },
  Hikvision: { file: 'Cameras & NVRs/Hikvision_logo.svg.webp', width: 3840, height: 514, ink: 'dark' },
  Infinova: { file: 'Cameras & NVRs/Infinova.webp', width: 1243, height: 415, ink: 'dark' },
  JCI: { file: 'IDS/johnson controls jci.png', width: 720, height: 319, ink: 'dark', art: [122, 54, 476, 211] },
  Luxriot: { file: 'VMS/luxriot.svg', width: 702, height: 160, ink: 'light' },
  Matrix: { file: 'Cameras & NVRs/Matrix.webp', width: 1600, height: 600, ink: 'dark' },
  Milestone: { file: 'VMS/milestone.svg', width: 1001, height: 178, ink: 'dark' },
  Mirasys: { file: 'VMS/MIRASYS-COMPANY-LOGO-2048x497.webp', width: 1600, height: 388, ink: 'light' },
  ONVIF: { file: 'Protocols/Onvif logo-white.webp', width: 1519, height: 381, ink: 'light' },
  RAX: { file: 'IDS/Rax.webp', width: 1600, height: 1108, ink: 'dark' },
  Raysharp: { file: 'Cameras & NVRs/raysharp.png', width: 738, height: 213, ink: 'dark', art: [2, 9, 730, 184] },
  RTSP: { file: 'Protocols/RTSP.png', width: 506, height: 230, ink: 'dark', art: [35, 20, 446, 199] },
  Securico: { file: 'IDS/Securico.webp', width: 1600, height: 850, ink: 'dark' },
  SIA: { file: 'Protocols/SIA_2012_logo_white-2.webp', width: 200, height: 73, ink: 'light' },
  'Smart I': { file: 'IDS/smarti.webp', width: 746, height: 481, ink: 'dark', art: [8, 105, 732, 243] },
  'Soft-Tech Solution': { file: 'Notifications : SMS Gateway/soft-tech.png', width: 477, height: 125, ink: 'dark' },
  Texecom: { file: 'IDS/Texecom.webp', width: 367, height: 72, ink: 'light' },
  Trueview: { file: 'Cameras & NVRs/Trueview-logo-2-300x100-1.png', width: 300, height: 100, ink: 'dark' },
  Uniview: { file: 'Cameras & NVRs/unv-logo-Better-Security-Better-World.webp', width: 1151, height: 627, ink: 'light' },
  UtopiaTech: { file: 'IDS/utopiatech logo.jpeg', width: 200, height: 200, ink: 'dark' },
  Videonetics: { file: 'VMS/Videonetics.svg', width: 894, height: 299, ink: 'dark' },
  Vighnaharta: { file: 'IDS/Vighnaharta.webp', width: 1600, height: 1042, ink: 'dark', art: [303, 35, 994, 974] },
  Virdi: { file: 'ACS/Virdi.webp', width: 1600, height: 717, ink: 'dark', art: [53, 53, 1494, 629] },
}

/** Encoded per segment: folder names hold an ampersand, a colon and spaces. */
export const logoSrc = ({ file }: Logo) => `/brand/integrations/${file.split('/').map(encodeURIComponent).join('/')}`

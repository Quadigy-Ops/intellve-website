import { BrainCircuit, Cctv, DoorOpen, Flame, MessageSquareText, ShieldAlert, Thermometer, type LucideIcon } from 'lucide-react'

export type Category = {
  id: string
  name: string
  icon: LucideIcon
  text: string
  /** What the system sends, and what MonitoringHub can send back on supported devices. */
  sends?: string[]
  accepts?: string[]
  brands: string[]
}

// Copy: docs/client-brief/content/Integrations_Website_Copy_Draft_v2.docx, section 03. `sends` and
// `accepts` only split its sentences by direction. The ids are the anchors in docs/route-map.md.
// Matrix, Infinova, Axis, Milestone, Videonetics, Mirasys and Virdi come from the client's live compatibility list.
export const categories: Category[] = [
  {
    id: 'cctv-vms',
    name: 'Cameras & VMS',
    icon: Cctv,
    text: 'Live view, playback, export and events from cameras, recorders and video management software (VMS), with pan-tilt-zoom (PTZ) and two-way audio on supported models.',
    sends: ['Live view', 'Playback', 'Export', 'Events'],
    accepts: ['Pan-tilt-zoom', 'Two-way audio'],
    brands: ['Hikvision', 'CP Plus', 'Dahua', 'Uniview', 'D-Link', 'Raysharp', 'Dax', 'Ambicam', 'Trueview', 'Matrix', 'Infinova', 'Axis', 'Milestone', 'Videonetics', 'Mirasys', 'Luxriot'],
  },
  {
    id: 'intrusion-detection',
    name: 'Intrusion Alarms',
    icon: ShieldAlert,
    text: 'Alarm events and panel health, with remote arm and disarm and siren control on supported panels.',
    sends: ['Alarm events', 'Panel health'],
    accepts: ['Arm', 'Disarm', 'Siren'],
    brands: ['Texecom', 'Ajax', 'Securico', 'Smart I', 'UtopiaTech', 'Digitals', 'Dahua', 'Hikvision', 'Vighnaharta', 'JCI'],
  },
  {
    id: 'access-control',
    name: 'Access Control',
    icon: DoorOpen,
    text: 'Door events and forced-door alerts, with remote door control on supported systems.',
    sends: ['Door events', 'Forced-door alerts'],
    accepts: ['Door control'],
    brands: ['Gallagher', 'Virdi', 'Smart I'],
  },
  {
    id: 'fire-alarm',
    name: 'Fire Alarms',
    icon: Flame,
    text: 'Fire and fault events from fire alarm panels, handled like any other alert.',
    sends: ['Fire events', 'Fault events'],
    brands: ['Securico', 'Smart I'],
  },
  {
    id: 'rtu-sensors',
    name: 'RTUs & Sensors',
    icon: Thermometer,
    text: 'Site equipment and conditions such as temperature, with input and output control.',
    sends: ['Equipment status', 'Temperature'],
    accepts: ['Input and output control'],
    brands: ['RAX'],
  },
  {
    id: 'video-analytics',
    name: 'Video Analytics',
    icon: BrainCircuit,
    text: 'Intrusion, line-crossing, loitering and fire alerts, handled on the same workflows.',
    sends: ['Intrusion', 'Line crossing', 'Loitering', 'Fire'],
    brands: ['Ambicam', 'Trueview', 'Boparis', 'Blue'],
  },
  {
    id: 'notifications',
    name: 'Notifications',
    icon: MessageSquareText,
    text: 'SMS and email alerts through an integrated gateway, or through the gateway accounts you already use.',
    accepts: ['SMS alerts', 'Email alerts'],
    brands: ['Soft-Tech Solution'],
  },
]

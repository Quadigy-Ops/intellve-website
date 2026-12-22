// Icons from the client's live page. Colours mapped to System B tokens.

export function ScaleIcon() {
  return (
<>
<svg width={"26"} height={"26"} viewBox={"0 0 24 24"} fill={"none"} stroke={"var(--primary)"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<rect x={"9"} y={"9"} width={"6"} height={"6"} rx={"1"}>
</rect>
<path d={"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"}>
</path>
</svg>
</>
  )
}

export function UnifiedIcon() {
  return (
<>
<svg width={"26"} height={"26"} viewBox={"0 0 24 24"} fill={"none"} stroke={"var(--primary)"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<circle cx={"12"} cy={"12"} r={"3"}>
</circle>
<circle cx={"4.5"} cy={"4.5"} r={"1.8"}>
</circle>
<circle cx={"19.5"} cy={"4.5"} r={"1.8"}>
</circle>
<circle cx={"4.5"} cy={"19.5"} r={"1.8"}>
</circle>
<circle cx={"19.5"} cy={"19.5"} r={"1.8"}>
</circle>
<path d={"M6 6l4 4M18 6l-4 4M6 18l4-4M18 18l-4-4"}>
</path>
</svg>
</>
  )
}

export function ProvenIcon() {
  return (
<>
<svg width={"26"} height={"26"} viewBox={"0 0 24 24"} fill={"none"} stroke={"var(--primary)"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<path d={"M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z"}>
</path>
<circle cx={"12"} cy={"11.5"} r={"3"}>
</circle>
<circle cx={"12"} cy={"11.5"} r={"0.8"} fill={"var(--primary)"}>
</circle>
</svg>
</>
  )
}

export function ModularIcon() {
  return (
<>
<svg width={"26"} height={"26"} viewBox={"0 0 24 24"} fill={"none"} stroke={"var(--primary)"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<rect x={"3"} y={"3"} width={"7.5"} height={"7.5"} rx={"1"}>
</rect>
<rect x={"13.5"} y={"3"} width={"7.5"} height={"7.5"} rx={"1"}>
</rect>
<rect x={"3"} y={"13.5"} width={"7.5"} height={"7.5"} rx={"1"}>
</rect>
<rect x={"13.5"} y={"13.5"} width={"7.5"} height={"7.5"} rx={"1"} strokeDasharray={"2.5 2.5"}>
</rect>
</svg>
</>
  )
}

export function SiloIcon() {
  return (
<>
<svg width={"26"} height={"26"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<rect x={"1.5"} y={"6"} width={"6"} height={"12"} rx={"1.2"}>
</rect>
<rect x={"9"} y={"6"} width={"6"} height={"12"} rx={"1.2"}>
</rect>
<rect x={"16.5"} y={"6"} width={"6"} height={"12"} rx={"1.2"}>
</rect>
</svg>
</>
  )
}

export function UnrelatedIcon() {
  return (
<>
<svg className={"mh4-node-stream"} width={"26"} height={"26"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
<style>
{" .mh4-node-stream { transition: all 0.3s ease; } .mh4-node-stream circle, .mh4-node-stream path { fill: none !important; transition: all 0.3s ease; } .mh4-node-stream .a-stream-line { stroke-dasharray: 2.5 2.5; } "}
</style>
<circle className={"a-node-src"} cx={"5"} cy={"6"} r={"2"}>
</circle>
<circle className={"a-node-src"} cx={"5"} cy={"18"} r={"2"}>
</circle>
<path className={"a-stream-line"} d={"M6.8 7l10.3 4M6.8 17l10.3-4"}>
</path>
<circle className={"a-node-target"} cx={"19"} cy={"12"} r={"2.5"}>
</circle>
</svg>
</>
  )
}

export function FailedIcon() {
  return (
<>
<svg className={"mh4-alert-icon"} width={"26"} height={"26"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
<style>
{" .mh4-alert-icon { transition: all 0.3s ease; } .mh4-alert-icon path { fill: none !important; transition: all 0.3s ease; } .mh4-alert-icon:hover { stroke: #F5A623 !important; filter: drop-shadow(0 0 6px rgba(245, 166, 35, 0.8)); } .mh4-alert-icon:hover .a-exclamation-line { animation: alertPulse 1s infinite alternate; } @keyframes alertPulse { 0% { opacity: 1; } 100% { opacity: 0.3; } } "}
</style>
<path className={"a-triangle-border"} d={"M12 3.500l9.500 16.500h-19z"}>
</path>
<path className={"a-exclamation-line"} d={"M12 10v4.500"}>
</path>
<path className={"a-exclamation-dot"} d={"M12 17.300v.2"}>
</path>
</svg>
</>
  )
}

export function LockInIcon() {
  return (
<>
<svg width={"26"} height={"26"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<rect x={"5"} y={"11"} width={"14"} height={"10"} rx={"2"}>
</rect>
<path d={"M8 11V8a4 4 0 0 1 8 0v3"}>
</path>
</svg>
</>
  )
}

export function OverloadIcon() {
  return (
<>
<svg width={"40"} height={"40"} viewBox={"0 0 28 28"} fill={"none"} stroke={"var(--warning)"} strokeWidth={"1.3"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<g className={"a-bell"}>
<path d={"M14 4a6 6 0 0 0-6 6v5l-2 3h16l-2-3v-5a6 6 0 0 0-6-6z"}>
</path>
<path d={"M11 21a3 3 0 0 0 6 0"}>
</path>
</g>
</svg>
</>
  )
}

export function UncorrelatedIcon() {
  return (
<>
<svg className={"mh4-link-icon"} width={"26"} height={"26"} viewBox={"0 0 24 24"} fill={"none"} stroke={"var(--warning)"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
<style>
{" .mh4-link-icon { transition: all 0.3s ease; } .mh4-link-icon path { fill: none !important; transition: all 0.3s ease; } .mh4-link-icon:hover { filter: drop-shadow(0 0 6px rgba(245, 166, 35, 0.8)); } .mh4-link-icon:hover .a-link-center { stroke: #ffffff !important; } "}
</style>
<path className={"a-link-center"} d={"M9.5 14.5l5-5"}>
</path>
<path className={"a-link-arcs"} d={"M11 6.5l1.2-1.2a3.5 3.5 0 0 1 5 5L16 11.5M13 17.5l-1.2 1.2a3.5 3.5 0 0 1-5-5L8 12.5"}>
</path>
<path className={"a-link-ends"} d={"M3 3l2 2M21 21l-2-2"}>
</path>
</svg>
</>
  )
}

export function SmsIcon() {
  return (
<>
<svg width={"22"} height={"22"} viewBox={"0 0 28 28"} fill={"none"} stroke={"var(--foreground)"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
<path d={"M4 6h20v13H12.500l-5 4v-4H4z"}>
</path>
<path d={"M9.500 12.500h.01M14 12.500h.01M18.500 12.500h.01"} strokeWidth={"2.200"}>
</path>
</svg>
</>
  )
}

export function WhatsappIcon() {
  return (
<>
<svg width={"22"} height={"22"} viewBox={"0 0 28 28"} fill={"none"} stroke={"var(--foreground)"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
<path d={"M14 3.500a10.500 10.500 0 0 0-9 15.800L3.500 24.500l5.400-1.400A10.500 10.500 0 1 0 14 3.500z"}>
</path>
<path d={"M10.200 9.600c-.4 3.600 2.800 7.200 7.200 7.600l1.600-1.800-2.600-1.500-1.100 1c-1.400-.5-2.500-1.600-3-3l1-1.100L11.700 8z"}>
</path>
</svg>
</>
  )
}

export function NoHardwareIcon() {
  return (
<>
<svg className={"nr"} width={"96"} height={"84"} viewBox={"0 0 96 84"} fill={"none"} stroke={"var(--primary-hover)"} strokeWidth={"1.500"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
<rect x={"14"} y={"10"} width={"68"} height={"26"} rx={"4"}>
</rect>
<rect x={"14"} y={"44"} width={"68"} height={"26"} rx={"4"}>
</rect>
<path d={"M24 23h.01M24 57h.01M36 23h30M36 57h30"}>
</path>
<path className={"sl"} d={"M6 78L90 4"} stroke={"var(--primary-hover)"} strokeWidth={"2.200"}>
</path>
</svg>
</>
  )
}

export function DevicesIcon() {
  return (
<>
<svg viewBox={"0 0 130 64"} width={"130"} height={"84"} aria-hidden={"true"} fill={"none"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<g stroke={"var(--primary)"} strokeWidth={"1.500"}>
<rect x={"1"} y={"6"} width={"74"} height={"50"} rx={"5"}>
</rect>
<path d={"M1 18H75"}>
</path>
<circle cx={"9"} cy={"12"} r={"1.500"} fill={"var(--primary)"}>
</circle>
<rect x={"92"} y={"2"} width={"30"} height={"58"} rx={"6"}>
</rect>
<path d={"M104 54h6"}>
</path>
</g>
<path d={"M12 30H60M12 40H48"} stroke={"var(--line-strong)"} strokeWidth={"1.500"}>
</path>
</svg>
</>
  )
}

export function AuditTrailIcon() {
  return (
<>
<svg viewBox={"0 0 150 56"} width={"150"} height={"56"} aria-hidden={"true"} fill={"none"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<path d={"M10 4V52"} stroke={"var(--line-strong)"} strokeWidth={"1.500"}>
</path>
<g fill={"var(--background)"} stroke={"var(--success)"} strokeWidth={"1.500"}>
<circle cx={"10"} cy={"8"} r={"4"}>
</circle>
<circle cx={"10"} cy={"28"} r={"4"}>
</circle>
<circle cx={"10"} cy={"48"} r={"4"}>
</circle>
</g>
<path d={"M24 8H100M24 28H128M24 48H84"} stroke={"var(--line-strong)"} strokeWidth={"1.500"}>
</path>
<path d={"M131 45l4 4 8-9"} stroke={"var(--success)"} strokeWidth={"1.800"}>
</path>
</svg>
</>
  )
}

export function OnPremIcon() {
  return (
<>
<svg width={"28"} height={"28"} viewBox={"0 0 28 28"} fill={"none"} stroke={"var(--foreground)"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<rect x={"4"} y={"5"} width={"20"} height={"7.500"} rx={"1.800"}>
</rect>
<rect x={"4"} y={"15.500"} width={"20"} height={"7.500"} rx={"1.800"}>
</rect>
<path d={"M8 8.800h.01M8 19.300h.01M13 8.800h7M13 19.300h7"}>
</path>
</svg>
</>
  )
}

export function PrivateCloudIcon() {
  return (
<>
<svg width={"28"} height={"28"} viewBox={"0 0 28 28"} fill={"none"} stroke={"var(--foreground)"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<path d={"M8 22.500a5.500 5.500 0 0 1-.9-10.900A7 7 0 0 1 20.600 10 6.300 6.300 0 0 1 20 22.500z"}>
</path>
<rect x={"11.300"} y={"14.500"} width={"5.400"} height={"4.500"} rx={"1"}>
</rect>
<path d={"M12.500 14.500V13a1.500 1.500 0 0 1 3 0v1.500"}>
</path>
</svg>
</>
  )
}

export function SaasIcon() {
  return (
<>
<svg width={"28"} height={"28"} viewBox={"0 0 28 28"} fill={"none"} stroke={"var(--foreground)"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<path d={"M8 22.500a5.500 5.500 0 0 1-.9-10.900A7 7 0 0 1 20.600 10 6.300 6.300 0 0 1 20 22.500z"}>
</path>
<path d={"M14 19.300v-6.300M11.500 15.300L14 12.800l2.500 2.500"}>
</path>
</svg>
</>
  )
}

export function UpgradesIcon() {
  return (
<>
<svg className={"hi hi-sync"} width={"20"} height={"20"} viewBox={"0 0 64 64"} fill={"none"} stroke={"var(--primary-hover)"} strokeWidth={"3.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"} style={{flex: "none"}}>
<style>
{" .hi-sync { transform-origin: center !important; transition: transform 0.4s ease !important; } :hover .hi-sync, .hi-sync:hover { animation: syncRotate 1.8s linear infinite !important; } @keyframes syncRotate { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } } "}
</style>
<path className={"a-arrow-top"} d={"M52 24a22 22 0 0 0-40-6M12 8v10h10"}>
</path>
<path className={"a-arrow-bottom"} d={"M12 40a22 22 0 0 0 40 6M52 56V46H42"}>
</path>
</svg>
</>
  )
}

export function WatchHubIcon() {
  return (
<>
<svg width={"40"} height={"40"} viewBox={"0 0 28 28"} fill={"none"} stroke={"var(--primary)"} strokeWidth={"1.3"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<rect x={"3"} y={"8"} width={"16"} height={"12"} rx={"2"}>
</rect>
<path d={"M19 12.5l6-3.5v10l-6-3.5"}>
</path>
<circle className={"a-rec"} cx={"7.5"} cy={"12"} r={"1.4"} fill={"var(--primary)"} stroke={"none"}>
</circle>
</svg>
</>
  )
}

export function AlarmHubIcon() {
  return (
<>
<svg width={"40"} height={"40"} viewBox={"0 0 28 28"} fill={"none"} stroke={"var(--warning)"} strokeWidth={"1.3"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<g className={"a-bell"}>
<path d={"M14 4a6 6 0 0 0-6 6v5l-2 3h16l-2-3v-5a6 6 0 0 0-6-6z"}>
</path>
<path d={"M11 21a3 3 0 0 0 6 0"}>
</path>
</g>
</svg>
</>
  )
}

export function VaultHubIcon() {
  return (
<>
<svg width={"40"} height={"40"} viewBox={"0 0 28 28"} fill={"none"} stroke={"var(--primary-hover)"} strokeWidth={"1.3"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<ellipse className={"a-lid"} cx={"14"} cy={"7.5"} rx={"9"} ry={"3.5"}>
</ellipse>
<path d={"M5 7.5v13c0 2 4 3.5 9 3.5s9-1.5 9-3.5v-13M5 14c0 2 4 3.5 9 3.5s9-1.5 9-3.5"}>
</path>
</svg>
</>
  )
}

export function PulseHubIcon() {
  return (
<>
<svg width={"40"} height={"40"} viewBox={"0 0 28 28"} fill={"none"} stroke={"var(--success)"} strokeWidth={"1.3"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<path className={"a-pulse"} d={"M3 14h6l3-8 4 16 3-8h6"}>
</path>
</svg>
</>
  )
}

export function ControlHubIcon() {
  return (
<>
<svg width={"40"} height={"40"} viewBox={"0 0 28 28"} fill={"none"} stroke={"var(--primary)"} strokeWidth={"1.3"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<path d={"M4 8h20M4 14h20M4 20h20"}>
</path>
<circle className={"a-k a-k1"} cx={"8"} cy={"8"} r={"2.5"} fill={"var(--background)"}>
</circle>
<circle className={"a-k a-k2"} cx={"20"} cy={"14"} r={"2.5"} fill={"var(--background)"}>
</circle>
<circle className={"a-k a-k3"} cx={"9"} cy={"20"} r={"2.5"} fill={"var(--background)"}>
</circle>
</svg>
</>
  )
}

export function AssetHubIcon() {
  return (
<>
<svg width={"40"} height={"40"} viewBox={"0 0 28 28"} fill={"none"} stroke={"var(--warning)"} strokeWidth={"1.3"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<g className={"a-tag"}>
<path d={"M4 4h10l10 10-10 10L4 14z"}>
</path>
<circle cx={"9"} cy={"9"} r={"1.6"} fill={"var(--warning)"}>
</circle>
</g>
</svg>
</>
  )
}

export function BroadcastHubIcon() {
  return (
<>
<svg width={"40"} height={"40"} viewBox={"0 0 28 28"} fill={"none"} stroke={"var(--primary)"} strokeWidth={"1.3"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<circle cx={"14"} cy={"14"} r={"2.5"} fill={"var(--primary)"}>
</circle>
<path className={"a-w1"} d={"M9 9a7 7 0 0 0 0 10M19 9a7 7 0 0 1 0 10"}>
</path>
<path className={"a-w2"} d={"M5.5 5.5a12 12 0 0 0 0 17M22.5 5.5a12 12 0 0 1 0 17"}>
</path>
</svg>
</>
  )
}

export function InsightHubIcon() {
  return (
<>
<svg width={"40"} height={"40"} viewBox={"0 0 28 28"} fill={"none"} stroke={"var(--primary)"} strokeWidth={"1.3"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<path d={"M3 24h22"}>
</path>
<path className={"a-bar"} d={"M7 21v-6"}>
</path>
<path className={"a-bar a-b2"} d={"M12 21V9"}>
</path>
<path className={"a-bar a-b3"} d={"M17 21v-8"}>
</path>
<path className={"a-bar a-b4"} d={"M22 21V5"}>
</path>
</svg>
</>
  )
}

export function IntellveAiIcon() {
  return (
<>
<svg width={"40"} height={"40"} viewBox={"0 0 28 28"} fill={"none"} stroke={"var(--ai-text)"} strokeWidth={"1.3"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<circle cx={"6"} cy={"7"} r={"2.5"}>
</circle>
<circle cx={"6"} cy={"21"} r={"2.5"}>
</circle>
<circle className={"a-node"} cx={"22"} cy={"14"} r={"3.5"}>
</circle>
<path className={"a-link"} d={"M8.5 8l10 4.5M8.5 20l10-4.5"}>
</path>
</svg>
</>
  )
}

export function BfsiIcon() {
  return (
<>
<svg className={"hi hi-bfsi"} width={"34"} height={"34"} viewBox={"0 0 24 24"} fill={"none"} stroke={"var(--primary)"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
<path className={"a-roof"} d={"M3 9.5L12 4l9 5.5"}>
</path>
<path className={"a-pillars"} d={"M5 10.5v7M9.5 10.5v7M14.5 10.5v7M19 10.5v7"}>
</path>
<path className={"a-base"} d={"M3 20h18"}>
</path>
</svg>
</>
  )
}

export function LogisticsIcon() {
  return (
<>
<svg className={"hi hi-logistics"} width={"34"} height={"34"} viewBox={"0 0 24 24"} fill={"none"} stroke={"var(--primary)"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
<path className={"a-body"} d={"M2 6.5h11V17H2z"}>
</path>
<path className={"a-cabin"} d={"M13 9.5h4l3.5 3.5V17H13"}>
</path>
<circle className={"a-wheel a-w1"} cx={"6.5"} cy={"18"} r={"1.8"}>
</circle>
<circle className={"a-wheel a-w2"} cx={"16.5"} cy={"18"} r={"1.8"}>
</circle>
</svg>
</>
  )
}

export function HospitalityIcon() {
  return (
<>
<svg className={"hi hi-hospitality"} width={"34"} height={"34"} viewBox={"0 0 24 24"} fill={"none"} stroke={"var(--primary)"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
<path className={"a-bed-frame"} d={"M3 6v13M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-8v6"}>
</path>
<circle className={"a-pillow"} cx={"6.8"} cy={"11.5"} r={"2"}>
</circle>
</svg>
</>
  )
}

export function ManufacturingIcon() {
  return (
<>
<svg className={"hi hi-manufacturing"} width={"34"} height={"34"} viewBox={"0 0 24 24"} fill={"none"} stroke={"var(--primary)"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
<path className={"a-factory"} d={"M3 20V11l6 3.5V11l6 3.5V5h4v15z"}>
</path>
<path className={"a-doors"} d={"M7 17.5h2M12 17.5h2"}>
</path>
</svg>
</>
  )
}

export function RefineryIcon() {
  return (
<>
<svg className={"hi hi-refinery"} width={"34"} height={"34"} viewBox={"0 0 24 24"} fill={"none"} stroke={"var(--primary)"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
<path className={"a-drop"} d={"M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"}>
</path>
<path className={"a-glint"} d={"M9.5 14.5a2.7 2.7 0 0 0 2.5 2.5"}>
</path>
</svg>
</>
  )
}

export function SmartCityIcon() {
  return (
<>
<svg width={"34"} height={"34"} viewBox={"0 0 24 24"} fill={"none"} stroke={"var(--primary)"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<path d={"M3 21h18"}>
</path>
<path d={"M5 21V11h5v10"}>
</path>
<path d={"M10 21V4h6v17"}>
</path>
<path d={"M16 21v-8h3v8"}>
</path>
<path d={"M12.5 8h1M12.5 12h1M12.5 16h1"}>
</path>
</svg>
</>
  )
}

export function CtaFlowIcon() {
  return (
<>
<svg className={"mh4-cases-ct-m"} viewBox={"0 0 200 110"} aria-hidden={"true"} fill={"none"} stroke={"var(--primary-hover)"} strokeWidth={"1.4"} strokeLinecap={"round"}>
<style>
{" .mh4-cases-ct-m .a-flow { stroke-dasharray: 4 6; animation: mh4FlowPass 1.5s linear infinite; } .mh4-cases-ct-m .a-pulse-core { transform-box: fill-box !important; transform-origin: center !important; animation: mh4CorePulse 1.2s ease-in-out infinite alternate; } .mh4-cases-ct-m .a-box { transition: all 0.3s ease; } @keyframes mh4FlowPass { 0% { stroke-dashoffset: 20; } 100% { stroke-dashoffset: 0; } } @keyframes mh4CorePulse { 0% { transform: scale(0.85); fill: #2AC4F4; filter: drop-shadow(0 0 2px rgba(42, 196, 244, 0.4)); } 100% { transform: scale(1.25); fill: #ffffff; filter: drop-shadow(0 0 8px rgba(42, 196, 244, 0.9)); } } "}
</style>
<rect className={"a-box"} x={"12"} y={"14"} width={"22"} height={"16"} rx={"2"} opacity={".7"}>
</rect>
<rect className={"a-box"} x={"12"} y={"47"} width={"22"} height={"16"} rx={"2"} opacity={".7"}>
</rect>
<rect className={"a-box"} x={"12"} y={"80"} width={"22"} height={"16"} rx={"2"} opacity={".7"}>
</rect>
<path className={"a-flow"} d={"M34 22C80 22 80 55 116 55M34 55H116M34 88C80 88 80 55 116 55"}>
</path>
<rect className={"a-box-main"} x={"116"} y={"33"} width={"64"} height={"44"} rx={"4"}>
</rect>
<circle className={"a-pulse-core"} cx={"148"} cy={"55"} r={"5"} fill={"var(--primary)"} stroke={"none"}>
</circle>
</svg>
</>
  )
}

export function CaseFlowIcon() {
  return (
<>
<svg viewBox={"0 0 220 80"} width={"180"} style={{display: "block", height: "auto"}} aria-label={"Four campuses converging onto one screen"}>
<g fill={"var(--foreground)"} stroke={"var(--line-strong)"} strokeWidth={"1.2"}>
<rect x={"0.600"} y={"5.600"} width={"9"} height={"9"}>
</rect>
<rect x={"0.600"} y={"25.600"} width={"9"} height={"9"}>
</rect>
<rect x={"0.600"} y={"45.600"} width={"9"} height={"9"}>
</rect>
<rect x={"0.600"} y={"65.600"} width={"9"} height={"9"}>
</rect>
</g>
<g fill={"none"} stroke={"var(--line-strong)"} strokeWidth={"1.2"} strokeLinejoin={"round"}>
<path d={"M10 10H100L130 40H150M10 30H120L130 40H150M10 50H120L130 40H150M10 70H100L130 40H150"}>
</path>
</g>
<rect x={"150"} y={"24"} width={"56"} height={"32"} rx={"5"} fill={"var(--brand)"}>
</rect>
</svg>
</>
  )
}

export function CaseFlow2Icon() {
  return (
<>
<svg viewBox={"0 0 220 80"} width={"180"} style={{display: "block", height: "auto"}} aria-label={"Four campuses converging onto one screen"}>
<g fill={"var(--foreground)"} stroke={"var(--line-strong)"} strokeWidth={"1.2"}>
<rect x={"0.600"} y={"5.600"} width={"9"} height={"9"}>
</rect>
<rect x={"0.600"} y={"25.600"} width={"9"} height={"9"}>
</rect>
<rect x={"0.600"} y={"45.600"} width={"9"} height={"9"}>
</rect>
<rect x={"0.600"} y={"65.600"} width={"9"} height={"9"}>
</rect>
</g>
<g fill={"none"} stroke={"var(--line-strong)"} strokeWidth={"1.2"} strokeLinejoin={"round"}>
<path d={"M10 10H100L130 40H150M10 30H120L130 40H150M10 50H120L130 40H150M10 70H100L130 40H150"}>
</path>
</g>
<rect x={"150"} y={"24"} width={"56"} height={"32"} rx={"5"} fill={"var(--brand)"}>
</rect>
</svg>
</>
  )
}

export function AppraisedIcon() {
  return (
<>
<svg width={"30"} height={"30"} viewBox={"0 0 24 24"} fill={"none"} stroke={"var(--primary)"} strokeWidth={"1.600"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
<circle cx={"12"} cy={"9"} r={"6"}>
</circle>
<path d={"M8.500 14L7 22l5-3 5 3-1.500-8"}>
</path>
</svg>
</>
  )
}

import { notFound } from 'next/navigation'

// Sends unknown URLs to the branded 404. More specific routes (including /admin and /api) win.
export default function CatchAll() {
  notFound()
}

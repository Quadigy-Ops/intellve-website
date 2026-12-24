/** The server's clock, in milliseconds. The Contact page shows Mumbai time from this, never from the visitor's device. */
export function GET() {
  return Response.json(Date.now(), { headers: { 'Cache-Control': 'no-store' } })
}

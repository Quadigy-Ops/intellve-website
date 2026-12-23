// Round numbers, closer together where most estates are.
const stops = [1, 2, 3, 5, 8, 12, 20, 30, 40, 50, 75, 100, 150, 200, 300, 400, 500, 750, 1000, 1500, 2000, 3500, 5000, 7500, 10000, 20000]

/** Number of sites: typed exactly, or dragged. Only the typed field is sent. */
export function SiteCount({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const count = Number(value)
  const stop = stops.filter((size) => size <= count).length
  return (
    <div>
      <label htmlFor="sites" className="block text-sm font-semibold">
        Number of sites<span className="font-normal text-subtle-foreground"> (optional)</span>
      </label>
      <input
        id="sites"
        name="sites"
        type="number"
        min={1}
        inputMode="numeric"
        placeholder="0"
        value={value}
        onChange={(event) => onChange(event.target.value.slice(0, 6))}
        className="w-full appearance-none border-b border-input bg-transparent pt-1 pb-1 font-heading text-h2 tabular-nums outline-none [-moz-appearance:textfield] placeholder:text-subtle-foreground focus-visible:border-primary focus-visible:shadow-[0_1px_0_var(--primary)] [&::-webkit-inner-spin-button]:appearance-none"
      />
      <input
        type="range"
        aria-label="Number of sites, slider"
        aria-valuetext={count > 0 ? `${count} sites` : 'Not set'}
        min={0}
        max={stops.length}
        value={stop}
        onChange={(event) => onChange(String(stops[Number(event.target.value) - 1] ?? ''))}
        className="mt-1 -mb-2.5 block h-11 w-full touch-pan-y console-range"
      />
    </div>
  )
}

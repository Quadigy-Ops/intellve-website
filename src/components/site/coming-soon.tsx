export function IntellveAiNote({ text }: { text: string }) {
  return (
    <div className="mt-8 flex flex-col items-start gap-4 rounded-lg edge-ai p-7 sm:flex-row sm:items-center sm:gap-7">
      <div className="flex shrink-0 items-center gap-3">
        <h3 className="text-h3 text-ai-text">IntellveAI</h3>
        <span className="rounded-full bg-ai px-3 py-1 font-heading text-xs font-semibold text-ai-foreground">
          Coming soon
        </span>
      </div>
      <p className="max-w-[65ch] text-muted-foreground">{text}</p>
    </div>
  )
}

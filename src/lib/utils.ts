import { createCn } from "cn/config"

export type { ClassValue } from "cn"

// Register the custom type scale from globals.css. Without this, cn() reads
// text-eyebrow or text-display as a color and drops it next to text-primary.
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "h2", "h3", "eyebrow", "body-lg", "body"] }],
    },
  },
})

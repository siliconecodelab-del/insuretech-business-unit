import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "placeholder:text-[#9f9f9f] focus-visible:border-[#4a4af4] focus-visible:ring-[2px] aria-invalid:ring-[#ff6d50]/20 aria-invalid:border-[#ff6d50]",
        "flex field-sizing-content min-h-16 w-full rounded-[4px] border border-white/15 bg-white px-4 py-3 text-[18px] shadow-none transition-[color,box-shadow] outline-none focus-visible:ring-[#4a4af4] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }

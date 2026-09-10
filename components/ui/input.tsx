import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-[#101820] placeholder:text-[#9f9f9f] selection:bg-[#4a4af4] selection:text-white",
        "h-12 w-full min-w-0 rounded-[4px] border border-white/15 bg-white px-4 py-3 text-[18px] shadow-none transition-[color,box-shadow] outline-none",
        "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "focus-visible:border-[#4a4af4] focus-visible:ring-[2px] focus-visible:ring-[#4a4af4]",
        "aria-invalid:ring-[#ff6d50]/20 aria-invalid:border-[#ff6d50]",
        className
      )}
      {...props}
    />
  )
}

export { Input }

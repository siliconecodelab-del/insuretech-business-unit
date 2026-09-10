"use client"

import * as React from "react"
import * as SeparatorPrimitive from "@radix-ui/react-separator"

import { cn } from "@/lib/utils"

function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        "data-[orientation=horizontal]:bg-gradient-to-r data-[orientation=horizontal]:from-[rgba(74,74,244,0.1)] data-[orientation=horizontal]:via-[#4a4af4] data-[orientation=horizontal]:to-[rgba(74,74,244,0.1)] data-[orientation=horizontal]:opacity-50",
        "data-[orientation=vertical]:bg-[#4a4af4] data-[orientation=vertical]:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Separator }

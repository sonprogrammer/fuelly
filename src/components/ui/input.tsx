import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn(
        "h-14 w-full min-w-0 rounded-control border-2 border-transparent bg-background px-4 text-[17px] text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-60",
        className
      )}
      {...props}
    />
  )
}

export { Input }

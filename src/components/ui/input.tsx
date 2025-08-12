import * as React from "react"

import { cn } from "@/utils/cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 flex min-w-0 bg-transparent text-base transition-none outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "w-[254px] h-[32px] p-[12px] bg-[color:var(--neutral-3)]", 
        "border-0 focus:border-0 hover:border-0",
        "ring-0 focus:ring-0",                    
        "shadow-none focus:shadow-none",          
        "rounded-none",  
        className
      )}
      {...props}
    />
  )
}

export { Input }

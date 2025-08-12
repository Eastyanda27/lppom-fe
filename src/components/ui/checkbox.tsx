import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { CheckIcon } from "lucide-react"
import { cn } from "@/utils/cn"

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      {...props}
      className={cn(
        // Border gradient wrapper
        "peer relative size-4 shrink-0 rounded-[4px] p-[1px] bg-gradient-to-r from-[#A51FF6] to-[#007BFF]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    >
      {/* Kotak putih di dalam border */}
      <div className="w-full h-full bg-white dark:bg-neutral-900 rounded-[3px] flex items-center justify-center">
        <CheckboxPrimitive.Indicator>
          <CheckIcon className="size-3.5 text-[#A51FF6]" />
        </CheckboxPrimitive.Indicator>
      </div>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }

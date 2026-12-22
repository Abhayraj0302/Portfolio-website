import { cn } from "@/lib/utils"
import { CommandMenu } from "@/components/command-menu"

/** Mobile counterpart of the header controls, floating at the bottom. */
export function SiteBottomNav() {
  return (
    <div
      className={cn(
        "fixed! bottom-[calc(--spacing(2)+env(safe-area-inset-bottom,0))] left-1/2 z-50 flex w-fit -translate-x-1/2 items-center bg-popover px-2.5 py-1 shadow-md ring ring-foreground sm:hidden dark:ring-muted-foreground",
        "*:data-[slot=command-menu-trigger]:min-w-20 *:data-[slot=command-menu-trigger]:gap-2 *:data-[slot=command-menu-trigger]:rounded-none *:data-[slot=command-menu-trigger]:border-none *:data-[slot=command-menu-trigger]:bg-transparent *:data-[slot=command-menu-trigger]:px-0 *:data-[slot=command-menu-trigger]:hover:bg-transparent *:data-[slot=command-menu-trigger]:active:scale-none"
      )}
    >
      <CommandMenu />
    </div>
  )
}

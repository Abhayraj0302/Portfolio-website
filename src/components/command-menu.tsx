"use client"

import { useCallback, useState } from "react"
import {
  ArrowRight01Icon,
  Copy01Icon,
  CornerDownLeftIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { MonitorIcon, MoonStarIcon, SunMediumIcon } from "lucide-react"
import { useTheme } from "next-themes"
import { useHotkeys } from "react-hotkeys-hook"

import { useTiks } from "@rexa-developer/tiks/react"

import { useClickSound } from "@/hooks/soundcn/use-click-sound"
import { copyText } from "@/utils/copy"
import { decodeEmail } from "@/utils/string"
import { Button } from "@/components/ui/button"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { toast } from "@/components/ui/toast"
import { ArMark } from "@/components/ar-mark"
import { SearchIcon } from "@/components/icons"
import { SECTIONS } from "@/config/site"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"
import { SOCIAL_ICONS } from "@/features/portfolio/components/social-link-icons"

export function CommandMenu({ enabledHotkeys }: { enabledHotkeys?: boolean }) {
  const [open, setOpen] = useState(false)
  const { setTheme } = useTheme()
  const [click] = useClickSound()
  const { success: tiksSuccess } = useTiks()

  useHotkeys(
    "mod+k, slash",
    (e) => {
      e.preventDefault()
      setOpen((value) => !value)
    },
    { enabled: !!enabledHotkeys }
  )

  const run = useCallback((action: () => void) => {
    setOpen(false)
    action()
  }, [])

  return (
    <>
      <Button
        data-slot="command-menu-trigger"
        className="gap-1.5 border-none px-1.5 text-muted-foreground will-change-[scale] select-none"
        variant="ghost"
        size="sm"
        onClick={() => setOpen(true)}
      >
        <SearchIcon />
        <span className="font-sans text-sm/4 font-medium sm:sr-only">
          Search…
        </span>
        <KbdGroup className="hidden gap-0.75 md:flex">
          <Kbd className="w-5 min-w-auto">⌘</Kbd>
          <Kbd className="w-5 min-w-auto">K</Kbd>
        </KbdGroup>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search…" />

        <CommandList className="min-h-80">
          <CommandEmpty>No results found.</CommandEmpty>

          <CommandGroup heading="Sections">
            {SECTIONS.map((section) => (
              <CommandItem
                key={section.href}
                value={`section ${section.title}`}
                onSelect={() =>
                  run(() => {
                    window.location.hash = section.href
                  })
                }
              >
                <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={1.75} />
                {section.title}
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Social">
            {SOCIAL_LINKS.map((link) => (
              <CommandItem
                key={link.name}
                value={`social ${link.title} ${link.handle}`}
                onSelect={() =>
                  run(() => window.open(link.href, "_blank", "noopener"))
                }
              >
                <span className="flex size-5 items-center justify-center [&_svg]:size-4!">
                  {SOCIAL_ICONS[link.name]}
                </span>
                {link.title}
                <span className="ml-auto text-xs text-muted-foreground">
                  {link.handle}
                </span>
              </CommandItem>
            ))}
            <CommandItem
              value="copy email"
              onSelect={() =>
                run(async () => {
                  if (await copyText(decodeEmail(USER.emailB64))) {
                    tiksSuccess()
                    toast.add({ type: "success", title: "Email copied" })
                  }
                })
              }
            >
              <HugeiconsIcon icon={Copy01Icon} strokeWidth={1.75} />
              Copy email
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Theme">
            {(
              [
                ["light", "Light", SunMediumIcon],
                ["dark", "Dark", MoonStarIcon],
                ["system", "System", MonitorIcon],
              ] as const
            ).map(([value, label, Icon]) => (
              <CommandItem
                key={value}
                value={`theme ${label}`}
                onSelect={() =>
                  run(() => {
                    click()
                    setTheme(value)
                  })
                }
              >
                <Icon strokeWidth={1.75} />
                {label}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>

        <div className="flex h-10" />
        <div className="absolute inset-x-0 bottom-0 flex h-10 items-center justify-between gap-2 rounded-b-2xl px-4 text-xs font-medium">
          <ArMark className="h-3.5 text-muted-foreground" />
          <div className="flex items-center gap-2 max-sm:hidden">
            <span>Select</span>
            <Kbd>
              <HugeiconsIcon icon={CornerDownLeftIcon} strokeWidth={1.75} />
            </Kbd>
          </div>
        </div>
      </CommandDialog>
    </>
  )
}

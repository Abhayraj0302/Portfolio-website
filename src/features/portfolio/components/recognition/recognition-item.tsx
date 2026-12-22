import { ChampionIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUpRightIcon } from "lucide-react"

import {
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { IconTile } from "@/components/ui/icon-tile"
import { Separator } from "@/components/ui/separator"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Collapsible,
  CollapsibleChevronsUpDownIcon,
} from "@/components/collapsible-animated"
import { Markdown } from "@/components/markdown"
import type { RecognitionEntry } from "@/features/portfolio/types/recognition"

export function RecognitionItem({ entry }: { entry: RecognitionEntry }) {
  const canExpand = !!entry.description
  const meta = [entry.kind, entry.issuer, entry.date].filter(Boolean)

  return (
    <Collapsible>
      <div className="relative flex items-center hover:bg-accent-muted">
        <IconTile className="mx-4">
          <HugeiconsIcon icon={ChampionIcon} strokeWidth={1.75} />
        </IconTile>

        <div className="flex flex-1 items-center gap-2 border-l border-dashed border-line p-4">
          <div className="flex-1">
            <h3 className="mb-1 leading-snug font-medium text-balance">
              {canExpand ? (
                <CollapsibleTrigger className="text-left">
                  <span className="absolute inset-0" aria-hidden />
                  {entry.title}
                </CollapsibleTrigger>
              ) : (
                entry.title
              )}
            </h3>

            <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
              {meta.map((item, index) => (
                <span key={index} className="flex items-center gap-x-2">
                  {index > 0 && (
                    <Separator
                      className="data-vertical:h-4 data-vertical:self-center"
                      orientation="vertical"
                      aria-hidden
                    />
                  )}
                  <span className="tabular-nums">{item}</span>
                </span>
              ))}
            </p>
          </div>

          {entry.link && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <a
                    className="relative flex size-6 shrink-0 items-center justify-center text-muted-foreground after:absolute after:-inset-2 hover:text-foreground"
                    href={entry.link}
                    target="_blank"
                    rel="noopener"
                    aria-label="Open credential"
                  >
                    <ArrowUpRightIcon className="pointer-events-none size-4" strokeWidth={1.75} />
                  </a>
                }
              />
              <TooltipContent>
                <p>Open credential</p>
              </TooltipContent>
            </Tooltip>
          )}

          {canExpand && (
            <div className="shrink-0 text-muted-foreground [&_svg]:size-4">
              <CollapsibleChevronsUpDownIcon duration={0.15} strokeWidth={1.75} />
            </div>
          )}
        </div>
      </div>

      {canExpand && (
        <CollapsibleContent className="overflow-hidden">
          <div className="typeset typeset-description border-t border-line p-4">
            <Markdown>{entry.description}</Markdown>
          </div>
        </CollapsibleContent>
      )}
    </Collapsible>
  )
}

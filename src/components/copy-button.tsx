"use client"

import { IconCheck, IconCopy, IconX } from "@tabler/icons-react"

import type { CopyButtonProps } from "@/components/copy-button-primitive"
import { CopyButton as CopyButtonPrimitive } from "@/components/copy-button-primitive"

export function CopyButton({ size = "icon-sm", ...props }: CopyButtonProps) {
  return (
    <CopyButtonPrimitive
      variant="secondary"
      size={size}
      idleIcon={<IconCopy strokeWidth={1.75} />}
      doneIcon={<IconCheck strokeWidth={1.75} />}
      errorIcon={<IconX strokeWidth={1.75} />}
      {...props}
    />
  )
}

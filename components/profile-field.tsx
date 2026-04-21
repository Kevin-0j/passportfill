'use client'

import { CopyButton } from './copy-button'

interface ProfileFieldProps {
  label: string
  value: string
}

export function ProfileField({ label, value }: ProfileFieldProps) {
  if (!value) return null

  return (
    <div className="flex items-center justify-between gap-2 py-2 border-b border-border/50 last:border-b-0">
      <div className="flex flex-col gap-0.5 min-w-0">
        <span className="text-xs text-muted-foreground uppercase tracking-wide">
          {label}
        </span>
        <span className="text-sm font-medium truncate">{value}</span>
      </div>
      <CopyButton value={value} label={label} />
    </div>
  )
}

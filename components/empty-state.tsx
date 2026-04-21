'use client'

import { UserPlus } from 'lucide-react'
import { AddProfileDialog } from './add-profile-dialog'
import type { TravelProfile } from '@/lib/types'

interface EmptyStateProps {
  onAdd: (profile: TravelProfile) => void
}

export function EmptyState({ onAdd }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="size-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <UserPlus className="size-8 text-muted-foreground" />
      </div>
      <h2 className="text-xl font-semibold mb-2">No travel profiles yet</h2>
      <p className="text-muted-foreground mb-6 max-w-sm">
        Add your first travel profile to quickly copy passport details when
        booking flights.
      </p>
      <AddProfileDialog onAdd={onAdd} />
    </div>
  )
}

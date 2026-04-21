'use client'

import { useEffect, useState } from 'react'
import { ProfileCard } from '@/components/profile-card'
import { AddProfileDialog } from '@/components/add-profile-dialog'
import { EmptyState } from '@/components/empty-state'
import { ThemeToggle } from '@/components/theme-toggle'
import { PrivacyBadge } from '@/components/privacy-badge'
import { getProfiles, addProfile, deleteProfile } from '@/lib/storage'
import type { TravelProfile } from '@/lib/types'

export default function HomePage() {
  const [profiles, setProfiles] = useState<TravelProfile[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setProfiles(getProfiles())
  }, [])

  const handleAddProfile = (profile: TravelProfile) => {
    const updated = addProfile(profile)
    setProfiles(updated)
  }

  const handleDeleteProfile = (id: string) => {
    const updated = deleteProfile(id)
    setProfiles(updated)
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-5xl px-4 py-8" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-4 py-8">
        {/* Header */}
        <header className="flex flex-col gap-6 mb-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                PassportFill
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base">
                Your personal travel identity vault
              </p>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <PrivacyBadge />
            {profiles.length > 0 && <AddProfileDialog onAdd={handleAddProfile} />}
          </div>
        </header>

        {/* Content */}
        {profiles.length === 0 ? (
          <EmptyState onAdd={handleAddProfile} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profiles
              .sort((a, b) => b.createdAt - a.createdAt)
              .map((profile) => (
                <ProfileCard
                  key={profile.id}
                  profile={profile}
                  onDelete={handleDeleteProfile}
                />
              ))}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t text-center">
          <p className="text-xs text-muted-foreground">
            Your data is stored locally in your browser and never sent to any
            server.
          </p>
        </footer>
      </div>
    </div>
  )
}

import type { TravelProfile } from './types'

const STORAGE_KEY = 'passportfill_profiles'

export function getProfiles(): TravelProfile[] {
  if (typeof window === 'undefined') return []
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function saveProfiles(profiles: TravelProfile[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles))
}

export function addProfile(profile: TravelProfile): TravelProfile[] {
  const profiles = getProfiles()
  profiles.push(profile)
  saveProfiles(profiles)
  return profiles
}

export function deleteProfile(id: string): TravelProfile[] {
  const profiles = getProfiles().filter((p) => p.id !== id)
  saveProfiles(profiles)
  return profiles
}

export function updateProfile(updatedProfile: TravelProfile): TravelProfile[] {
  const profiles = getProfiles().map((p) =>
    p.id === updatedProfile.id ? updatedProfile : p
  )
  saveProfiles(profiles)
  return profiles
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}

'use client'

import { Trash2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardAction } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { ProfileField } from './profile-field'
import type { TravelProfile } from '@/lib/types'

interface ProfileCardProps {
  profile: TravelProfile
  onDelete: (id: string) => void
}

function formatDate(dateString: string): string {
  if (!dateString) return ''
  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return dateString
  }
}

export function ProfileCard({ profile, onDelete }: ProfileCardProps) {
  const isExpiringSoon = () => {
    if (!profile.expiryDate) return false
    const expiry = new Date(profile.expiryDate)
    const sixMonthsFromNow = new Date()
    sixMonthsFromNow.setMonth(sixMonthsFromNow.getMonth() + 6)
    return expiry <= sixMonthsFromNow
  }

  const isExpired = () => {
    if (!profile.expiryDate) return false
    return new Date(profile.expiryDate) < new Date()
  }

  return (
    <Card className="relative overflow-hidden transition-shadow hover:shadow-md">
      {isExpired() && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-destructive" />
      )}
      {!isExpired() && isExpiringSoon() && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-amber-500" />
      )}
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{profile.nickname}</CardTitle>
        <CardAction>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                className="size-7 text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="size-4" />
                <span className="sr-only">Delete profile</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete profile?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete {profile.nickname}&apos;s travel
                  profile. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => onDelete(profile.id)}
                  className="bg-destructive text-white hover:bg-destructive/90"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardAction>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex flex-col">
          <ProfileField label="First Name / Given Names" value={profile.firstName} />
          <ProfileField label="Last Name / Surnames" value={profile.lastName} />
          <ProfileField label="Full Name" value={profile.fullName} />
          <ProfileField
            label="Date of Birth"
            value={formatDate(profile.dateOfBirth)}
          />
          <ProfileField label="Passport Number" value={profile.passportNumber} />
          <ProfileField label="Nationality" value={profile.nationality} />
          <ProfileField
            label="Expiry Date"
            value={formatDate(profile.expiryDate)}
          />
        </div>
        {isExpired() && (
          <p className="mt-3 text-xs text-destructive font-medium">
            Passport expired
          </p>
        )}
        {!isExpired() && isExpiringSoon() && (
          <p className="mt-3 text-xs text-amber-600 dark:text-amber-500 font-medium">
            Expiring within 6 months
          </p>
        )}
      </CardContent>
    </Card>
  )
}

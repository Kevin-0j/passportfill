'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { TravelProfile } from '@/lib/types'
import { generateId } from '@/lib/storage'

interface AddProfileDialogProps {
  onAdd: (profile: TravelProfile) => void
}

export function AddProfileDialog({ onAdd }: AddProfileDialogProps) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    nickname: '',
    firstName: '',
    lastName: '',
    fullName: '',
    dateOfBirth: '',
    passportNumber: '',
    nationality: '',
    expiryDate: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const profile: TravelProfile = {
      id: generateId(),
      ...formData,
      createdAt: Date.now(),
    }

    onAdd(profile)
    setFormData({
      nickname: '',
      firstName: '',
      lastName: '',
      fullName: '',
      dateOfBirth: '',
      passportNumber: '',
      nationality: '',
      expiryDate: '',
    })
    setOpen(false)
  }

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const isValid = formData.nickname.trim() && formData.firstName.trim() && formData.lastName.trim()

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="size-4" />
          Add Profile
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add Travel Profile</DialogTitle>
            <DialogDescription>
              Enter passport details exactly as they appear on the document.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="nickname">
                Nickname <span className="text-muted-foreground">(e.g. Mum, Partner)</span>
              </Label>
              <Input
                id="nickname"
                placeholder="Michael"
                value={formData.nickname}
                onChange={handleChange('nickname')}
                autoComplete="off"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="firstName">
                First Name / Given Names <span className="text-destructive">*</span>
              </Label>
              <Input
                id="firstName"
                placeholder="MICHAEL JAMES"
                value={formData.firstName}
                onChange={handleChange('firstName')}
                className="uppercase"
                autoComplete="off"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="lastName">
                Last Name / Surnames <span className="text-destructive">*</span>
              </Label>
              <Input
                id="lastName"
                placeholder="SMITH"
                value={formData.lastName}
                onChange={handleChange('lastName')}
                className="uppercase"
                autoComplete="off"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="fullName">
                Full Legal Name
              </Label>
              <Input
                id="fullName"
                placeholder="MICHAEL JAMES SMITH"
                value={formData.fullName}
                onChange={handleChange('fullName')}
                className="uppercase"
                autoComplete="off"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={handleChange('dateOfBirth')}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="expiryDate">Expiry Date</Label>
                <Input
                  id="expiryDate"
                  type="date"
                  value={formData.expiryDate}
                  onChange={handleChange('expiryDate')}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="passportNumber">Passport Number</Label>
              <Input
                id="passportNumber"
                placeholder="AB1234567"
                value={formData.passportNumber}
                onChange={handleChange('passportNumber')}
                className="uppercase font-mono tracking-wider"
                autoComplete="off"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="nationality">Nationality</Label>
              <Input
                id="nationality"
                placeholder="British"
                value={formData.nationality}
                onChange={handleChange('nationality')}
                autoComplete="off"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!isValid}>
              Save Profile
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

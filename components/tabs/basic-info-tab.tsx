"use client"

import { useState } from "react"
import type { User } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Edit2 } from "lucide-react"

interface BasicInfoTabProps {
  user: User
  onUpdate: (user: User) => void
}

export function BasicInfoTab({ user, onUpdate }: BasicInfoTabProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState(
    user.basicInfo || {
      firstName: "",
      lastName: "",
      emailId: "",
      yearOfBirth: "",
      gender: "",
      phoneNumber: "",
      alternatePhone: "",
      address: "",
      pincode: "",
      domicileState: "",
      domicileCountry: "",
    },
  )

  const handleSave = () => {
    onUpdate({
      ...user,
      basicInfo: formData,
    })
    setIsEditing(false)
  }

  return (
    <div className="bg-white rounded-lg border border-[#6834FF] p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Basic Details</h2>
        <button onClick={() => setIsEditing(!isEditing)} className="p-2 hover:bg-muted rounded-lg transition-colors">
          <Edit2 className="w-5 h-5 text-[#6834FF]" />
        </button>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">First name</label>
            <input
              type="text"
              placeholder="e.g. John"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              disabled={!isEditing}
              className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Last name</label>
            <input
              type="text"
              placeholder="e.g. Doe"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              disabled={!isEditing}
              className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Email ID</label>
            <input
              type="email"
              placeholder="e.g. mrnobody@mail.com"
              value={formData.emailId}
              onChange={(e) => setFormData({ ...formData, emailId: e.target.value })}
              disabled={!isEditing}
              className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Year of birth</label>
            <select
              value={formData.yearOfBirth}
              onChange={(e) => setFormData({ ...formData, yearOfBirth: e.target.value })}
              disabled={!isEditing}
              className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
            >
              <option value="">YYYY</option>
              {Array.from({ length: 50 }, (_, i) => new Date().getFullYear() - i).map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Gender</label>
            <select
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              disabled={!isEditing}
              className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
            >
              <option value="">Select an option</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Phone number</label>
            <div className="flex gap-2">
              <select
                disabled={!isEditing}
                className="w-16 px-2 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
              >
                <option>🇮🇳</option>
              </select>
              <input
                type="tel"
                placeholder="8332883854"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                disabled={!isEditing}
                className="flex-1 px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-1">
            <label className="block text-sm font-medium text-foreground mb-2">Alternate Phone no</label>
            <input
              type="tel"
              placeholder="e.g. 9876543210"
              value={formData.alternatePhone}
              onChange={(e) => setFormData({ ...formData, alternatePhone: e.target.value })}
              disabled={!isEditing}
              className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Address</label>
            <textarea
              placeholder="Enter here"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              disabled={!isEditing}
              className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF] min-h-24"
            />
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Pincode</label>
              <input
                type="text"
                placeholder="Enter here"
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                disabled={!isEditing}
                className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Domicile state</label>
              <select
                value={formData.domicileState}
                onChange={(e) => setFormData({ ...formData, domicileState: e.target.value })}
                disabled={!isEditing}
                className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
              >
                <option value="">Select an option</option>
                <option value="maharashtra">Maharashtra</option>
                <option value="delhi">Delhi</option>
                <option value="karnataka">Karnataka</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Domicile country</label>
          <select
            value={formData.domicileCountry}
            onChange={(e) => setFormData({ ...formData, domicileCountry: e.target.value })}
            disabled={!isEditing}
            className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
          >
            <option value="">Select an option</option>
            <option value="india">India</option>
            <option value="usa">USA</option>
            <option value="uk">UK</option>
          </select>
        </div>

        {isEditing && (
          <div className="flex gap-3 justify-end pt-4">
            <Button onClick={() => setIsEditing(false)} variant="outline">
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-[#6834FF] hover:bg-[#5a2dd9] text-white">
              Save
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

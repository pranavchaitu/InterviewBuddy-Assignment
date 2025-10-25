"use client"

import { useState } from "react"
import type { User } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Edit2, Plus, X } from "lucide-react"

interface ExperienceTabProps {
  user: User
  onUpdate: (user: User) => void
}

export function ExperienceTab({ user, onUpdate }: ExperienceTabProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [experienceData, setExperienceData] = useState(
    user.experience || {
      workExperience: [],
      linkedin: "",
      resume: "",
    },
  )

  const handleAddExperience = () => {
    setExperienceData({
      ...experienceData,
      workExperience: [...experienceData.workExperience, { domain: "", subDomain: "", experience: "" }],
    })
  }

  const handleRemoveExperience = (index: number) => {
    setExperienceData({
      ...experienceData,
      workExperience: experienceData.workExperience.filter((_, i) => i !== index),
    })
  }

  const handleUpdateExperience = (index: number, field: string, value: string) => {
    const updated = [...experienceData.workExperience]
    updated[index] = { ...updated[index], [field]: value }
    setExperienceData({ ...experienceData, workExperience: updated })
  }

  const handleSave = () => {
    onUpdate({
      ...user,
      experience: experienceData,
    })
    setIsEditing(false)
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Work Experience</h2>
          <button onClick={() => setIsEditing(!isEditing)} className="p-2 hover:bg-muted rounded-lg transition-colors">
            <Edit2 className="w-5 h-5 text-[#6834FF]" />
          </button>
        </div>

        <div className="space-y-6">
          {experienceData.workExperience.map((exp, index) => (
            <div key={index} className="space-y-4 pb-6 border-b border-border last:border-b-0">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-foreground">Domain</label>
                {isEditing && (
                  <button
                    onClick={() => handleRemoveExperience(index)}
                    className="text-destructive hover:bg-destructive/10 p-1 rounded"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <input
                type="text"
                placeholder="e.g. Technology"
                value={exp.domain}
                onChange={(e) => handleUpdateExperience(index, "domain", e.target.value)}
                disabled={!isEditing}
                className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
              />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Sub-domain</label>
                  <input
                    type="text"
                    placeholder="e.g. MERN Stack"
                    value={exp.subDomain}
                    onChange={(e) => handleUpdateExperience(index, "subDomain", e.target.value)}
                    disabled={!isEditing}
                    className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Experience</label>
                  <select
                    value={exp.experience}
                    onChange={(e) => handleUpdateExperience(index, "experience", e.target.value)}
                    disabled={!isEditing}
                    className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
                  >
                    <option value="">Select an option</option>
                    <option value="0-1">0-1 years</option>
                    <option value="1-3">1-3 years</option>
                    <option value="3-5">3-5 years</option>
                    <option value="5+">5+ years</option>
                  </select>
                </div>
              </div>
            </div>
          ))}

          {isEditing && (
            <button
              onClick={handleAddExperience}
              className="flex items-center gap-2 text-[#6834FF] hover:text-[#5a2dd9] font-medium"
            >
              <Plus className="w-4 h-4" />
              Add Experience
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">LinkedIn</h2>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <Edit2 className="w-5 h-5 text-[#6834FF]" />
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Profile URL</label>
            <input
              type="url"
              placeholder="linkedin.com/in/mybean"
              value={experienceData.linkedin}
              onChange={(e) => setExperienceData({ ...experienceData, linkedin: e.target.value })}
              disabled={!isEditing}
              className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
            />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Resume</h2>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <Edit2 className="w-5 h-5 text-[#6834FF]" />
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Upload Resume</label>
            {experienceData.resume ? (
              <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                <span className="text-sm">{experienceData.resume}</span>
                {isEditing && (
                  <button
                    onClick={() => setExperienceData({ ...experienceData, resume: "" })}
                    className="ml-auto text-destructive hover:bg-destructive/10 p-1 rounded"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            ) : (
              <input
                type="file"
                disabled={!isEditing}
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    setExperienceData({ ...experienceData, resume: e.target.files[0].name })
                  }
                }}
                className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
              />
            )}
          </div>
        </div>
      </div>

      {isEditing && (
        <div className="flex gap-3 justify-end">
          <Button onClick={() => setIsEditing(false)} variant="outline">
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-[#6834FF] hover:bg-[#5a2dd9] text-white">
            Save
          </Button>
        </div>
      )}
    </div>
  )
}

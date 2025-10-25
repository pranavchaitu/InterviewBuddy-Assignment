"use client"

import { useState } from "react"
import type { User } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Edit2 } from "lucide-react"

interface EducationSkillsTabProps {
  user: User
  onUpdate: (user: User) => void
}

export function EducationSkillsTab({ user, onUpdate }: EducationSkillsTabProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [educationData, setEducationData] = useState(
    user.education || {
      school: "",
      degree: "",
      course: "",
      yearOfCompletion: "",
      grade: "",
    },
  )
  const [skillsData, setSkillsData] = useState(
    user.skills || {
      skills: "",
      projects: "",
    },
  )

  const handleSave = () => {
    onUpdate({
      ...user,
      education: educationData,
      skills: skillsData,
    })
    setIsEditing(false)
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Education Details</h2>
          <button onClick={() => setIsEditing(!isEditing)} className="p-2 hover:bg-muted rounded-lg transition-colors">
            <Edit2 className="w-5 h-5 text-[#6834FF]" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">School / College</label>
              <input
                type="text"
                placeholder="e.g. Lincoln College"
                value={educationData.school}
                onChange={(e) => setEducationData({ ...educationData, school: e.target.value })}
                disabled={!isEditing}
                className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Highest degree or equivalent</label>
              <input
                type="text"
                placeholder="e.g. Bachelors in Technology"
                value={educationData.degree}
                onChange={(e) => setEducationData({ ...educationData, degree: e.target.value })}
                disabled={!isEditing}
                className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Course</label>
            <input
              type="text"
              placeholder="e.g. Computer science engineering"
              value={educationData.course}
              onChange={(e) => setEducationData({ ...educationData, course: e.target.value })}
              disabled={!isEditing}
              className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Year of completion</label>
              <select
                value={educationData.yearOfCompletion}
                onChange={(e) => setEducationData({ ...educationData, yearOfCompletion: e.target.value })}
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
              <label className="block text-sm font-medium text-foreground mb-2">Grade</label>
              <input
                type="text"
                placeholder="Enter here"
                value={educationData.grade}
                onChange={(e) => setEducationData({ ...educationData, grade: e.target.value })}
                disabled={!isEditing}
                className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Skills & Projects</h2>
          <button onClick={() => setIsEditing(!isEditing)} className="p-2 hover:bg-muted rounded-lg transition-colors">
            <Edit2 className="w-5 h-5 text-[#6834FF]" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Skills</label>
            <textarea
              placeholder="Enter here"
              value={skillsData.skills}
              onChange={(e) => setSkillsData({ ...skillsData, skills: e.target.value })}
              disabled={!isEditing}
              className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF] min-h-32"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Projects</label>
            <textarea
              placeholder="Enter here"
              value={skillsData.projects}
              onChange={(e) => setSkillsData({ ...skillsData, projects: e.target.value })}
              disabled={!isEditing}
              className="w-full px-4 py-2 border border-border rounded-lg bg-muted disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#6834FF] min-h-32"
            />
          </div>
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

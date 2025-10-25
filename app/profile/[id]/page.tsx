"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import type { User } from "@/app/page"
import { Header } from "@/components/header"
import { ProfileHeader } from "@/components/profile-header"
import { BasicInfoTab } from "@/components/tabs/basic-info-tab"
import { EducationSkillsTab } from "@/components/tabs/education-skills-tab"
import { ExperienceTab } from "@/components/tabs/experience-tab"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

type TabType = "basic" | "education" | "experience"

export default function ProfilePage() {
  const params = useParams()
  const userId = params.id as string
  const [user, setUser] = useState<User | null>(null)
  const [activeTab, setActiveTab] = useState<TabType>("basic")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const savedUsers = localStorage.getItem("users")
    if (savedUsers) {
      try {
        const users: User[] = JSON.parse(savedUsers)
        const foundUser = users.find((u) => u.id === userId)
        setUser(foundUser || null)
      } catch (error) {
        console.error("Failed to load user:", error)
      }
    }
    setIsLoading(false)
  }, [userId])

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser)
    const savedUsers = localStorage.getItem("users")
    if (savedUsers) {
      try {
        const users: User[] = JSON.parse(savedUsers)
        const updatedUsers = users.map((u) => (u.id === updatedUser.id ? updatedUser : u))
        localStorage.setItem("users", JSON.stringify(updatedUsers))
      } catch (error) {
        console.error("Failed to update user:", error)
      }
    }
  }

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="p-8 text-center">
          <p className="text-muted-foreground">User not found</p>
          <Link href="/" className="text-[#6834FF] hover:underline mt-4 inline-block">
            Back to Users
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="p-8">
        <Link href="/" className="flex items-center gap-2 text-[#6834FF] hover:text-[#5a2dd9] mb-6">
          <ChevronLeft className="w-4 h-4" />
          Back to Users
        </Link>

        <ProfileHeader user={user} />

        <div className="mt-8">
          <div className="flex gap-6 border-b border-border mb-6">
            <button
              onClick={() => setActiveTab("basic")}
              className={`pb-3 font-medium transition-colors ${
                activeTab === "basic"
                  ? "text-[#6834FF] border-b-2 border-[#6834FF]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Basic info
            </button>
            <button
              onClick={() => setActiveTab("education")}
              className={`pb-3 font-medium transition-colors relative ${
                activeTab === "education"
                  ? "text-[#6834FF] border-b-2 border-[#6834FF]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Education & skills
              {activeTab === "education" && (
                <span className="absolute -top-2 -right-2 w-2 h-2 bg-orange-500 rounded-full"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("experience")}
              className={`pb-3 font-medium transition-colors ${
                activeTab === "experience"
                  ? "text-[#6834FF] border-b-2 border-[#6834FF]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Experience
            </button>
          </div>

          {activeTab === "basic" && <BasicInfoTab user={user} onUpdate={handleUpdateUser} />}
          {activeTab === "education" && <EducationSkillsTab user={user} onUpdate={handleUpdateUser} />}
          {activeTab === "experience" && <ExperienceTab user={user} onUpdate={handleUpdateUser} />}
        </div>
      </div>
    </main>
  )
}

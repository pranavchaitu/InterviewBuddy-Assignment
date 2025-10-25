"use client"

import type { User } from "@/app/page"
import { Copy } from "lucide-react"

interface ProfileHeaderProps {
  user: User
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  const handleCopyEmail = () => {
    navigator.clipboard.writeText(user.email)
  }

  return (
    <div className="bg-white rounded-lg border border-border p-8">
      <div className="flex gap-6">
        <div className="w-32 h-32 rounded-full bg-[#F0EBFF] flex items-center justify-center flex-shrink-0">
          <svg className="w-16 h-16 text-[#6834FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </div>

        <div className="flex-1">
          <h1 className="text-3xl font-bold text-foreground mb-2">{user.name}</h1>
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <span>{user.email}</span>
            <button onClick={handleCopyEmail} className="p-1 hover:bg-muted rounded transition-colors">
              <Copy className="w-4 h-4" />
            </button>
          </div>
          <p className="text-muted-foreground">{user.contact}</p>
        </div>
      </div>
    </div>
  )
}

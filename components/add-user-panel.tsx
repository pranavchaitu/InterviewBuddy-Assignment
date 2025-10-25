"use client"

import type React from "react"
import { useState } from "react"
import type { User } from "@/app/page"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface AddUserPanelProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (user: Omit<User, "id">) => void
}

export function AddUserPanel({ isOpen, onClose, onAdd }: AddUserPanelProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.contact) {
      onAdd({
        name: formData.name,
        email: formData.email,
        contact: formData.contact,
      })
      setFormData({ name: "", email: "", contact: "" })
    }
  }

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40 transition-opacity" onClick={onClose} />
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-white">
          <h2 className="text-lg font-semibold">Add User</h2>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Name of the user</label>
            <input
              type="text"
              placeholder="Type here"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">E-mail</label>
            <input
              type="email"
              placeholder="Type here"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Contact</label>
            <input
              type="tel"
              placeholder="Type here"
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6834FF]"
            />
          </div>

          <div className="flex gap-3 justify-end pt-4 border-t border-border sticky bottom-0 bg-white">
            <Button type="button" onClick={onClose} variant="outline" className="px-6 bg-transparent">
              Cancel
            </Button>
            <Button type="submit" className="bg-[#6834FF] hover:bg-[#5a2dd9] text-white px-6">
              Add
            </Button>
          </div>
        </form>
      </div>
    </>
  )
}

"use client"

import type { User } from "@/app/page"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Eye, Trash2 } from "lucide-react"

interface UsersTableProps {
  users: User[]
  onAddClick: () => void
  onDeleteUser: (userId: string) => void
  onUpdateUser: (user: User) => void
}

export function UsersTable({ users, onAddClick, onDeleteUser }: UsersTableProps) {
  return (
    <div className="bg-white rounded-lg border border-border">
      <div className="p-6 border-b border-border flex items-center justify-between">
        <h2 className="text-lg font-semibold">Users</h2>
        <Button onClick={onAddClick} className="bg-[#6834FF] hover:bg-[#5a2dd9] text-white">
          + Add user
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Sr. No</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">User name</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">E-mail</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4 text-sm">{index + 1}</td>
                <td className="px-6 py-4 text-sm">{user.name}</td>
                <td className="px-6 py-4 text-sm">{user.email}</td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center gap-3">
                    <Link href={`/profile/${user.id}`}>
                      <Eye className="w-5 h-5 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
                    </Link>
                    <button
                      onClick={() => onDeleteUser(user.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {users.length === 0 && (
        <div className="p-8 text-center text-muted-foreground">No users found. Click "Add user" to create one.</div>
      )}
    </div>
  )
}

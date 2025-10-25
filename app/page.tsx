"use client"

import { useState, useEffect } from "react"
import { UsersTable } from "@/components/users-table"
import { AddUserPanel } from "@/components/add-user-panel"
import { Header } from "@/components/header"

export interface User {
  id: string
  name: string
  email: string
  contact: string
  basicInfo?: {
    firstName: string
    lastName: string
    emailId: string
    yearOfBirth: string
    gender: string
    phoneNumber: string
    alternatePhone: string
    address: string
    pincode: string
    domicileState: string
    domicileCountry: string
  }
  education?: {
    school: string
    degree: string
    course: string
    yearOfCompletion: string
    grade: string
  }
  skills?: {
    skills: string
    projects: string
  }
  experience?: {
    workExperience: Array<{
      domain: string
      subDomain: string
      experience: string
    }>
    linkedin: string
    resume: string
  }
}

const MOCK_USERS: User[] = [
  {
    id: "1",
    name: "Dave Richards",
    email: "dave@mail.com",
    contact: "+91 8332883854",
    basicInfo: {
      firstName: "Dave",
      lastName: "Richards",
      emailId: "dave@mail.com",
      yearOfBirth: "1990",
      gender: "Male",
      phoneNumber: "+91 8332883854",
      alternatePhone: "",
      address: "123 Main Street",
      pincode: "110001",
      domicileState: "Delhi",
      domicileCountry: "India",
    },
  },
  {
    id: "2",
    name: "Abhishek Hari",
    email: "hari@mail.com",
    contact: "+91 9876543210",
    basicInfo: {
      firstName: "Abhishek",
      lastName: "Hari",
      emailId: "hari@mail.com",
      yearOfBirth: "1992",
      gender: "Male",
      phoneNumber: "+91 9876543210",
      alternatePhone: "",
      address: "456 Oak Avenue",
      pincode: "110002",
      domicileState: "Delhi",
      domicileCountry: "India",
    },
  },
]

export default function Home() {
  const [users, setUsers] = useState<User[]>([])
  const [isAddPanelOpen, setIsAddPanelOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // Load users from localStorage on mount
  useEffect(() => {
    const savedUsers = localStorage.getItem("users")
    if (savedUsers) {
      try {
        setUsers(JSON.parse(savedUsers))
      } catch (error) {
        console.error("Failed to load users from localStorage:", error)
        setUsers(MOCK_USERS)
        localStorage.setItem("users", JSON.stringify(MOCK_USERS))
      }
    } else {
      setUsers(MOCK_USERS)
      localStorage.setItem("users", JSON.stringify(MOCK_USERS))
    }
    setIsLoading(false)
  }, [])

  // Save users to localStorage whenever they change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("users", JSON.stringify(users))
    }
  }, [users, isLoading])

  const handleAddUser = (newUser: Omit<User, "id">) => {
    const user: User = {
      ...newUser,
      id: Date.now().toString(),
    }
    setUsers([...users, user])
    setIsAddPanelOpen(false)
  }

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter((user) => user.id !== userId))
  }

  const handleUpdateUser = (updatedUser: User) => {
    setUsers(users.map((user) => (user.id === updatedUser.id ? updatedUser : user)))
  }

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="p-8">
        <UsersTable
          users={users}
          onAddClick={() => setIsAddPanelOpen(true)}
          onDeleteUser={handleDeleteUser}
          onUpdateUser={handleUpdateUser}
        />
      </div>
      <AddUserPanel isOpen={isAddPanelOpen} onClose={() => setIsAddPanelOpen(false)} onAdd={handleAddUser} />
    </main>
  )
}

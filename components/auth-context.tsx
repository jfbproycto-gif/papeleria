"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  id: string
  username: string
  email: string
  role: "admin" | "vendedor" | "supervisor"
  fullName: string
}

interface AuthContextType {
  user: User | null
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock users for demonstration
const mockUsers: (User & { password: string })[] = [
  {
    id: "1",
    username: "admin",
    password: "admin123",
    email: "admin@papeleria.com",
    role: "admin",
    fullName: "Administrador Sistema",
  },
  {
    id: "2",
    username: "vendedor1",
    password: "vend123",
    email: "vendedor1@papeleria.com",
    role: "vendedor",
    fullName: "Juan Pérez",
  },
  {
    id: "3",
    username: "supervisor1",
    password: "super123",
    email: "supervisor1@papeleria.com",
    role: "supervisor",
    fullName: "María González",
  },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const initializeAuth = () => {
      if (typeof window !== "undefined") {
        const storedUser = localStorage.getItem("papeleria_user")
        if (storedUser) {
          try {
            setUser(JSON.parse(storedUser))
          } catch (error) {
            console.error("Error parsing stored user:", error)
            localStorage.removeItem("papeleria_user")
          }
        }
      }
      setIsLoading(false)
    }

    initializeAuth()
  }, [])

  const login = async (username: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const foundUser = mockUsers.find((u) => u.username === username && u.password === password)

    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser
      setUser(userWithoutPassword)
      if (typeof window !== "undefined") {
        localStorage.setItem("papeleria_user", JSON.stringify(userWithoutPassword))
      }
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    if (typeof window !== "undefined") {
      localStorage.removeItem("papeleria_user")
    }
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

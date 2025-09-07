"use client"

import type React from "react"
import { useAuth } from "@/components/auth-context"
import { useRouter, usePathname } from "next/navigation"
import Sidebar from "@/components/layout/sidebar"
import Header from "@/components/layout/header"
import LoginForm from "@/components/login-form"
import { Package } from "lucide-react"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { user, logout, isLoading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  const getActiveModule = () => {
    if (pathname === "/dashboard" || pathname === "/") return "dashboard"
    const segments = pathname.split("/")
    return segments[1] || "dashboard"
  }

  const handleModuleChange = (moduleId: string) => {
    if (moduleId === "dashboard") {
      router.push("/dashboard")
    } else {
      router.push(`/${moduleId}`)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Package className="h-12 w-12 mx-auto mb-4 text-primary animate-pulse" />
          <p className="font-manrope text-muted-foreground">Cargando sistema...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <LoginForm />
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeModule={getActiveModule()} onModuleChange={handleModuleChange} user={user} onLogout={logout} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeModule={getActiveModule()} user={user} />

        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  )
}

"use client"

import { useAuth } from "@/components/auth-context"
import UserManagementModule from "@/components/user-management-module"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield } from "lucide-react"

export default function UsersPage() {
  const { user } = useAuth()

  if (!user || user.role !== "admin") {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-geist">
            <Shield className="h-5 w-5 text-destructive" />
            Acceso Restringido
          </CardTitle>
          <CardDescription className="font-manrope">No tienes permisos para acceder a este módulo</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-32 text-muted-foreground">
            <div className="text-center">
              <Shield className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="font-manrope">Solo administradores pueden gestionar usuarios</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return <UserManagementModule />
}

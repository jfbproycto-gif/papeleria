"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/components/auth-context"
import { UserPlus, Edit, Trash2, Shield, Eye, EyeOff, Search } from "lucide-react"

interface User {
  id: string
  username: string
  email: string
  fullName: string
  role: "admin" | "vendedor" | "supervisor"
  status: "active" | "inactive"
  createdAt: string
  lastLogin?: string
}

type UserRole = User["role"]

const mockUsers: User[] = [
  {
    id: "1",
    username: "admin",
    email: "admin@papeleria.com",
    fullName: "Administrador Sistema",
    role: "admin",
    status: "active",
    createdAt: "2024-01-01",
    lastLogin: "2024-01-15 10:30",
  },
  {
    id: "2",
    username: "vendedor1",
    email: "vendedor1@papeleria.com",
    fullName: "Juan Pérez",
    role: "vendedor",
    status: "active",
    createdAt: "2024-01-05",
    lastLogin: "2024-01-15 09:15",
  },
  {
    id: "3",
    username: "supervisor1",
    email: "supervisor1@papeleria.com",
    fullName: "María González",
    role: "supervisor",
    status: "active",
    createdAt: "2024-01-10",
    lastLogin: "2024-01-14 16:45",
  },
  {
    id: "4",
    username: "vendedor2",
    email: "vendedor2@papeleria.com",
    fullName: "Carlos Rodríguez",
    role: "vendedor",
    status: "inactive",
    createdAt: "2024-01-12",
  },
]

const roleLabels = {
  admin: "Administrador",
  supervisor: "Supervisor",
  vendedor: "Vendedor",
}

const roleColors = {
  admin: "bg-destructive",
  supervisor: "bg-chart-3",
  vendedor: "bg-chart-1",
}

export default function UserManagementModule() {
  const { user: currentUser } = useAuth()
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [showPassword, setShowPassword] = useState(false)

  const [newUser, setNewUser] = useState({
    username: "",
    email: "",
    fullName: "",
    role: "vendedor" as UserRole,
    password: "",
    confirmPassword: "",
  })

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === "all" || user.role === roleFilter
    const matchesStatus = statusFilter === "all" || user.status === statusFilter

    return matchesSearch && matchesRole && matchesStatus
  })

  const handleAddUser = () => {
    if (newUser.password !== newUser.confirmPassword) {
      alert("Las contraseñas no coinciden")
      return
    }

    const user: User = {
      id: Date.now().toString(),
      username: newUser.username,
      email: newUser.email,
      fullName: newUser.fullName,
      role: newUser.role,
      status: "active",
      createdAt: new Date().toISOString().split("T")[0],
    }

    setUsers([...users, user])
    setNewUser({
      username: "",
      email: "",
      fullName: "",
      role: "vendedor",
      password: "",
      confirmPassword: "",
    })
    setIsAddDialogOpen(false)
  }

  const handleEditUser = (user: User) => {
    setEditingUser(user)
  }

  const handleUpdateUser = () => {
    if (editingUser) {
      setUsers(users.map((u) => (u.id === editingUser.id ? editingUser : u)))
      setEditingUser(null)
    }
  }

  const handleDeleteUser = (userId: string) => {
    if (confirm("¿Está seguro de eliminar este usuario?")) {
      setUsers(users.filter((u) => u.id !== userId))
    }
  }

  const toggleUserStatus = (userId: string) => {
    setUsers(users.map((u) => (u.id === userId ? { ...u, status: u.status === "active" ? "inactive" : "active" } : u)))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-geist font-semibold">Gestión de Usuarios</h3>
          <p className="text-sm text-muted-foreground font-manrope">Administre usuarios y permisos del sistema</p>
        </div>

        {currentUser?.role === "admin" && (
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="font-manrope">
                <UserPlus className="h-4 w-4 mr-2" />
                Agregar Usuario
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="font-geist">Nuevo Usuario</DialogTitle>
                <DialogDescription className="font-manrope">Complete los datos del nuevo usuario</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="font-manrope">
                    Nombre Completo
                  </Label>
                  <Input
                    id="fullName"
                    value={newUser.fullName}
                    onChange={(e) => setNewUser({ ...newUser, fullName: e.target.value })}
                    className="font-manrope"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="username" className="font-manrope">
                    Usuario
                  </Label>
                  <Input
                    id="username"
                    value={newUser.username}
                    onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                    className="font-manrope"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-manrope">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                    className="font-manrope"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role" className="font-manrope">
                    Rol
                  </Label>
                  <Select
                    value={newUser.role}
                    onValueChange={(value: UserRole) => setNewUser({ ...newUser, role: value })}
                  >
                    <SelectTrigger className="font-manrope">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vendedor">Vendedor</SelectItem>
                      <SelectItem value="supervisor">Supervisor</SelectItem>
                      <SelectItem value="admin">Administrador</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password" className="font-manrope">
                    Contraseña
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={newUser.password}
                      onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                      className="font-manrope pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="font-manrope">
                    Confirmar Contraseña
                  </Label>
                  <Input
                    id="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    value={newUser.confirmPassword}
                    onChange={(e) => setNewUser({ ...newUser, confirmPassword: e.target.value })}
                    className="font-manrope"
                  />
                </div>
                <Button onClick={handleAddUser} className="w-full font-manrope">
                  Crear Usuario
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <Tabs defaultValue="users" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="users" className="font-manrope">
            Usuarios
          </TabsTrigger>
          <TabsTrigger value="permissions" className="font-manrope">
            Permisos
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Buscar usuarios..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 font-manrope"
                    />
                  </div>
                </div>
                <Select value={roleFilter} onValueChange={setRoleFilter}>
                  <SelectTrigger className="w-full sm:w-40 font-manrope">
                    <SelectValue placeholder="Filtrar por rol" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos los roles</SelectItem>
                    <SelectItem value="admin">Administrador</SelectItem>
                    <SelectItem value="supervisor">Supervisor</SelectItem>
                    <SelectItem value="vendedor">Vendedor</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-40 font-manrope">
                    <SelectValue placeholder="Filtrar por estado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="active">Activos</SelectItem>
                    <SelectItem value="inactive">Inactivos</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Users Table */}
          <Card>
            <CardContent className="pt-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-manrope">Usuario</TableHead>
                    <TableHead className="font-manrope">Rol</TableHead>
                    <TableHead className="font-manrope">Estado</TableHead>
                    <TableHead className="font-manrope">Último Acceso</TableHead>
                    <TableHead className="font-manrope">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div>
                          <p className="font-geist font-medium">{user.fullName}</p>
                          <p className="text-sm text-muted-foreground font-manrope">
                            @{user.username} • {user.email}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={`${roleColors[user.role]} text-white font-manrope`}>
                          {roleLabels[user.role]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.status === "active" ? "default" : "secondary"} className="font-manrope">
                          {user.status === "active" ? "Activo" : "Inactivo"}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-manrope">{user.lastLogin || "Nunca"}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {currentUser?.role === "admin" && (
                            <>
                              <Button variant="ghost" size="sm" onClick={() => handleEditUser(user)}>
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => toggleUserStatus(user.id)}>
                                {user.status === "active" ? (
                                  <EyeOff className="h-4 w-4" />
                                ) : (
                                  <Eye className="h-4 w-4" />
                                )}
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteUser(user.id)}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="permissions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-geist">
                <Shield className="h-5 w-5" />
                Permisos por Rol
              </CardTitle>
              <CardDescription className="font-manrope">
                Configuración de permisos para cada rol del sistema
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-geist text-destructive">Administrador</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="text-sm font-manrope space-y-1">
                        <p>✓ Gestión completa de inventario</p>
                        <p>✓ Configuración de precios</p>
                        <p>✓ Gestión de ventas</p>
                        <p>✓ Gestión de compras</p>
                        <p>✓ Cuentas por cobrar</p>
                        <p>✓ Gestión de usuarios</p>
                        <p>✓ Reportes avanzados</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-geist text-chart-3">Supervisor</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="text-sm font-manrope space-y-1">
                        <p>✓ Consulta de inventario</p>
                        <p>✓ Configuración de precios</p>
                        <p>✓ Gestión de ventas</p>
                        <p>✓ Consulta de compras</p>
                        <p>✓ Cuentas por cobrar</p>
                        <p>✗ Gestión de usuarios</p>
                        <p>✓ Reportes básicos</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-geist text-chart-1">Vendedor</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="text-sm font-manrope space-y-1">
                        <p>✓ Consulta de inventario</p>
                        <p>✓ Consulta de precios</p>
                        <p>✓ Registro de ventas</p>
                        <p>✗ Gestión de compras</p>
                        <p>✓ Consulta cuentas por cobrar</p>
                        <p>✗ Gestión de usuarios</p>
                        <p>✓ Reportes de ventas</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit User Dialog */}
      {editingUser && (
        <Dialog open={!!editingUser} onOpenChange={() => setEditingUser(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="font-geist">Editar Usuario</DialogTitle>
              <DialogDescription className="font-manrope">Modifique los datos del usuario</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="editFullName" className="font-manrope">
                  Nombre Completo
                </Label>
                <Input
                  id="editFullName"
                  value={editingUser.fullName}
                  onChange={(e) => setEditingUser({ ...editingUser, fullName: e.target.value })}
                  className="font-manrope"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editEmail" className="font-manrope">
                  Email
                </Label>
                <Input
                  id="editEmail"
                  type="email"
                  value={editingUser.email}
                  onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                  className="font-manrope"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editRole" className="font-manrope">
                  Rol
                </Label>
                <Select
                  value={editingUser.role}
                  onValueChange={(value: UserRole) => setEditingUser({ ...editingUser, role: value })}
                >
                  <SelectTrigger className="font-manrope">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vendedor">Vendedor</SelectItem>
                    <SelectItem value="supervisor">Supervisor</SelectItem>
                    <SelectItem value="admin">Administrador</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleUpdateUser} className="w-full font-manrope">
                Actualizar Usuario
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CreditCard, Plus, Search, Edit, AlertTriangle, CheckCircle, User } from "lucide-react"

interface Client {
  id: string
  name: string
  email: string
  phone: string
  address: string
  tax_id: string
  credit_limit: number
  credit_terms: number // days
  current_debt: number
  status: "active" | "suspended" | "inactive"
  created_date: string
  notes?: string
}

interface AccountReceivable {
  id: string
  invoice_number: string
  client_id: string
  client_name: string
  invoice_date: string
  due_date: string
  original_amount: number
  amount_owed: number
  amount_paid: number
  status: "pending" | "partial" | "paid" | "overdue"
  currency: "VES" | "USD" | "EUR"
  exchange_rate: number
  days_overdue: number
  aging_category: "current" | "1-30" | "31-60" | "61-90" | "90+"
  notes?: string
}

interface Payment {
  id: string
  receivable_id: string
  invoice_number: string
  client_name: string
  payment_date: string
  amount: number
  payment_method: "cash" | "transfer" | "check" | "card"
  reference: string
  currency: "VES" | "USD" | "EUR"
  exchange_rate: number
  user_id: string
  user_name: string
  notes?: string
}

const mockClients: Client[] = [
  {
    id: "1",
    name: "Empresa ABC",
    email: "contacto@empresaabc.com",
    phone: "+58 412-1234567",
    address: "Av. Principal, Caracas",
    tax_id: "J-12345678-9",
    credit_limit: 500000,
    credit_terms: 30,
    current_debt: 125000,
    status: "active",
    created_date: "2024-01-01",
    notes: "Cliente corporativo con buen historial de pagos",
  },
  {
    id: "2",
    name: "Colegio XYZ",
    email: "admin@colegioxyz.edu",
    phone: "+58 414-7654321",
    address: "Urbanización Los Rosales",
    tax_id: "J-87654321-0",
    credit_limit: 300000,
    credit_terms: 45,
    current_debt: 189500,
    status: "active",
    created_date: "2024-01-05",
    notes: "Institución educativa, pagos estacionales",
  },
  {
    id: "3",
    name: "Oficina 123",
    email: "compras@oficina123.com",
    phone: "+58 416-9876543",
    address: "Centro Comercial Los Leones",
    tax_id: "J-11223344-5",
    credit_limit: 200000,
    credit_terms: 30,
    current_debt: 67800,
    status: "suspended",
    created_date: "2024-01-10",
    notes: "Cliente suspendido por pagos tardíos",
  },
]

const calculateDaysOverdue = (dueDate: string): number => {
  const today = new Date()
  const due = new Date(dueDate)
  const diffTime = today.getTime() - due.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return Math.max(0, diffDays)
}

const getAgingCategory = (daysOverdue: number): "current" | "1-30" | "31-60" | "61-90" | "90+" => {
  if (daysOverdue <= 0) return "current"
  if (daysOverdue <= 30) return "1-30"
  if (daysOverdue <= 60) return "31-60"
  if (daysOverdue <= 90) return "61-90"
  return "90+"
}

const mockAccountsReceivable: AccountReceivable[] = [
  {
    id: "1",
    invoice_number: "F-001234",
    client_id: "1",
    client_name: "Empresa ABC",
    invoice_date: "2024-01-15",
    due_date: "2024-02-14",
    original_amount: 174000,
    amount_owed: 125000,
    amount_paid: 49000,
    status: "partial",
    currency: "VES",
    exchange_rate: 36.5,
    days_overdue: calculateDaysOverdue("2024-02-14"),
    aging_category: getAgingCategory(calculateDaysOverdue("2024-02-14")),
  },
  {
    id: "2",
    invoice_number: "F-001235",
    client_id: "2",
    client_name: "Colegio XYZ",
    invoice_date: "2024-01-10",
    due_date: "2024-02-24",
    original_amount: 89500,
    amount_owed: 89500,
    amount_paid: 0,
    status: "pending",
    currency: "VES",
    exchange_rate: 36.5,
    days_overdue: calculateDaysOverdue("2024-02-24"),
    aging_category: getAgingCategory(calculateDaysOverdue("2024-02-24")),
  },
  {
    id: "3",
    invoice_number: "F-001230",
    client_id: "3",
    client_name: "Oficina 123",
    invoice_date: "2023-12-15",
    due_date: "2024-01-14",
    original_amount: 67800,
    amount_owed: 67800,
    amount_paid: 0,
    status: "overdue",
    currency: "VES",
    exchange_rate: 36.5,
    days_overdue: calculateDaysOverdue("2024-01-14"),
    aging_category: getAgingCategory(calculateDaysOverdue("2024-01-14")),
  },
]

const mockPayments: Payment[] = [
  {
    id: "1",
    receivable_id: "1",
    invoice_number: "F-001234",
    client_name: "Empresa ABC",
    payment_date: "2024-01-20",
    amount: 49000,
    payment_method: "transfer",
    reference: "TRF-001234",
    currency: "VES",
    exchange_rate: 36.5,
    user_id: "admin",
    user_name: "Administrador",
    notes: "Pago parcial por transferencia bancaria",
  },
]

export default function AccountsReceivableModule() {
  const [activeTab, setActiveTab] = useState("receivables")
  const [clients, setClients] = useState<Client[]>(mockClients)
  const [receivables, setReceivables] = useState<AccountReceivable[]>(mockAccountsReceivable)
  const [payments, setPayments] = useState<Payment[]>(mockPayments)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [agingFilter, setAgingFilter] = useState<string>("all")
  const [isClientDialogOpen, setIsClientDialogOpen] = useState(false)
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false)
  const [selectedReceivable, setSelectedReceivable] = useState<AccountReceivable | null>(null)
  const [newClient, setNewClient] = useState<Partial<Client>>({
    credit_terms: 30,
    credit_limit: 100000,
    status: "active",
  })
  const [newPayment, setNewPayment] = useState<Partial<Payment>>({
    payment_method: "transfer",
    currency: "VES",
    exchange_rate: 36.5,
    user_name: "Administrador",
  })

  const currentRate = 36.5

  const filteredReceivables = receivables.filter((receivable) => {
    const matchesSearch =
      receivable.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      receivable.invoice_number.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || receivable.status === statusFilter
    const matchesAging = agingFilter === "all" || receivable.aging_category === agingFilter
    return matchesSearch && matchesStatus && matchesAging
  })

  const addClient = () => {
    if (newClient.name && newClient.email) {
      const client: Client = {
        id: Date.now().toString(),
        name: newClient.name || "",
        email: newClient.email || "",
        phone: newClient.phone || "",
        address: newClient.address || "",
        tax_id: newClient.tax_id || "",
        credit_limit: newClient.credit_limit || 100000,
        credit_terms: newClient.credit_terms || 30,
        current_debt: 0,
        status: (newClient.status as "active" | "suspended" | "inactive") || "active",
        created_date: new Date().toISOString().split("T")[0],
        notes: newClient.notes,
      }
      setClients([...clients, client])
      setNewClient({
        credit_terms: 30,
        credit_limit: 100000,
        status: "active",
      })
      setIsClientDialogOpen(false)
    }
  }

  const openPaymentDialog = (receivable: AccountReceivable) => {
    setSelectedReceivable(receivable)
    setNewPayment({
      ...newPayment,
      receivable_id: receivable.id,
      invoice_number: receivable.invoice_number,
      client_name: receivable.client_name,
      amount: receivable.amount_owed,
    })
    setIsPaymentDialogOpen(true)
  }

  const processPayment = () => {
    if (!selectedReceivable || !newPayment.amount || newPayment.amount <= 0) return

    const payment: Payment = {
      id: Date.now().toString(),
      receivable_id: selectedReceivable.id,
      invoice_number: selectedReceivable.invoice_number,
      client_name: selectedReceivable.client_name,
      payment_date: new Date().toISOString().split("T")[0],
      amount: newPayment.amount || 0,
      payment_method: (newPayment.payment_method as "cash" | "transfer" | "check" | "card") || "transfer",
      reference: newPayment.reference || "",
      currency: (newPayment.currency as "VES" | "USD" | "EUR") || "VES",
      exchange_rate: newPayment.exchange_rate || currentRate,
      user_id: "admin",
      user_name: newPayment.user_name || "Administrador",
      notes: newPayment.notes,
    }

    // Add payment to history
    setPayments([payment, ...payments])

    // Update receivable
    const updatedReceivables = receivables.map((receivable) => {
      if (receivable.id === selectedReceivable.id) {
        const newAmountPaid = receivable.amount_paid + payment.amount
        const newAmountOwed = receivable.original_amount - newAmountPaid
        const newStatus =
          newAmountOwed <= 0 ? "paid" : newAmountOwed < receivable.original_amount ? "partial" : receivable.status

        return {
          ...receivable,
          amount_paid: newAmountPaid,
          amount_owed: Math.max(0, newAmountOwed),
          status: newStatus as "pending" | "partial" | "paid" | "overdue",
        }
      }
      return receivable
    })
    setReceivables(updatedReceivables)

    // Update client debt
    const updatedClients = clients.map((client) => {
      if (client.id === selectedReceivable.client_id) {
        return {
          ...client,
          current_debt: Math.max(0, client.current_debt - payment.amount),
        }
      }
      return client
    })
    setClients(updatedClients)

    // Reset form
    setNewPayment({
      payment_method: "transfer",
      currency: "VES",
      exchange_rate: currentRate,
      user_name: "Administrador",
    })
    setSelectedReceivable(null)
    setIsPaymentDialogOpen(false)
  }

  const formatCurrency = (amount: number, currency: string) => {
    const symbols = { VES: "Bs.", USD: "$", EUR: "€" }
    return `${symbols[currency as keyof typeof symbols]} ${amount.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "default"
      case "partial":
        return "secondary"
      case "pending":
        return "outline"
      case "overdue":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getAgingColor = (category: string) => {
    switch (category) {
      case "current":
        return "default"
      case "1-30":
        return "secondary"
      case "31-60":
        return "outline"
      case "61-90":
        return "destructive"
      case "90+":
        return "destructive"
      default:
        return "outline"
    }
  }

  // Calculate aging report data
  const agingReport = {
    current: receivables.filter((r) => r.aging_category === "current").reduce((sum, r) => sum + r.amount_owed, 0),
    "1-30": receivables.filter((r) => r.aging_category === "1-30").reduce((sum, r) => sum + r.amount_owed, 0),
    "31-60": receivables.filter((r) => r.aging_category === "31-60").reduce((sum, r) => sum + r.amount_owed, 0),
    "61-90": receivables.filter((r) => r.aging_category === "61-90").reduce((sum, r) => sum + r.amount_owed, 0),
    "90+": receivables.filter((r) => r.aging_category === "90+").reduce((sum, r) => sum + r.amount_owed, 0),
  }

  const totalReceivables = receivables.reduce((sum, r) => sum + r.amount_owed, 0)
  const overdueReceivables = receivables
    .filter((r) => r.status === "overdue")
    .reduce((sum, r) => sum + r.amount_owed, 0)

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="receivables" className="font-manrope">
            Cuentas por Cobrar
          </TabsTrigger>
          <TabsTrigger value="clients" className="font-manrope">
            Clientes a Crédito
          </TabsTrigger>
          <TabsTrigger value="payments" className="font-manrope">
            Historial de Pagos
          </TabsTrigger>
          <TabsTrigger value="reports" className="font-manrope">
            Reportes
          </TabsTrigger>
        </TabsList>

        {/* Accounts Receivable Tab */}
        <TabsContent value="receivables" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-manrope text-muted-foreground">Total por Cobrar</p>
                    <p className="text-2xl font-geist font-bold">{formatCurrency(totalReceivables, "VES")}</p>
                  </div>
                  <CreditCard className="h-8 w-8 text-chart-5" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-manrope text-muted-foreground">Facturas Vencidas</p>
                    <p className="text-2xl font-geist font-bold text-destructive">
                      {formatCurrency(overdueReceivables, "VES")}
                    </p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-destructive" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-manrope text-muted-foreground">Clientes Activos</p>
                    <p className="text-2xl font-geist font-bold">
                      {clients.filter((c) => c.status === "active").length}
                    </p>
                  </div>
                  <User className="h-8 w-8 text-chart-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-manrope text-muted-foreground">Pagos del Mes</p>
                    <p className="text-2xl font-geist font-bold">
                      {formatCurrency(
                        payments.reduce((sum, p) => sum + p.amount, 0),
                        "VES",
                      )}
                    </p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-chart-1" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <CardTitle className="font-geist">Cuentas por Cobrar</CardTitle>
                  <CardDescription className="font-manrope">Gestiona las facturas pendientes de pago</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por cliente o factura..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos los estados</SelectItem>
                    <SelectItem value="pending">Pendiente</SelectItem>
                    <SelectItem value="partial">Parcial</SelectItem>
                    <SelectItem value="overdue">Vencida</SelectItem>
                    <SelectItem value="paid">Pagada</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={agingFilter} onValueChange={setAgingFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas las edades</SelectItem>
                    <SelectItem value="current">Al día</SelectItem>
                    <SelectItem value="1-30">1-30 días</SelectItem>
                    <SelectItem value="31-60">31-60 días</SelectItem>
                    <SelectItem value="61-90">61-90 días</SelectItem>
                    <SelectItem value="90+">+90 días</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-manrope">Factura</TableHead>
                      <TableHead className="font-manrope">Cliente</TableHead>
                      <TableHead className="font-manrope">Fecha Venc.</TableHead>
                      <TableHead className="font-manrope">Monto Original</TableHead>
                      <TableHead className="font-manrope">Saldo Pendiente</TableHead>
                      <TableHead className="font-manrope">Estado</TableHead>
                      <TableHead className="font-manrope">Antigüedad</TableHead>
                      <TableHead className="font-manrope">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredReceivables.map((receivable) => (
                      <TableRow key={receivable.id}>
                        <TableCell className="font-geist font-mono">{receivable.invoice_number}</TableCell>
                        <TableCell className="font-manrope">{receivable.client_name}</TableCell>
                        <TableCell className="font-geist">{receivable.due_date}</TableCell>
                        <TableCell className="font-geist">
                          {formatCurrency(receivable.original_amount, receivable.currency)}
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-geist font-semibold">
                              {formatCurrency(receivable.amount_owed, receivable.currency)}
                            </p>
                            {receivable.amount_paid > 0 && (
                              <p className="text-sm text-muted-foreground font-geist">
                                Pagado: {formatCurrency(receivable.amount_paid, receivable.currency)}
                              </p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusColor(receivable.status)} className="font-manrope">
                            {receivable.status === "pending" && "Pendiente"}
                            {receivable.status === "partial" && "Parcial"}
                            {receivable.status === "paid" && "Pagada"}
                            {receivable.status === "overdue" && "Vencida"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getAgingColor(receivable.aging_category)} className="font-manrope">
                            {receivable.aging_category === "current" && "Al día"}
                            {receivable.aging_category === "1-30" && "1-30 días"}
                            {receivable.aging_category === "31-60" && "31-60 días"}
                            {receivable.aging_category === "61-90" && "61-90 días"}
                            {receivable.aging_category === "90+" && "+90 días"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {receivable.status !== "paid" && (
                              <Button variant="outline" size="sm" onClick={() => openPaymentDialog(receivable)}>
                                Registrar Pago
                              </Button>
                            )}
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Clients Tab */}
        <TabsContent value="clients" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <CardTitle className="font-geist">Clientes a Crédito</CardTitle>
                  <CardDescription className="font-manrope">
                    Gestiona los perfiles de clientes con crédito
                  </CardDescription>
                </div>
                <Dialog open={isClientDialogOpen} onOpenChange={setIsClientDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Nuevo Cliente
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle className="font-geist">Agregar Cliente a Crédito</DialogTitle>
                      <DialogDescription className="font-manrope">
                        Complete la información del cliente
                      </DialogDescription>
                    </DialogHeader>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="client_name" className="font-manrope">
                          Nombre del Cliente *
                        </Label>
                        <Input
                          id="client_name"
                          value={newClient.name || ""}
                          onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                          placeholder="Ej: Empresa ABC"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="client_email" className="font-manrope">
                          Email *
                        </Label>
                        <Input
                          id="client_email"
                          type="email"
                          value={newClient.email || ""}
                          onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                          placeholder="contacto@empresa.com"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="client_phone" className="font-manrope">
                          Teléfono
                        </Label>
                        <Input
                          id="client_phone"
                          value={newClient.phone || ""}
                          onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                          placeholder="+58 412-1234567"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="client_tax_id" className="font-manrope">
                          RIF
                        </Label>
                        <Input
                          id="client_tax_id"
                          value={newClient.tax_id || ""}
                          onChange={(e) => setNewClient({ ...newClient, tax_id: e.target.value })}
                          placeholder="J-12345678-9"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="credit_limit" className="font-manrope">
                          Límite de Crédito (Bs)
                        </Label>
                        <Input
                          id="credit_limit"
                          type="number"
                          value={newClient.credit_limit || ""}
                          onChange={(e) =>
                            setNewClient({ ...newClient, credit_limit: Number.parseFloat(e.target.value) || 0 })
                          }
                          placeholder="100000"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="credit_terms" className="font-manrope">
                          Términos de Crédito (días)
                        </Label>
                        <Input
                          id="credit_terms"
                          type="number"
                          value={newClient.credit_terms || ""}
                          onChange={(e) =>
                            setNewClient({ ...newClient, credit_terms: Number.parseInt(e.target.value) || 30 })
                          }
                          placeholder="30"
                        />
                      </div>

                      <div className="col-span-2 space-y-2">
                        <Label htmlFor="client_address" className="font-manrope">
                          Dirección
                        </Label>
                        <Input
                          id="client_address"
                          value={newClient.address || ""}
                          onChange={(e) => setNewClient({ ...newClient, address: e.target.value })}
                          placeholder="Dirección completa"
                        />
                      </div>

                      <div className="col-span-2 space-y-2">
                        <Label htmlFor="client_notes" className="font-manrope">
                          Notas
                        </Label>
                        <Textarea
                          id="client_notes"
                          value={newClient.notes || ""}
                          onChange={(e) => setNewClient({ ...newClient, notes: e.target.value })}
                          placeholder="Notas adicionales sobre el cliente"
                          rows={2}
                        />
                      </div>
                    </div>

                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsClientDialogOpen(false)}>
                        Cancelar
                      </Button>
                      <Button onClick={addClient}>Agregar Cliente</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-manrope">Cliente</TableHead>
                      <TableHead className="font-manrope">Contacto</TableHead>
                      <TableHead className="font-manrope">Límite de Crédito</TableHead>
                      <TableHead className="font-manrope">Deuda Actual</TableHead>
                      <TableHead className="font-manrope">Disponible</TableHead>
                      <TableHead className="font-manrope">Términos</TableHead>
                      <TableHead className="font-manrope">Estado</TableHead>
                      <TableHead className="font-manrope">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {clients.map((client) => (
                      <TableRow key={client.id}>
                        <TableCell>
                          <div>
                            <p className="font-manrope font-medium">{client.name}</p>
                            <p className="text-sm text-muted-foreground font-manrope">{client.tax_id}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-manrope text-sm">{client.email}</p>
                            <p className="text-sm text-muted-foreground font-manrope">{client.phone}</p>
                          </div>
                        </TableCell>
                        <TableCell className="font-geist">{formatCurrency(client.credit_limit, "VES")}</TableCell>
                        <TableCell className="font-geist">{formatCurrency(client.current_debt, "VES")}</TableCell>
                        <TableCell className="font-geist">
                          {formatCurrency(client.credit_limit - client.current_debt, "VES")}
                        </TableCell>
                        <TableCell className="font-geist">{client.credit_terms} días</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              client.status === "active"
                                ? "default"
                                : client.status === "suspended"
                                  ? "destructive"
                                  : "secondary"
                            }
                            className="font-manrope"
                          >
                            {client.status === "active" && "Activo"}
                            {client.status === "suspended" && "Suspendido"}
                            {client.status === "inactive" && "Inactivo"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payments Tab */}
        <TabsContent value="payments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-geist">Historial de Pagos</CardTitle>
              <CardDescription className="font-manrope">Registro completo de todos los pagos recibidos</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-manrope">Fecha</TableHead>
                      <TableHead className="font-manrope">Factura</TableHead>
                      <TableHead className="font-manrope">Cliente</TableHead>
                      <TableHead className="font-manrope">Monto</TableHead>
                      <TableHead className="font-manrope">Método</TableHead>
                      <TableHead className="font-manrope">Referencia</TableHead>
                      <TableHead className="font-manrope">Usuario</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payments.map((payment) => (
                      <TableRow key={payment.id}>
                        <TableCell className="font-geist">{payment.payment_date}</TableCell>
                        <TableCell className="font-geist font-mono">{payment.invoice_number}</TableCell>
                        <TableCell className="font-manrope">{payment.client_name}</TableCell>
                        <TableCell className="font-geist">{formatCurrency(payment.amount, payment.currency)}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="font-manrope">
                            {payment.payment_method === "cash" && "Efectivo"}
                            {payment.payment_method === "transfer" && "Transferencia"}
                            {payment.payment_method === "check" && "Cheque"}
                            {payment.payment_method === "card" && "Tarjeta"}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-geist font-mono">{payment.reference}</TableCell>
                        <TableCell className="font-manrope">{payment.user_name}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-geist">Reporte de Antigüedad de Saldos</CardTitle>
              <CardDescription className="font-manrope">Análisis de cuentas por cobrar por antigüedad</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-sm font-manrope text-muted-foreground">Al día</p>
                      <p className="text-xl font-geist font-bold text-chart-1">
                        {formatCurrency(agingReport.current, "VES")}
                      </p>
                      <p className="text-xs text-muted-foreground font-manrope">
                        {((agingReport.current / totalReceivables) * 100).toFixed(1)}%
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-sm font-manrope text-muted-foreground">1-30 días</p>
                      <p className="text-xl font-geist font-bold text-chart-2">
                        {formatCurrency(agingReport["1-30"], "VES")}
                      </p>
                      <p className="text-xs text-muted-foreground font-manrope">
                        {((agingReport["1-30"] / totalReceivables) * 100).toFixed(1)}%
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-sm font-manrope text-muted-foreground">31-60 días</p>
                      <p className="text-xl font-geist font-bold text-chart-3">
                        {formatCurrency(agingReport["31-60"], "VES")}
                      </p>
                      <p className="text-xs text-muted-foreground font-manrope">
                        {((agingReport["31-60"] / totalReceivables) * 100).toFixed(1)}%
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-sm font-manrope text-muted-foreground">61-90 días</p>
                      <p className="text-xl font-geist font-bold text-chart-4">
                        {formatCurrency(agingReport["61-90"], "VES")}
                      </p>
                      <p className="text-xs text-muted-foreground font-manrope">
                        {((agingReport["61-90"] / totalReceivables) * 100).toFixed(1)}%
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-sm font-manrope text-muted-foreground">+90 días</p>
                      <p className="text-xl font-geist font-bold text-destructive">
                        {formatCurrency(agingReport["90+"], "VES")}
                      </p>
                      <p className="text-xs text-muted-foreground font-manrope">
                        {((agingReport["90+"] / totalReceivables) * 100).toFixed(1)}%
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Payment Dialog */}
      <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-geist">Registrar Pago</DialogTitle>
            <DialogDescription className="font-manrope">
              Registra un pago para la factura {selectedReceivable?.invoice_number}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="payment_amount" className="font-manrope">
                  Monto del Pago *
                </Label>
                <Input
                  id="payment_amount"
                  type="number"
                  value={newPayment.amount || ""}
                  onChange={(e) => setNewPayment({ ...newPayment, amount: Number.parseFloat(e.target.value) || 0 })}
                  placeholder="0.00"
                  max={selectedReceivable?.amount_owed}
                />
                <p className="text-xs text-muted-foreground font-manrope">
                  Saldo pendiente:{" "}
                  {selectedReceivable && formatCurrency(selectedReceivable.amount_owed, selectedReceivable.currency)}
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="payment_method" className="font-manrope">
                  Método de Pago
                </Label>
                <Select
                  value={newPayment.payment_method || "transfer"}
                  onValueChange={(value) => setNewPayment({ ...newPayment, payment_method: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Efectivo</SelectItem>
                    <SelectItem value="transfer">Transferencia</SelectItem>
                    <SelectItem value="check">Cheque</SelectItem>
                    <SelectItem value="card">Tarjeta</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="payment_reference" className="font-manrope">
                Referencia
              </Label>
              <Input
                id="payment_reference"
                value={newPayment.reference || ""}
                onChange={(e) => setNewPayment({ ...newPayment, reference: e.target.value })}
                placeholder="Número de referencia, cheque, etc."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="payment_notes" className="font-manrope">
                Notas
              </Label>
              <Textarea
                id="payment_notes"
                value={newPayment.notes || ""}
                onChange={(e) => setNewPayment({ ...newPayment, notes: e.target.value })}
                placeholder="Notas adicionales sobre el pago"
                rows={2}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsPaymentDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={processPayment} disabled={!newPayment.amount || newPayment.amount <= 0}>
              Registrar Pago
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

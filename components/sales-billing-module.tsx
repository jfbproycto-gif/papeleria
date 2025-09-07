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
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ShoppingCart,
  Plus,
  Search,
  Edit,
  Trash2,
  Download,
  Printer,
  CreditCard,
  Banknote,
  FileText,
  Calendar,
  User,
} from "lucide-react"

interface Product {
  id: string
  nombre_producto: string
  marca: string
  categoria: string
  sku: string
  precio_venta: number
  stock_actual: number
}

interface SaleItem {
  product_id: string
  product_name: string
  sku: string
  quantity: number
  unit_price: number
  total: number
}

interface Sale {
  id: string
  invoice_number: string
  client_name: string
  client_id?: string
  client_email?: string
  client_phone?: string
  date: string
  items: SaleItem[]
  subtotal: number
  tax: number
  total: number
  payment_type: "cash" | "credit"
  payment_status: "paid" | "pending" | "overdue"
  currency: "VES" | "USD" | "EUR"
  exchange_rate: number
  user_id: string
  user_name: string
  notes?: string
}

interface Client {
  id: string
  name: string
  email: string
  phone: string
  credit_limit: number
  credit_terms: number // days
  current_debt: number
}

const mockProducts: Product[] = [
  {
    id: "1",
    nombre_producto: "Papel Bond A4",
    marca: "Xerox",
    categoria: "Papel",
    sku: "PAP-BON-A4-001",
    precio_venta: 12000,
    stock_actual: 15,
  },
  {
    id: "2",
    nombre_producto: "Bolígrafos Azules",
    marca: "BIC",
    categoria: "Escritura",
    sku: "ESC-BOL-AZU-001",
    precio_venta: 1200,
    stock_actual: 45,
  },
  {
    id: "3",
    nombre_producto: "Carpetas Manila",
    marca: "Norma",
    categoria: "Archivo",
    sku: "ARC-CAR-MAN-001",
    precio_venta: 650,
    stock_actual: 8,
  },
  {
    id: "4",
    nombre_producto: "Cuadernos 100 Hojas",
    marca: "Norma",
    categoria: "Escolar",
    sku: "ESC-CUA-100-001",
    precio_venta: 2500,
    stock_actual: 25,
  },
  {
    id: "5",
    nombre_producto: "Marcadores Permanentes",
    marca: "Sharpie",
    categoria: "Escritura",
    sku: "ESC-MAR-PER-001",
    precio_venta: 3200,
    stock_actual: 12,
  },
]

const mockClients: Client[] = [
  {
    id: "1",
    name: "Empresa ABC",
    email: "contacto@empresaabc.com",
    phone: "+58 412-1234567",
    credit_limit: 500000,
    credit_terms: 30,
    current_debt: 125000,
  },
  {
    id: "2",
    name: "Colegio XYZ",
    email: "admin@colegioxyz.edu",
    phone: "+58 414-7654321",
    credit_limit: 300000,
    credit_terms: 45,
    current_debt: 89500,
  },
  {
    id: "3",
    name: "Oficina 123",
    email: "compras@oficina123.com",
    phone: "+58 416-9876543",
    credit_limit: 200000,
    credit_terms: 30,
    current_debt: 0,
  },
]

const mockSales: Sale[] = [
  {
    id: "1",
    invoice_number: "F-001234",
    client_name: "Empresa ABC",
    client_id: "1",
    date: "2024-01-15",
    items: [
      {
        product_id: "1",
        product_name: "Papel Bond A4",
        sku: "PAP-BON-A4-001",
        quantity: 10,
        unit_price: 12000,
        total: 120000,
      },
      {
        product_id: "2",
        product_name: "Bolígrafos Azules",
        sku: "ESC-BOL-AZU-001",
        quantity: 25,
        unit_price: 1200,
        total: 30000,
      },
    ],
    subtotal: 150000,
    tax: 24000,
    total: 174000,
    payment_type: "credit",
    payment_status: "pending",
    currency: "VES",
    exchange_rate: 36.5,
    user_id: "admin",
    user_name: "Administrador",
  },
  {
    id: "2",
    invoice_number: "F-001235",
    client_name: "Cliente Contado",
    date: "2024-01-15",
    items: [
      {
        product_id: "3",
        product_name: "Carpetas Manila",
        sku: "ARC-CAR-MAN-001",
        quantity: 20,
        unit_price: 650,
        total: 13000,
      },
    ],
    subtotal: 13000,
    tax: 2080,
    total: 15080,
    payment_type: "cash",
    payment_status: "paid",
    currency: "VES",
    exchange_rate: 36.5,
    user_id: "admin",
    user_name: "Administrador",
  },
]

export default function SalesBillingModule() {
  const [activeTab, setActiveTab] = useState("new-sale")
  const [products] = useState<Product[]>(mockProducts)
  const [clients] = useState<Client[]>(mockClients)
  const [sales, setSales] = useState<Sale[]>(mockSales)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedProducts, setSelectedProducts] = useState<SaleItem[]>([])
  const [currentSale, setCurrentSale] = useState<Partial<Sale>>({
    client_name: "",
    payment_type: "cash",
    currency: "VES",
    exchange_rate: 36.5,
    user_name: "Administrador",
    notes: "",
  })
  const [isClientDialogOpen, setIsClientDialogOpen] = useState(false)
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)

  const currentRate = 36.5 // This would come from the exchange rate module

  const filteredProducts = products.filter(
    (product) =>
      product.nombre_producto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const addProductToSale = (product: Product) => {
    const existingItem = selectedProducts.find((item) => item.product_id === product.id)

    if (existingItem) {
      if (existingItem.quantity < product.stock_actual) {
        setSelectedProducts(
          selectedProducts.map((item) =>
            item.product_id === product.id
              ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.unit_price }
              : item,
          ),
        )
      }
    } else {
      const newItem: SaleItem = {
        product_id: product.id,
        product_name: product.nombre_producto,
        sku: product.sku,
        quantity: 1,
        unit_price: product.precio_venta,
        total: product.precio_venta,
      }
      setSelectedProducts([...selectedProducts, newItem])
    }
  }

  const updateItemQuantity = (productId: string, quantity: number) => {
    const product = products.find((p) => p.id === productId)
    if (!product) return

    if (quantity <= 0) {
      setSelectedProducts(selectedProducts.filter((item) => item.product_id !== productId))
    } else if (quantity <= product.stock_actual) {
      setSelectedProducts(
        selectedProducts.map((item) =>
          item.product_id === productId ? { ...item, quantity, total: quantity * item.unit_price } : item,
        ),
      )
    }
  }

  const removeItemFromSale = (productId: string) => {
    setSelectedProducts(selectedProducts.filter((item) => item.product_id !== productId))
  }

  const calculateTotals = () => {
    const subtotal = selectedProducts.reduce((sum, item) => sum + item.total, 0)
    const tax = subtotal * 0.16 // 16% IVA
    const total = subtotal + tax
    return { subtotal, tax, total }
  }

  const selectClient = (client: Client) => {
    setSelectedClient(client)
    setCurrentSale({
      ...currentSale,
      client_name: client.name,
      client_id: client.id,
      client_email: client.email,
      client_phone: client.phone,
    })
    setIsClientDialogOpen(false)
  }

  const processSale = () => {
    if (selectedProducts.length === 0 || !currentSale.client_name) return

    const { subtotal, tax, total } = calculateTotals()
    const invoiceNumber = `F-${String(sales.length + 1).padStart(6, "0")}`

    const newSale: Sale = {
      id: Date.now().toString(),
      invoice_number: invoiceNumber,
      client_name: currentSale.client_name || "",
      client_id: currentSale.client_id,
      client_email: currentSale.client_email,
      client_phone: currentSale.client_phone,
      date: new Date().toISOString().split("T")[0],
      items: selectedProducts,
      subtotal,
      tax,
      total,
      payment_type: currentSale.payment_type || "cash",
      payment_status: currentSale.payment_type === "cash" ? "paid" : "pending",
      currency: currentSale.currency || "VES",
      exchange_rate: currentSale.exchange_rate || currentRate,
      user_id: "admin",
      user_name: currentSale.user_name || "Administrador",
      notes: currentSale.notes,
    }

    setSales([newSale, ...sales])

    // Reset form
    setSelectedProducts([])
    setCurrentSale({
      client_name: "",
      payment_type: "cash",
      currency: "VES",
      exchange_rate: currentRate,
      user_name: "Administrador",
      notes: "",
    })
    setSelectedClient(null)

    // Switch to sales history tab
    setActiveTab("sales-history")
  }

  const convertCurrency = (amount: number, fromCurrency: string, toCurrency: string) => {
    if (fromCurrency === toCurrency) return amount
    if (fromCurrency === "VES" && toCurrency === "USD") return amount / currentRate
    if (fromCurrency === "USD" && toCurrency === "VES") return amount * currentRate
    return amount
  }

  const formatCurrency = (amount: number, currency: string) => {
    const symbols = { VES: "Bs.", USD: "$", EUR: "€" }
    return `${symbols[currency as keyof typeof symbols]} ${amount.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  const { subtotal, tax, total } = calculateTotals()

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="new-sale" className="font-manrope">
            Nueva Venta
          </TabsTrigger>
          <TabsTrigger value="sales-history" className="font-manrope">
            Historial de Ventas
          </TabsTrigger>
          <TabsTrigger value="invoices" className="font-manrope">
            Facturas
          </TabsTrigger>
          <TabsTrigger value="reports" className="font-manrope">
            Reportes
          </TabsTrigger>
        </TabsList>

        {/* New Sale Tab */}
        <TabsContent value="new-sale" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Product Selection */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="font-geist">Seleccionar Productos</CardTitle>
                  <CardDescription className="font-manrope">Busca y agrega productos a la venta</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Buscar productos por nombre o SKU..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                      {filteredProducts.map((product) => (
                        <Card key={product.id} className="cursor-pointer hover:bg-muted/50 transition-colors">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-2">
                              <div className="flex-1">
                                <h4 className="font-manrope font-medium text-sm">{product.nombre_producto}</h4>
                                <p className="text-xs text-muted-foreground font-manrope">{product.marca}</p>
                                <p className="text-xs text-muted-foreground font-geist font-mono">{product.sku}</p>
                              </div>
                              <Button
                                size="sm"
                                onClick={() => addProductToSale(product)}
                                disabled={product.stock_actual === 0}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="font-geist font-semibold text-sm">
                                {formatCurrency(product.precio_venta, "VES")}
                              </span>
                              <Badge
                                variant={product.stock_actual > 10 ? "default" : "destructive"}
                                className="text-xs"
                              >
                                Stock: {product.stock_actual}
                              </Badge>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sale Summary */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="font-geist">Resumen de Venta</CardTitle>
                  <CardDescription className="font-manrope">Productos seleccionados y totales</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Client Selection */}
                  <div className="space-y-2">
                    <Label className="font-manrope">Cliente</Label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Nombre del cliente"
                        value={currentSale.client_name || ""}
                        onChange={(e) => setCurrentSale({ ...currentSale, client_name: e.target.value })}
                        className="flex-1"
                      />
                      <Dialog open={isClientDialogOpen} onOpenChange={setIsClientDialogOpen}>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <User className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle className="font-geist">Seleccionar Cliente</DialogTitle>
                            <DialogDescription className="font-manrope">
                              Elige un cliente registrado para ventas a crédito
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-2 max-h-64 overflow-y-auto">
                            {clients.map((client) => (
                              <Card
                                key={client.id}
                                className="cursor-pointer hover:bg-muted/50"
                                onClick={() => selectClient(client)}
                              >
                                <CardContent className="p-3">
                                  <div className="flex justify-between items-start">
                                    <div>
                                      <p className="font-manrope font-medium">{client.name}</p>
                                      <p className="text-sm text-muted-foreground font-manrope">{client.email}</p>
                                    </div>
                                    <div className="text-right">
                                      <p className="text-sm font-geist">
                                        Límite: {formatCurrency(client.credit_limit, "VES")}
                                      </p>
                                      <p className="text-xs text-muted-foreground font-geist">
                                        Deuda: {formatCurrency(client.current_debt, "VES")}
                                      </p>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>

                  {/* Payment Type */}
                  <div className="space-y-2">
                    <Label className="font-manrope">Tipo de Pago</Label>
                    <Select
                      value={currentSale.payment_type || "cash"}
                      onValueChange={(value) =>
                        setCurrentSale({ ...currentSale, payment_type: value as "cash" | "credit" })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">Contado</SelectItem>
                        <SelectItem value="credit">Crédito</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Currency */}
                  <div className="space-y-2">
                    <Label className="font-manrope">Moneda</Label>
                    <Select
                      value={currentSale.currency || "VES"}
                      onValueChange={(value) =>
                        setCurrentSale({ ...currentSale, currency: value as "VES" | "USD" | "EUR" })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="VES">Bolívares (VES)</SelectItem>
                        <SelectItem value="USD">Dólares (USD)</SelectItem>
                        <SelectItem value="EUR">Euros (EUR)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Selected Products */}
                  <div className="space-y-2">
                    <Label className="font-manrope">Productos ({selectedProducts.length})</Label>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {selectedProducts.map((item) => (
                        <div key={item.product_id} className="flex items-center justify-between p-2 bg-muted rounded">
                          <div className="flex-1">
                            <p className="font-manrope text-sm font-medium">{item.product_name}</p>
                            <p className="text-xs text-muted-foreground font-geist">{item.sku}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Input
                              type="number"
                              value={item.quantity}
                              onChange={(e) =>
                                updateItemQuantity(item.product_id, Number.parseInt(e.target.value) || 0)
                              }
                              className="w-16 h-8 text-center"
                              min="0"
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeItemFromSale(item.product_id)}
                              className="h-8 w-8 p-0"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Totals */}
                  <div className="space-y-2 pt-4 border-t">
                    <div className="flex justify-between">
                      <span className="font-manrope text-sm">Subtotal:</span>
                      <span className="font-geist">{formatCurrency(subtotal, currentSale.currency || "VES")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-manrope text-sm">IVA (16%):</span>
                      <span className="font-geist">{formatCurrency(tax, currentSale.currency || "VES")}</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span className="font-manrope">Total:</span>
                      <span className="font-geist">{formatCurrency(total, currentSale.currency || "VES")}</span>
                    </div>
                    {currentSale.currency === "VES" && (
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span className="font-manrope">USD:</span>
                        <span className="font-geist">
                          {formatCurrency(convertCurrency(total, "VES", "USD"), "USD")}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Notes */}
                  <div className="space-y-2">
                    <Label className="font-manrope">Notas</Label>
                    <Textarea
                      placeholder="Notas adicionales..."
                      value={currentSale.notes || ""}
                      onChange={(e) => setCurrentSale({ ...currentSale, notes: e.target.value })}
                      rows={2}
                    />
                  </div>

                  {/* Process Sale Button */}
                  <Button
                    onClick={processSale}
                    disabled={selectedProducts.length === 0 || !currentSale.client_name}
                    className="w-full"
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Procesar Venta
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Sales History Tab */}
        <TabsContent value="sales-history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-geist">Historial de Ventas</CardTitle>
              <CardDescription className="font-manrope">Registro completo de todas las transacciones</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-manrope">Factura</TableHead>
                      <TableHead className="font-manrope">Cliente</TableHead>
                      <TableHead className="font-manrope">Fecha</TableHead>
                      <TableHead className="font-manrope">Total</TableHead>
                      <TableHead className="font-manrope">Tipo Pago</TableHead>
                      <TableHead className="font-manrope">Estado</TableHead>
                      <TableHead className="font-manrope">Vendedor</TableHead>
                      <TableHead className="font-manrope">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sales.map((sale) => (
                      <TableRow key={sale.id}>
                        <TableCell className="font-geist font-mono">{sale.invoice_number}</TableCell>
                        <TableCell className="font-manrope">{sale.client_name}</TableCell>
                        <TableCell className="font-geist">{sale.date}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-geist font-semibold">{formatCurrency(sale.total, sale.currency)}</p>
                            {sale.currency === "VES" && (
                              <p className="text-sm text-muted-foreground font-geist">
                                {formatCurrency(convertCurrency(sale.total, "VES", "USD"), "USD")}
                              </p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={sale.payment_type === "cash" ? "default" : "secondary"}
                            className="font-manrope"
                          >
                            {sale.payment_type === "cash" ? "Contado" : "Crédito"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              sale.payment_status === "paid"
                                ? "default"
                                : sale.payment_status === "pending"
                                  ? "secondary"
                                  : "destructive"
                            }
                            className="font-manrope"
                          >
                            {sale.payment_status === "paid" && "Pagada"}
                            {sale.payment_status === "pending" && "Pendiente"}
                            {sale.payment_status === "overdue" && "Vencida"}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-manrope">{sale.user_name}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Printer className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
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

        {/* Invoices Tab */}
        <TabsContent value="invoices" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-geist">Gestión de Facturas</CardTitle>
              <CardDescription className="font-manrope">Administra y genera documentos de facturación</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground font-manrope">Funcionalidad de facturas en desarrollo</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-manrope text-muted-foreground">Ventas Hoy</p>
                    <p className="text-2xl font-geist font-bold">
                      {formatCurrency(
                        sales
                          .filter((s) => s.date === new Date().toISOString().split("T")[0])
                          .reduce((sum, s) => sum + s.total, 0),
                        "VES",
                      )}
                    </p>
                  </div>
                  <ShoppingCart className="h-8 w-8 text-chart-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-manrope text-muted-foreground">Facturas Pendientes</p>
                    <p className="text-2xl font-geist font-bold">
                      {sales.filter((s) => s.payment_status === "pending").length}
                    </p>
                  </div>
                  <CreditCard className="h-8 w-8 text-chart-3" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-manrope text-muted-foreground">Ventas a Crédito</p>
                    <p className="text-2xl font-geist font-bold">
                      {formatCurrency(
                        sales.filter((s) => s.payment_type === "credit").reduce((sum, s) => sum + s.total, 0),
                        "VES",
                      )}
                    </p>
                  </div>
                  <Calendar className="h-8 w-8 text-chart-4" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-manrope text-muted-foreground">Ventas al Contado</p>
                    <p className="text-2xl font-geist font-bold">
                      {formatCurrency(
                        sales.filter((s) => s.payment_type === "cash").reduce((sum, s) => sum + s.total, 0),
                        "VES",
                      )}
                    </p>
                  </div>
                  <Banknote className="h-8 w-8 text-chart-1" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

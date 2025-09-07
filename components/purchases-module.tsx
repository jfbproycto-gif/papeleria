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
import { Truck, Plus, Search, Edit, Trash2, Download, Building2, Package, Calendar } from "lucide-react"

interface Supplier {
  id: string
  name: string
  contact_person: string
  email: string
  phone: string
  address: string
  tax_id: string
  payment_terms: number // days
  notes?: string
}

interface Product {
  id: string
  nombre_producto: string
  marca: string
  categoria: string
  sku: string
  precio_compra: number
  precio_venta: number
  stock_actual: number
}

interface PurchaseItem {
  product_id: string
  product_name: string
  sku: string
  quantity: number
  unit_cost: number
  total: number
}

interface Purchase {
  id: string
  purchase_number: string
  supplier_id: string
  supplier_name: string
  date: string
  items: PurchaseItem[]
  subtotal: number
  tax: number
  total: number
  currency: "VES" | "USD" | "EUR"
  exchange_rate: number
  status: "pending" | "received" | "partial" | "cancelled"
  user_id: string
  user_name: string
  notes?: string
  expected_date?: string
}

const mockSuppliers: Supplier[] = [
  {
    id: "1",
    name: "Distribuidora Xerox",
    contact_person: "María González",
    email: "ventas@xeroxdist.com",
    phone: "+58 212-1234567",
    address: "Av. Principal, Caracas",
    tax_id: "J-12345678-9",
    payment_terms: 30,
    notes: "Proveedor principal de papel y productos Xerox",
  },
  {
    id: "2",
    name: "Papelería Central",
    contact_person: "Carlos Rodríguez",
    email: "compras@papeleriacentral.com",
    phone: "+58 212-7654321",
    address: "Centro Comercial Los Leones",
    tax_id: "J-87654321-0",
    payment_terms: 15,
    notes: "Variedad de productos escolares y de oficina",
  },
  {
    id: "3",
    name: "Suministros BIC",
    contact_person: "Ana Martínez",
    email: "pedidos@bicsuministros.com",
    phone: "+58 414-9876543",
    address: "Zona Industrial La Urbina",
    tax_id: "J-11223344-5",
    payment_terms: 45,
    notes: "Especialista en productos de escritura",
  },
]

const mockProducts: Product[] = [
  {
    id: "1",
    nombre_producto: "Papel Bond A4",
    marca: "Xerox",
    categoria: "Papel",
    sku: "PAP-BON-A4-001",
    precio_compra: 8500,
    precio_venta: 12000,
    stock_actual: 15,
  },
  {
    id: "2",
    nombre_producto: "Bolígrafos Azules",
    marca: "BIC",
    categoria: "Escritura",
    sku: "ESC-BOL-AZU-001",
    precio_compra: 850,
    precio_venta: 1200,
    stock_actual: 45,
  },
  {
    id: "3",
    nombre_producto: "Carpetas Manila",
    marca: "Norma",
    categoria: "Archivo",
    sku: "ARC-CAR-MAN-001",
    precio_compra: 450,
    precio_venta: 650,
    stock_actual: 8,
  },
]

const mockPurchases: Purchase[] = [
  {
    id: "1",
    purchase_number: "PO-001234",
    supplier_id: "1",
    supplier_name: "Distribuidora Xerox",
    date: "2024-01-15",
    items: [
      {
        product_id: "1",
        product_name: "Papel Bond A4",
        sku: "PAP-BON-A4-001",
        quantity: 100,
        unit_cost: 8500,
        total: 850000,
      },
    ],
    subtotal: 850000,
    tax: 136000,
    total: 986000,
    currency: "VES",
    exchange_rate: 36.5,
    status: "received",
    user_id: "admin",
    user_name: "Administrador",
    expected_date: "2024-01-20",
  },
  {
    id: "2",
    purchase_number: "PO-001235",
    supplier_id: "3",
    supplier_name: "Suministros BIC",
    date: "2024-01-14",
    items: [
      {
        product_id: "2",
        product_name: "Bolígrafos Azules",
        sku: "ESC-BOL-AZU-001",
        quantity: 200,
        unit_cost: 850,
        total: 170000,
      },
    ],
    subtotal: 170000,
    tax: 27200,
    total: 197200,
    currency: "VES",
    exchange_rate: 36.5,
    status: "pending",
    user_id: "admin",
    user_name: "Administrador",
    expected_date: "2024-01-25",
  },
]

export default function PurchasesModule() {
  const [activeTab, setActiveTab] = useState("new-purchase")
  const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers)
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [purchases, setPurchases] = useState<Purchase[]>(mockPurchases)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedProducts, setSelectedProducts] = useState<PurchaseItem[]>([])
  const [currentPurchase, setCurrentPurchase] = useState<Partial<Purchase>>({
    supplier_id: "",
    currency: "VES",
    exchange_rate: 36.5,
    user_name: "Administrador",
    status: "pending",
    notes: "",
  })
  const [isSupplierDialogOpen, setIsSupplierDialogOpen] = useState(false)
  const [isNewSupplierDialogOpen, setIsNewSupplierDialogOpen] = useState(false)
  const [newSupplier, setNewSupplier] = useState<Partial<Supplier>>({
    payment_terms: 30,
  })

  const currentRate = 36.5

  const filteredProducts = products.filter(
    (product) =>
      product.nombre_producto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const addProductToPurchase = (product: Product) => {
    const existingItem = selectedProducts.find((item) => item.product_id === product.id)

    if (existingItem) {
      setSelectedProducts(
        selectedProducts.map((item) =>
          item.product_id === product.id
            ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.unit_cost }
            : item,
        ),
      )
    } else {
      const newItem: PurchaseItem = {
        product_id: product.id,
        product_name: product.nombre_producto,
        sku: product.sku,
        quantity: 1,
        unit_cost: product.precio_compra,
        total: product.precio_compra,
      }
      setSelectedProducts([...selectedProducts, newItem])
    }
  }

  const updateItemQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setSelectedProducts(selectedProducts.filter((item) => item.product_id !== productId))
    } else {
      setSelectedProducts(
        selectedProducts.map((item) =>
          item.product_id === productId ? { ...item, quantity, total: quantity * item.unit_cost } : item,
        ),
      )
    }
  }

  const updateItemCost = (productId: string, cost: number) => {
    setSelectedProducts(
      selectedProducts.map((item) =>
        item.product_id === productId ? { ...item, unit_cost: cost, total: item.quantity * cost } : item,
      ),
    )
  }

  const removeItemFromPurchase = (productId: string) => {
    setSelectedProducts(selectedProducts.filter((item) => item.product_id !== productId))
  }

  const calculateTotals = () => {
    const subtotal = selectedProducts.reduce((sum, item) => sum + item.total, 0)
    const tax = subtotal * 0.16 // 16% IVA
    const total = subtotal + tax
    return { subtotal, tax, total }
  }

  const selectSupplier = (supplier: Supplier) => {
    setCurrentPurchase({
      ...currentPurchase,
      supplier_id: supplier.id,
      supplier_name: supplier.name,
    })
    setIsSupplierDialogOpen(false)
  }

  const processPurchase = () => {
    if (selectedProducts.length === 0 || !currentPurchase.supplier_id) return

    const { subtotal, tax, total } = calculateTotals()
    const purchaseNumber = `PO-${String(purchases.length + 1).padStart(6, "0")}`

    const newPurchase: Purchase = {
      id: Date.now().toString(),
      purchase_number: purchaseNumber,
      supplier_id: currentPurchase.supplier_id || "",
      supplier_name: currentPurchase.supplier_name || "",
      date: new Date().toISOString().split("T")[0],
      items: selectedProducts,
      subtotal,
      tax,
      total,
      currency: currentPurchase.currency || "VES",
      exchange_rate: currentPurchase.exchange_rate || currentRate,
      status: currentPurchase.status || "pending",
      user_id: "admin",
      user_name: currentPurchase.user_name || "Administrador",
      notes: currentPurchase.notes,
      expected_date: currentPurchase.expected_date,
    }

    setPurchases([newPurchase, ...purchases])

    // Update inventory if purchase is marked as received
    if (newPurchase.status === "received") {
      const updatedProducts = products.map((product) => {
        const purchaseItem = selectedProducts.find((item) => item.product_id === product.id)
        if (purchaseItem) {
          return {
            ...product,
            stock_actual: product.stock_actual + purchaseItem.quantity,
            precio_compra: purchaseItem.unit_cost, // Update purchase price
          }
        }
        return product
      })
      setProducts(updatedProducts)
    }

    // Reset form
    setSelectedProducts([])
    setCurrentPurchase({
      supplier_id: "",
      currency: "VES",
      exchange_rate: currentRate,
      user_name: "Administrador",
      status: "pending",
      notes: "",
    })

    // Switch to purchases history tab
    setActiveTab("purchases-history")
  }

  const addSupplier = () => {
    if (newSupplier.name && newSupplier.email) {
      const supplier: Supplier = {
        id: Date.now().toString(),
        name: newSupplier.name || "",
        contact_person: newSupplier.contact_person || "",
        email: newSupplier.email || "",
        phone: newSupplier.phone || "",
        address: newSupplier.address || "",
        tax_id: newSupplier.tax_id || "",
        payment_terms: newSupplier.payment_terms || 30,
        notes: newSupplier.notes,
      }
      setSuppliers([...suppliers, supplier])
      setNewSupplier({ payment_terms: 30 })
      setIsNewSupplierDialogOpen(false)
    }
  }

  const markPurchaseAsReceived = (purchaseId: string) => {
    const purchase = purchases.find((p) => p.id === purchaseId)
    if (!purchase) return

    // Update purchase status
    const updatedPurchases = purchases.map((p) => (p.id === purchaseId ? { ...p, status: "received" as const } : p))
    setPurchases(updatedPurchases)

    // Update inventory
    const updatedProducts = products.map((product) => {
      const purchaseItem = purchase.items.find((item) => item.product_id === product.id)
      if (purchaseItem) {
        return {
          ...product,
          stock_actual: product.stock_actual + purchaseItem.quantity,
          precio_compra: purchaseItem.unit_cost,
        }
      }
      return product
    })
    setProducts(updatedProducts)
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
          <TabsTrigger value="new-purchase" className="font-manrope">
            Nueva Compra
          </TabsTrigger>
          <TabsTrigger value="purchases-history" className="font-manrope">
            Historial de Compras
          </TabsTrigger>
          <TabsTrigger value="suppliers" className="font-manrope">
            Proveedores
          </TabsTrigger>
          <TabsTrigger value="reports" className="font-manrope">
            Reportes
          </TabsTrigger>
        </TabsList>

        {/* New Purchase Tab */}
        <TabsContent value="new-purchase" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Product Selection */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="font-geist">Seleccionar Productos</CardTitle>
                  <CardDescription className="font-manrope">
                    Busca y agrega productos a la orden de compra
                  </CardDescription>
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
                              <Button size="sm" onClick={() => addProductToPurchase(product)}>
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="font-geist font-semibold text-sm">
                                {formatCurrency(product.precio_compra, "VES")}
                              </span>
                              <Badge variant="outline" className="text-xs">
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

            {/* Purchase Summary */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="font-geist">Orden de Compra</CardTitle>
                  <CardDescription className="font-manrope">Productos seleccionados y detalles</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Supplier Selection */}
                  <div className="space-y-2">
                    <Label className="font-manrope">Proveedor</Label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Seleccionar proveedor"
                        value={currentPurchase.supplier_name || ""}
                        readOnly
                        className="flex-1"
                      />
                      <Dialog open={isSupplierDialogOpen} onOpenChange={setIsSupplierDialogOpen}>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Building2 className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle className="font-geist">Seleccionar Proveedor</DialogTitle>
                            <DialogDescription className="font-manrope">
                              Elige un proveedor registrado
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-2 max-h-64 overflow-y-auto">
                            {suppliers.map((supplier) => (
                              <Card
                                key={supplier.id}
                                className="cursor-pointer hover:bg-muted/50"
                                onClick={() => selectSupplier(supplier)}
                              >
                                <CardContent className="p-3">
                                  <div className="flex justify-between items-start">
                                    <div>
                                      <p className="font-manrope font-medium">{supplier.name}</p>
                                      <p className="text-sm text-muted-foreground font-manrope">
                                        {supplier.contact_person}
                                      </p>
                                      <p className="text-xs text-muted-foreground font-manrope">{supplier.email}</p>
                                    </div>
                                    <div className="text-right">
                                      <p className="text-sm font-geist">Términos: {supplier.payment_terms} días</p>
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

                  {/* Purchase Status */}
                  <div className="space-y-2">
                    <Label className="font-manrope">Estado</Label>
                    <Select
                      value={currentPurchase.status || "pending"}
                      onValueChange={(value) =>
                        setCurrentPurchase({
                          ...currentPurchase,
                          status: value as "pending" | "received" | "partial" | "cancelled",
                        })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pendiente</SelectItem>
                        <SelectItem value="received">Recibida</SelectItem>
                        <SelectItem value="partial">Parcial</SelectItem>
                        <SelectItem value="cancelled">Cancelada</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Expected Date */}
                  <div className="space-y-2">
                    <Label className="font-manrope">Fecha Esperada</Label>
                    <Input
                      type="date"
                      value={currentPurchase.expected_date || ""}
                      onChange={(e) => setCurrentPurchase({ ...currentPurchase, expected_date: e.target.value })}
                    />
                  </div>

                  {/* Currency */}
                  <div className="space-y-2">
                    <Label className="font-manrope">Moneda</Label>
                    <Select
                      value={currentPurchase.currency || "VES"}
                      onValueChange={(value) =>
                        setCurrentPurchase({ ...currentPurchase, currency: value as "VES" | "USD" | "EUR" })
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
                        <div key={item.product_id} className="p-2 bg-muted rounded space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <p className="font-manrope text-sm font-medium">{item.product_name}</p>
                              <p className="text-xs text-muted-foreground font-geist">{item.sku}</p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeItemFromPurchase(item.product_id)}
                              className="h-8 w-8 p-0"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <Label className="text-xs font-manrope">Cantidad</Label>
                              <Input
                                type="number"
                                value={item.quantity}
                                onChange={(e) =>
                                  updateItemQuantity(item.product_id, Number.parseInt(e.target.value) || 0)
                                }
                                className="h-8 text-center"
                                min="0"
                              />
                            </div>
                            <div>
                              <Label className="text-xs font-manrope">Costo Unit.</Label>
                              <Input
                                type="number"
                                value={item.unit_cost}
                                onChange={(e) =>
                                  updateItemCost(item.product_id, Number.parseFloat(e.target.value) || 0)
                                }
                                className="h-8"
                                min="0"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Totals */}
                  <div className="space-y-2 pt-4 border-t">
                    <div className="flex justify-between">
                      <span className="font-manrope text-sm">Subtotal:</span>
                      <span className="font-geist">{formatCurrency(subtotal, currentPurchase.currency || "VES")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-manrope text-sm">IVA (16%):</span>
                      <span className="font-geist">{formatCurrency(tax, currentPurchase.currency || "VES")}</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span className="font-manrope">Total:</span>
                      <span className="font-geist">{formatCurrency(total, currentPurchase.currency || "VES")}</span>
                    </div>
                    {currentPurchase.currency === "VES" && (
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
                      value={currentPurchase.notes || ""}
                      onChange={(e) => setCurrentPurchase({ ...currentPurchase, notes: e.target.value })}
                      rows={2}
                    />
                  </div>

                  {/* Process Purchase Button */}
                  <Button
                    onClick={processPurchase}
                    disabled={selectedProducts.length === 0 || !currentPurchase.supplier_id}
                    className="w-full"
                  >
                    <Truck className="h-4 w-4 mr-2" />
                    Crear Orden de Compra
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Purchases History Tab */}
        <TabsContent value="purchases-history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-geist">Historial de Compras</CardTitle>
              <CardDescription className="font-manrope">
                Registro completo de todas las órdenes de compra
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-manrope">Orden</TableHead>
                      <TableHead className="font-manrope">Proveedor</TableHead>
                      <TableHead className="font-manrope">Fecha</TableHead>
                      <TableHead className="font-manrope">Total</TableHead>
                      <TableHead className="font-manrope">Estado</TableHead>
                      <TableHead className="font-manrope">Usuario</TableHead>
                      <TableHead className="font-manrope">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {purchases.map((purchase) => (
                      <TableRow key={purchase.id}>
                        <TableCell className="font-geist font-mono">{purchase.purchase_number}</TableCell>
                        <TableCell className="font-manrope">{purchase.supplier_name}</TableCell>
                        <TableCell className="font-geist">{purchase.date}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-geist font-semibold">
                              {formatCurrency(purchase.total, purchase.currency)}
                            </p>
                            {purchase.currency === "VES" && (
                              <p className="text-sm text-muted-foreground font-geist">
                                {formatCurrency(convertCurrency(purchase.total, "VES", "USD"), "USD")}
                              </p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              purchase.status === "received"
                                ? "default"
                                : purchase.status === "pending"
                                  ? "secondary"
                                  : purchase.status === "partial"
                                    ? "outline"
                                    : "destructive"
                            }
                            className="font-manrope"
                          >
                            {purchase.status === "pending" && "Pendiente"}
                            {purchase.status === "received" && "Recibida"}
                            {purchase.status === "partial" && "Parcial"}
                            {purchase.status === "cancelled" && "Cancelada"}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-manrope">{purchase.user_name}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {purchase.status === "pending" && (
                              <Button variant="outline" size="sm" onClick={() => markPurchaseAsReceived(purchase.id)}>
                                Marcar Recibida
                              </Button>
                            )}
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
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

        {/* Suppliers Tab */}
        <TabsContent value="suppliers" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <CardTitle className="font-geist">Gestión de Proveedores</CardTitle>
                  <CardDescription className="font-manrope">Administra la información de proveedores</CardDescription>
                </div>
                <Dialog open={isNewSupplierDialogOpen} onOpenChange={setIsNewSupplierDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Nuevo Proveedor
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle className="font-geist">Agregar Nuevo Proveedor</DialogTitle>
                      <DialogDescription className="font-manrope">
                        Complete la información del proveedor
                      </DialogDescription>
                    </DialogHeader>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="supplier_name" className="font-manrope">
                          Nombre de la Empresa *
                        </Label>
                        <Input
                          id="supplier_name"
                          value={newSupplier.name || ""}
                          onChange={(e) => setNewSupplier({ ...newSupplier, name: e.target.value })}
                          placeholder="Ej: Distribuidora ABC"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="contact_person" className="font-manrope">
                          Persona de Contacto
                        </Label>
                        <Input
                          id="contact_person"
                          value={newSupplier.contact_person || ""}
                          onChange={(e) => setNewSupplier({ ...newSupplier, contact_person: e.target.value })}
                          placeholder="Ej: María González"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="supplier_email" className="font-manrope">
                          Email *
                        </Label>
                        <Input
                          id="supplier_email"
                          type="email"
                          value={newSupplier.email || ""}
                          onChange={(e) => setNewSupplier({ ...newSupplier, email: e.target.value })}
                          placeholder="contacto@empresa.com"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="supplier_phone" className="font-manrope">
                          Teléfono
                        </Label>
                        <Input
                          id="supplier_phone"
                          value={newSupplier.phone || ""}
                          onChange={(e) => setNewSupplier({ ...newSupplier, phone: e.target.value })}
                          placeholder="+58 212-1234567"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="tax_id" className="font-manrope">
                          RIF
                        </Label>
                        <Input
                          id="tax_id"
                          value={newSupplier.tax_id || ""}
                          onChange={(e) => setNewSupplier({ ...newSupplier, tax_id: e.target.value })}
                          placeholder="J-12345678-9"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="payment_terms" className="font-manrope">
                          Términos de Pago (días)
                        </Label>
                        <Input
                          id="payment_terms"
                          type="number"
                          value={newSupplier.payment_terms || ""}
                          onChange={(e) =>
                            setNewSupplier({ ...newSupplier, payment_terms: Number.parseInt(e.target.value) || 30 })
                          }
                          placeholder="30"
                        />
                      </div>

                      <div className="col-span-2 space-y-2">
                        <Label htmlFor="supplier_address" className="font-manrope">
                          Dirección
                        </Label>
                        <Input
                          id="supplier_address"
                          value={newSupplier.address || ""}
                          onChange={(e) => setNewSupplier({ ...newSupplier, address: e.target.value })}
                          placeholder="Dirección completa"
                        />
                      </div>

                      <div className="col-span-2 space-y-2">
                        <Label htmlFor="supplier_notes" className="font-manrope">
                          Notas
                        </Label>
                        <Textarea
                          id="supplier_notes"
                          value={newSupplier.notes || ""}
                          onChange={(e) => setNewSupplier({ ...newSupplier, notes: e.target.value })}
                          placeholder="Notas adicionales sobre el proveedor"
                          rows={2}
                        />
                      </div>
                    </div>

                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsNewSupplierDialogOpen(false)}>
                        Cancelar
                      </Button>
                      <Button onClick={addSupplier}>Agregar Proveedor</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {suppliers.map((supplier) => (
                  <Card key={supplier.id}>
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <h4 className="font-manrope font-semibold">{supplier.name}</h4>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-3 w-3" />
                          </Button>
                        </div>
                        <p className="text-sm text-muted-foreground font-manrope">{supplier.contact_person}</p>
                        <p className="text-sm font-manrope">{supplier.email}</p>
                        <p className="text-sm font-manrope">{supplier.phone}</p>
                        <div className="flex justify-between items-center pt-2">
                          <span className="text-xs text-muted-foreground font-manrope">Términos:</span>
                          <Badge variant="outline" className="text-xs">
                            {supplier.payment_terms} días
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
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
                    <p className="text-sm font-manrope text-muted-foreground">Compras del Mes</p>
                    <p className="text-2xl font-geist font-bold">
                      {formatCurrency(
                        purchases.reduce((sum, p) => sum + p.total, 0),
                        "VES",
                      )}
                    </p>
                  </div>
                  <Truck className="h-8 w-8 text-chart-4" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-manrope text-muted-foreground">Órdenes Pendientes</p>
                    <p className="text-2xl font-geist font-bold">
                      {purchases.filter((p) => p.status === "pending").length}
                    </p>
                  </div>
                  <Calendar className="h-8 w-8 text-chart-3" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-manrope text-muted-foreground">Proveedores Activos</p>
                    <p className="text-2xl font-geist font-bold">{suppliers.length}</p>
                  </div>
                  <Building2 className="h-8 w-8 text-chart-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-manrope text-muted-foreground">Productos Comprados</p>
                    <p className="text-2xl font-geist font-bold">
                      {purchases.reduce(
                        (sum, p) => sum + p.items.reduce((itemSum, item) => itemSum + item.quantity, 0),
                        0,
                      )}
                    </p>
                  </div>
                  <Package className="h-8 w-8 text-chart-1" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

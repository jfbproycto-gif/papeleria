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
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DollarSign, Plus, Search, Edit, Download, Calculator, Printer, RefreshCw } from "lucide-react"

interface ExchangeRate {
  id: string
  date: string
  usd_to_ves: number
  eur_to_ves: number
  updated_by: string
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

interface QuotationItem {
  product_id: string
  product_name: string
  sku: string
  quantity: number
  unit_price: number
  total: number
}

interface Quotation {
  id: string
  client_name: string
  client_email: string
  client_phone: string
  date: string
  valid_until: string
  items: QuotationItem[]
  subtotal: number
  tax: number
  total: number
  currency: "VES" | "USD" | "EUR"
  exchange_rate: number
  status: "draft" | "sent" | "accepted" | "expired"
}

const mockExchangeRates: ExchangeRate[] = [
  { id: "1", date: "2024-01-15", usd_to_ves: 36.5, eur_to_ves: 39.8, updated_by: "Admin" },
  { id: "2", date: "2024-01-14", usd_to_ves: 36.45, eur_to_ves: 39.75, updated_by: "Admin" },
  { id: "3", date: "2024-01-13", usd_to_ves: 36.4, eur_to_ves: 39.7, updated_by: "Admin" },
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

const mockQuotations: Quotation[] = [
  {
    id: "COT-001",
    client_name: "Empresa ABC",
    client_email: "contacto@empresaabc.com",
    client_phone: "+58 412-1234567",
    date: "2024-01-15",
    valid_until: "2024-01-30",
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
        quantity: 50,
        unit_price: 1200,
        total: 60000,
      },
    ],
    subtotal: 180000,
    tax: 28800,
    total: 208800,
    currency: "VES",
    exchange_rate: 36.5,
    status: "sent",
  },
]

export default function PricingQuotationModule() {
  const [activeTab, setActiveTab] = useState("pricing")
  const [exchangeRates, setExchangeRates] = useState<ExchangeRate[]>(mockExchangeRates)
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [quotations, setQuotations] = useState<Quotation[]>(mockQuotations)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [isRateDialogOpen, setIsRateDialogOpen] = useState(false)
  const [isPricingDialogOpen, setIsPricingDialogOpen] = useState(false)
  const [isQuotationDialogOpen, setIsQuotationDialogOpen] = useState(false)
  const [newRate, setNewRate] = useState({ usd_to_ves: 0, eur_to_ves: 0 })
  const [bulkPricing, setBulkPricing] = useState({ category: "", percentage: 0, type: "increase" })
  const [newQuotation, setNewQuotation] = useState<Partial<Quotation>>({
    client_name: "",
    client_email: "",
    client_phone: "",
    currency: "VES",
    items: [],
  })

  const currentRate = exchangeRates[0]
  const categories = ["Papel", "Escritura", "Archivo", "Oficina", "Escolar"]

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.nombre_producto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || product.categoria === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleUpdateExchangeRate = () => {
    const newRateEntry: ExchangeRate = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      usd_to_ves: newRate.usd_to_ves,
      eur_to_ves: newRate.eur_to_ves,
      updated_by: "Admin",
    }
    setExchangeRates([newRateEntry, ...exchangeRates])
    setNewRate({ usd_to_ves: 0, eur_to_ves: 0 })
    setIsRateDialogOpen(false)
  }

  const handleBulkPriceUpdate = () => {
    if (bulkPricing.category && bulkPricing.percentage > 0) {
      const updatedProducts = products.map((product) => {
        if (bulkPricing.category === "all" || product.categoria === bulkPricing.category) {
          const multiplier =
            bulkPricing.type === "increase" ? 1 + bulkPricing.percentage / 100 : 1 - bulkPricing.percentage / 100
          return {
            ...product,
            precio_venta: Math.round(product.precio_venta * multiplier),
          }
        }
        return product
      })
      setProducts(updatedProducts)
      setBulkPricing({ category: "", percentage: 0, type: "increase" })
      setIsPricingDialogOpen(false)
    }
  }

  const handleUpdateProductPrice = (productId: string, newPrice: number) => {
    const updatedProducts = products.map((product) =>
      product.id === productId ? { ...product, precio_venta: newPrice } : product,
    )
    setProducts(updatedProducts)
  }

  const convertCurrency = (amount: number, fromCurrency: string, toCurrency: string) => {
    if (fromCurrency === toCurrency) return amount

    if (fromCurrency === "VES" && toCurrency === "USD") {
      return amount / currentRate.usd_to_ves
    }
    if (fromCurrency === "VES" && toCurrency === "EUR") {
      return amount / currentRate.eur_to_ves
    }
    if (fromCurrency === "USD" && toCurrency === "VES") {
      return amount * currentRate.usd_to_ves
    }
    if (fromCurrency === "EUR" && toCurrency === "VES") {
      return amount * currentRate.eur_to_ves
    }

    return amount
  }

  const formatCurrency = (amount: number, currency: string) => {
    const symbols = { VES: "Bs.", USD: "$", EUR: "€" }
    return `${symbols[currency as keyof typeof symbols]} ${amount.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pricing" className="font-manrope">
            Gestión de Precios
          </TabsTrigger>
          <TabsTrigger value="rates" className="font-manrope">
            Tasas de Cambio
          </TabsTrigger>
          <TabsTrigger value="quotations" className="font-manrope">
            Cotizaciones
          </TabsTrigger>
          <TabsTrigger value="reports" className="font-manrope">
            Reportes
          </TabsTrigger>
        </TabsList>

        {/* Pricing Management Tab */}
        <TabsContent value="pricing" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <CardTitle className="font-geist">Gestión de Precios</CardTitle>
                  <CardDescription className="font-manrope">
                    Actualiza precios individuales o masivos por categoría
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Dialog open={isPricingDialogOpen} onOpenChange={setIsPricingDialogOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm">
                        <Calculator className="h-4 w-4 mr-2" />
                        Actualización Masiva
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle className="font-geist">Actualización Masiva de Precios</DialogTitle>
                        <DialogDescription className="font-manrope">
                          Aplica cambios de precio por categoría
                        </DialogDescription>
                      </DialogHeader>

                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="category" className="font-manrope">
                            Categoría
                          </Label>
                          <Select
                            value={bulkPricing.category}
                            onValueChange={(value) => setBulkPricing({ ...bulkPricing, category: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Seleccionar categoría" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">Todas las categorías</SelectItem>
                              {categories.map((cat) => (
                                <SelectItem key={cat} value={cat}>
                                  {cat}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="type" className="font-manrope">
                            Tipo de Cambio
                          </Label>
                          <Select
                            value={bulkPricing.type}
                            onValueChange={(value) => setBulkPricing({ ...bulkPricing, type: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="increase">Aumentar</SelectItem>
                              <SelectItem value="decrease">Disminuir</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="percentage" className="font-manrope">
                            Porcentaje (%)
                          </Label>
                          <Input
                            id="percentage"
                            type="number"
                            value={bulkPricing.percentage}
                            onChange={(e) =>
                              setBulkPricing({ ...bulkPricing, percentage: Number.parseFloat(e.target.value) || 0 })
                            }
                            placeholder="0"
                          />
                        </div>
                      </div>

                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsPricingDialogOpen(false)}>
                          Cancelar
                        </Button>
                        <Button onClick={handleBulkPriceUpdate}>Aplicar Cambios</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar productos..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas las categorías</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-manrope">Producto</TableHead>
                      <TableHead className="font-manrope">SKU</TableHead>
                      <TableHead className="font-manrope">Categoría</TableHead>
                      <TableHead className="font-manrope">Precio Compra</TableHead>
                      <TableHead className="font-manrope">Precio Venta</TableHead>
                      <TableHead className="font-manrope">Margen</TableHead>
                      <TableHead className="font-manrope">USD</TableHead>
                      <TableHead className="font-manrope">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredProducts.map((product) => {
                      const margin = ((product.precio_venta - product.precio_compra) / product.precio_compra) * 100
                      const priceInUSD = convertCurrency(product.precio_venta, "VES", "USD")

                      return (
                        <TableRow key={product.id}>
                          <TableCell>
                            <div>
                              <p className="font-manrope font-medium">{product.nombre_producto}</p>
                              <p className="text-sm text-muted-foreground font-manrope">{product.marca}</p>
                            </div>
                          </TableCell>
                          <TableCell className="font-geist font-mono text-sm">{product.sku}</TableCell>
                          <TableCell className="font-manrope">{product.categoria}</TableCell>
                          <TableCell className="font-geist">{formatCurrency(product.precio_compra, "VES")}</TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              value={product.precio_venta}
                              onChange={(e) =>
                                handleUpdateProductPrice(product.id, Number.parseFloat(e.target.value) || 0)
                              }
                              className="w-32 font-geist"
                            />
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={margin > 30 ? "default" : margin > 15 ? "secondary" : "destructive"}
                              className="font-manrope"
                            >
                              {margin.toFixed(1)}%
                            </Badge>
                          </TableCell>
                          <TableCell className="font-geist">{formatCurrency(priceInUSD, "USD")}</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Exchange Rates Tab */}
        <TabsContent value="rates" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <CardTitle className="font-geist">Tasas de Cambio</CardTitle>
                  <CardDescription className="font-manrope">
                    Gestiona las tasas de cambio diarias para USD y EUR
                  </CardDescription>
                </div>
                <Dialog open={isRateDialogOpen} onOpenChange={setIsRateDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Actualizar Tasa
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="font-geist">Actualizar Tasa de Cambio</DialogTitle>
                      <DialogDescription className="font-manrope">
                        Ingresa las nuevas tasas para el día de hoy
                      </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="usd_rate" className="font-manrope">
                          USD a VES
                        </Label>
                        <Input
                          id="usd_rate"
                          type="number"
                          step="0.01"
                          value={newRate.usd_to_ves}
                          onChange={(e) =>
                            setNewRate({ ...newRate, usd_to_ves: Number.parseFloat(e.target.value) || 0 })
                          }
                          placeholder="36.50"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="eur_rate" className="font-manrope">
                          EUR a VES
                        </Label>
                        <Input
                          id="eur_rate"
                          type="number"
                          step="0.01"
                          value={newRate.eur_to_ves}
                          onChange={(e) =>
                            setNewRate({ ...newRate, eur_to_ves: Number.parseFloat(e.target.value) || 0 })
                          }
                          placeholder="39.80"
                        />
                      </div>
                    </div>

                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsRateDialogOpen(false)}>
                        Cancelar
                      </Button>
                      <Button onClick={handleUpdateExchangeRate}>Actualizar</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-manrope text-muted-foreground">USD a VES</p>
                        <p className="text-2xl font-geist font-bold">{currentRate.usd_to_ves}</p>
                        <p className="text-xs text-muted-foreground font-manrope">Actualizado: {currentRate.date}</p>
                      </div>
                      <DollarSign className="h-8 w-8 text-chart-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-manrope text-muted-foreground">EUR a VES</p>
                        <p className="text-2xl font-geist font-bold">{currentRate.eur_to_ves}</p>
                        <p className="text-xs text-muted-foreground font-manrope">Actualizado: {currentRate.date}</p>
                      </div>
                      <DollarSign className="h-8 w-8 text-chart-3" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-manrope">Fecha</TableHead>
                      <TableHead className="font-manrope">USD a VES</TableHead>
                      <TableHead className="font-manrope">EUR a VES</TableHead>
                      <TableHead className="font-manrope">Actualizado por</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {exchangeRates.map((rate) => (
                      <TableRow key={rate.id}>
                        <TableCell className="font-geist">{rate.date}</TableCell>
                        <TableCell className="font-geist">{rate.usd_to_ves}</TableCell>
                        <TableCell className="font-geist">{rate.eur_to_ves}</TableCell>
                        <TableCell className="font-manrope">{rate.updated_by}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Quotations Tab */}
        <TabsContent value="quotations" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <CardTitle className="font-geist">Cotizaciones</CardTitle>
                  <CardDescription className="font-manrope">
                    Genera y gestiona cotizaciones para clientes
                  </CardDescription>
                </div>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Nueva Cotización
                </Button>
              </div>
            </CardHeader>

            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-manrope">ID</TableHead>
                      <TableHead className="font-manrope">Cliente</TableHead>
                      <TableHead className="font-manrope">Fecha</TableHead>
                      <TableHead className="font-manrope">Válida hasta</TableHead>
                      <TableHead className="font-manrope">Total</TableHead>
                      <TableHead className="font-manrope">Estado</TableHead>
                      <TableHead className="font-manrope">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {quotations.map((quotation) => (
                      <TableRow key={quotation.id}>
                        <TableCell className="font-geist font-mono">{quotation.id}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-manrope font-medium">{quotation.client_name}</p>
                            <p className="text-sm text-muted-foreground font-manrope">{quotation.client_email}</p>
                          </div>
                        </TableCell>
                        <TableCell className="font-geist">{quotation.date}</TableCell>
                        <TableCell className="font-geist">{quotation.valid_until}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-geist font-semibold">
                              {formatCurrency(quotation.total, quotation.currency)}
                            </p>
                            {quotation.currency === "VES" && (
                              <p className="text-sm text-muted-foreground font-geist">
                                {formatCurrency(convertCurrency(quotation.total, "VES", "USD"), "USD")}
                              </p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              quotation.status === "accepted"
                                ? "default"
                                : quotation.status === "sent"
                                  ? "secondary"
                                  : quotation.status === "expired"
                                    ? "destructive"
                                    : "outline"
                            }
                            className="font-manrope"
                          >
                            {quotation.status === "draft" && "Borrador"}
                            {quotation.status === "sent" && "Enviada"}
                            {quotation.status === "accepted" && "Aceptada"}
                            {quotation.status === "expired" && "Expirada"}
                          </Badge>
                        </TableCell>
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

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-geist text-lg">Análisis de Precios</CardTitle>
                <CardDescription className="font-manrope">Productos por rango de margen</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-manrope text-sm">Margen &gt; 30%</span>
                    <span className="font-geist font-semibold text-chart-2">
                      {products.filter((p) => ((p.precio_venta - p.precio_compra) / p.precio_compra) * 100 > 30).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-manrope text-sm">Margen 15-30%</span>
                    <span className="font-geist font-semibold text-chart-3">
                      {
                        products.filter((p) => {
                          const margin = ((p.precio_venta - p.precio_compra) / p.precio_compra) * 100
                          return margin >= 15 && margin <= 30
                        }).length
                      }
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-manrope text-sm">Margen &lt; 15%</span>
                    <span className="font-geist font-semibold text-destructive">
                      {products.filter((p) => ((p.precio_venta - p.precio_compra) / p.precio_compra) * 100 < 15).length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-geist text-lg">Cotizaciones</CardTitle>
                <CardDescription className="font-manrope">Estado de cotizaciones</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-manrope text-sm">Enviadas</span>
                    <span className="font-geist font-semibold text-chart-2">
                      {quotations.filter((q) => q.status === "sent").length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-manrope text-sm">Aceptadas</span>
                    <span className="font-geist font-semibold text-chart-1">
                      {quotations.filter((q) => q.status === "accepted").length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-manrope text-sm">Borradores</span>
                    <span className="font-geist font-semibold text-muted-foreground">
                      {quotations.filter((q) => q.status === "draft").length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-geist text-lg">Valor Total</CardTitle>
                <CardDescription className="font-manrope">Inventario por divisa</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-manrope text-sm">VES</span>
                    <span className="font-geist font-semibold">
                      {formatCurrency(
                        products.reduce((sum, p) => sum + p.stock_actual * p.precio_venta, 0),
                        "VES",
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-manrope text-sm">USD</span>
                    <span className="font-geist font-semibold">
                      {formatCurrency(
                        convertCurrency(
                          products.reduce((sum, p) => sum + p.stock_actual * p.precio_venta, 0),
                          "VES",
                          "USD",
                        ),
                        "USD",
                      )}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

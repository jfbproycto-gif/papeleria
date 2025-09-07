"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Search, Edit, Trash2, AlertTriangle, Filter, Download, Upload, Package } from "lucide-react"
import { useInventory } from "@/hooks/use-api"
import { ErrorMessage } from "@/components/ui/error-message"
import { LoadingSkeleton } from "@/components/ui/loading-skeleton"
import InventoryStats from "./inventory-stats"
import ProductForm from "./product-form"

interface Product {
  id: number
  nombre_producto: string
  marca?: string
  categoria: string
  subcategoria?: string
  stock_actual: number
  stock_minimo: number
  ubicacion_fisica: string
  precio_venta: number
}

const categories = ["Papel", "Escritura", "Archivo", "Oficina", "Escolar"]

export default function InventoryPage() {
  const { data: products, loading, error, retry } = useInventory()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [showLowStock, setShowLowStock] = useState(false)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  const filteredProducts = products.filter((product: Product) => {
    const matchesSearch =
      product.nombre_producto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.marca?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || product.categoria === selectedCategory
    const matchesLowStock = !showLowStock || product.stock_actual <= product.stock_minimo

    return matchesSearch && matchesCategory && matchesLowStock
  })

  const handleEdit = (product: Product) => {
    setEditingProduct(product)
    setIsFormOpen(true)
  }

  const handleFormClose = () => {
    setIsFormOpen(false)
    setEditingProduct(null)
  }

  if (error) {
    return (
      <div className="space-y-6">
        <ErrorMessage title="Error al cargar inventario" message={error} onRetry={retry} type="network" />
      </div>
    )
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <LoadingSkeleton variant="stats" />
        <Card>
          <CardHeader>
            <div className="space-y-2">
              <LoadingSkeleton className="h-6 w-48" />
              <LoadingSkeleton className="h-4 w-64" />
            </div>
          </CardHeader>
          <CardContent>
            <LoadingSkeleton variant="table" />
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <InventoryStats />

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle className="font-geist">Gestión de Inventario</CardTitle>
              <CardDescription className="font-manrope">Administra productos, stock y ubicaciones</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Importar
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Exportar
              </Button>
              <Button size="sm" onClick={() => setIsFormOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Agregar Producto
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre o marca..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="h-4 w-4 mr-2" />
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

            <Button
              variant={showLowStock ? "default" : "outline"}
              onClick={() => setShowLowStock(!showLowStock)}
              className="whitespace-nowrap"
            >
              <AlertTriangle className="h-4 w-4 mr-2" />
              Stock Bajo
            </Button>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-manrope">Producto</TableHead>
                  <TableHead className="font-manrope">Categoría</TableHead>
                  <TableHead className="font-manrope">Stock</TableHead>
                  <TableHead className="font-manrope">Ubicación</TableHead>
                  <TableHead className="font-manrope">Precio Venta</TableHead>
                  <TableHead className="font-manrope">Estado</TableHead>
                  <TableHead className="font-manrope">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product: Product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div>
                        <p className="font-manrope font-medium">{product.nombre_producto}</p>
                        <p className="text-sm text-muted-foreground font-manrope">{product.marca}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-manrope">{product.categoria}</p>
                        {product.subcategoria && (
                          <p className="text-sm text-muted-foreground font-manrope">{product.subcategoria}</p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-geist font-semibold">{product.stock_actual}</p>
                        <p className="text-sm text-muted-foreground font-manrope">Min: {product.stock_minimo}</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-manrope">{product.ubicacion_fisica}</TableCell>
                    <TableCell className="font-geist">Bs. {product.precio_venta.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge
                        variant={product.stock_actual <= product.stock_minimo ? "destructive" : "default"}
                        className="font-manrope"
                      >
                        {product.stock_actual <= product.stock_minimo ? "Stock Bajo" : "Normal"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(product)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-8">
              <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground font-manrope">No se encontraron productos</p>
            </div>
          )}
        </CardContent>
      </Card>

      <ProductForm isOpen={isFormOpen} onClose={handleFormClose} editingProduct={editingProduct} onSuccess={retry} />
    </div>
  )
}

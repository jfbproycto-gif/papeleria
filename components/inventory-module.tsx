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
import { Package, Plus, Search, Edit, Trash2, AlertTriangle, Filter, Download, Upload } from "lucide-react"

interface Product {
  id: string
  nombre_producto: string
  descripcion: string
  marca: string
  categoria: string
  subcategoria: string
  unidades_por_bulto?: number
  peso?: number
  volumen?: number
  stock_actual: number
  stock_minimo: number
  ubicacion_fisica: string
  precio_compra: number
  precio_venta: number
  sku: string
}

const mockProducts: Product[] = [
  {
    id: "1",
    nombre_producto: "Papel Bond A4",
    descripcion: "Papel bond blanco 75g/m²",
    marca: "Xerox",
    categoria: "Papel",
    subcategoria: "Bond",
    unidades_por_bulto: 500,
    peso: 2.5,
    volumen: 0.05,
    stock_actual: 15,
    stock_minimo: 20,
    ubicacion_fisica: "A1-B2",
    precio_compra: 8500,
    precio_venta: 12000,
    sku: "PAP-BON-A4-001",
  },
  {
    id: "2",
    nombre_producto: "Bolígrafos Azules",
    descripcion: "Bolígrafos de tinta azul punta fina",
    marca: "BIC",
    categoria: "Escritura",
    subcategoria: "Bolígrafos",
    unidades_por_bulto: 12,
    stock_actual: 45,
    stock_minimo: 50,
    ubicacion_fisica: "B3-C1",
    precio_compra: 850,
    precio_venta: 1200,
    sku: "ESC-BOL-AZU-001",
  },
  {
    id: "3",
    nombre_producto: "Carpetas Manila",
    descripcion: "Carpetas manila tamaño oficio",
    marca: "Norma",
    categoria: "Archivo",
    subcategoria: "Carpetas",
    unidades_por_bulto: 25,
    stock_actual: 8,
    stock_minimo: 25,
    ubicacion_fisica: "C2-D1",
    precio_compra: 450,
    precio_venta: 650,
    sku: "ARC-CAR-MAN-001",
  },
]

const categories = ["Papel", "Escritura", "Archivo", "Oficina", "Escolar"]
const subcategories = {
  Papel: ["Bond", "Fotocopia", "Cartulina", "Construcción"],
  Escritura: ["Bolígrafos", "Lápices", "Marcadores", "Plumas"],
  Archivo: ["Carpetas", "Folders", "Archivadores", "Separadores"],
  Oficina: ["Clips", "Grapas", "Cintas", "Correctores"],
  Escolar: ["Cuadernos", "Libretas", "Reglas", "Compases"],
}

export default function InventoryModule() {
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [showLowStock, setShowLowStock] = useState(false)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    categoria: "",
    subcategoria: "",
  })

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.nombre_producto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.marca.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || product.categoria === selectedCategory
    const matchesLowStock = !showLowStock || product.stock_actual <= product.stock_minimo

    return matchesSearch && matchesCategory && matchesLowStock
  })

  const lowStockCount = products.filter((p) => p.stock_actual <= p.stock_minimo).length

  const handleAddProduct = () => {
    if (newProduct.nombre_producto && newProduct.categoria) {
      const product: Product = {
        id: Date.now().toString(),
        nombre_producto: newProduct.nombre_producto || "",
        descripcion: newProduct.descripcion || "",
        marca: newProduct.marca || "",
        categoria: newProduct.categoria || "",
        subcategoria: newProduct.subcategoria || "",
        unidades_por_bulto: newProduct.unidades_por_bulto,
        peso: newProduct.peso,
        volumen: newProduct.volumen,
        stock_actual: newProduct.stock_actual || 0,
        stock_minimo: newProduct.stock_minimo || 0,
        ubicacion_fisica: newProduct.ubicacion_fisica || "",
        precio_compra: newProduct.precio_compra || 0,
        precio_venta: newProduct.precio_venta || 0,
        sku: `${newProduct.categoria?.substring(0, 3).toUpperCase()}-${Date.now().toString().slice(-6)}`,
      }
      setProducts([...products, product])
      setNewProduct({ categoria: "", subcategoria: "" })
      setIsAddDialogOpen(false)
    }
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setNewProduct(product)
    setIsAddDialogOpen(true)
  }

  const handleUpdateProduct = () => {
    if (editingProduct && newProduct.nombre_producto) {
      const updatedProducts = products.map((p) =>
        p.id === editingProduct.id ? { ...editingProduct, ...newProduct } : p,
      )
      setProducts(updatedProducts)
      setEditingProduct(null)
      setNewProduct({ categoria: "", subcategoria: "" })
      setIsAddDialogOpen(false)
    }
  }

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-manrope text-muted-foreground">Total Productos</p>
                <p className="text-2xl font-geist font-bold">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-chart-1" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-manrope text-muted-foreground">Stock Bajo</p>
                <p className="text-2xl font-geist font-bold text-destructive">{lowStockCount}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div>
              <p className="text-sm font-manrope text-muted-foreground">Valor Total Inventario</p>
              <p className="text-2xl font-geist font-bold">
                Bs. {products.reduce((sum, p) => sum + p.stock_actual * p.precio_venta, 0).toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div>
              <p className="text-sm font-manrope text-muted-foreground">Categorías</p>
              <p className="text-2xl font-geist font-bold">{categories.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Controls */}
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
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Agregar Producto
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="font-geist">
                      {editingProduct ? "Editar Producto" : "Agregar Nuevo Producto"}
                    </DialogTitle>
                    <DialogDescription className="font-manrope">Complete la información del producto</DialogDescription>
                  </DialogHeader>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nombre" className="font-manrope">
                        Nombre del Producto *
                      </Label>
                      <Input
                        id="nombre"
                        value={newProduct.nombre_producto || ""}
                        onChange={(e) => setNewProduct({ ...newProduct, nombre_producto: e.target.value })}
                        placeholder="Ej: Papel Bond A4"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="marca" className="font-manrope">
                        Marca
                      </Label>
                      <Input
                        id="marca"
                        value={newProduct.marca || ""}
                        onChange={(e) => setNewProduct({ ...newProduct, marca: e.target.value })}
                        placeholder="Ej: Xerox"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="categoria" className="font-manrope">
                        Categoría *
                      </Label>
                      <Select
                        value={newProduct.categoria || ""}
                        onValueChange={(value) => setNewProduct({ ...newProduct, categoria: value, subcategoria: "" })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar categoría" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((cat) => (
                            <SelectItem key={cat} value={cat}>
                              {cat}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subcategoria" className="font-manrope">
                        Subcategoría
                      </Label>
                      <Select
                        value={newProduct.subcategoria || ""}
                        onValueChange={(value) => setNewProduct({ ...newProduct, subcategoria: value })}
                        disabled={!newProduct.categoria}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar subcategoría" />
                        </SelectTrigger>
                        <SelectContent>
                          {newProduct.categoria &&
                            subcategories[newProduct.categoria as keyof typeof subcategories]?.map((subcat) => (
                              <SelectItem key={subcat} value={subcat}>
                                {subcat}
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="col-span-2 space-y-2">
                      <Label htmlFor="descripcion" className="font-manrope">
                        Descripción
                      </Label>
                      <Textarea
                        id="descripcion"
                        value={newProduct.descripcion || ""}
                        onChange={(e) => setNewProduct({ ...newProduct, descripcion: e.target.value })}
                        placeholder="Descripción detallada del producto"
                        rows={2}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="stock_actual" className="font-manrope">
                        Stock Actual
                      </Label>
                      <Input
                        id="stock_actual"
                        type="number"
                        value={newProduct.stock_actual || ""}
                        onChange={(e) =>
                          setNewProduct({ ...newProduct, stock_actual: Number.parseInt(e.target.value) || 0 })
                        }
                        placeholder="0"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="stock_minimo" className="font-manrope">
                        Stock Mínimo
                      </Label>
                      <Input
                        id="stock_minimo"
                        type="number"
                        value={newProduct.stock_minimo || ""}
                        onChange={(e) =>
                          setNewProduct({ ...newProduct, stock_minimo: Number.parseInt(e.target.value) || 0 })
                        }
                        placeholder="0"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="ubicacion" className="font-manrope">
                        Ubicación Física
                      </Label>
                      <Input
                        id="ubicacion"
                        value={newProduct.ubicacion_fisica || ""}
                        onChange={(e) => setNewProduct({ ...newProduct, ubicacion_fisica: e.target.value })}
                        placeholder="Ej: A1-B2"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="unidades_bulto" className="font-manrope">
                        Unidades por Bulto
                      </Label>
                      <Input
                        id="unidades_bulto"
                        type="number"
                        value={newProduct.unidades_por_bulto || ""}
                        onChange={(e) =>
                          setNewProduct({
                            ...newProduct,
                            unidades_por_bulto: Number.parseInt(e.target.value) || undefined,
                          })
                        }
                        placeholder="Opcional"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="peso" className="font-manrope">
                        Peso (kg)
                      </Label>
                      <Input
                        id="peso"
                        type="number"
                        step="0.1"
                        value={newProduct.peso || ""}
                        onChange={(e) =>
                          setNewProduct({ ...newProduct, peso: Number.parseFloat(e.target.value) || undefined })
                        }
                        placeholder="Opcional"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="volumen" className="font-manrope">
                        Volumen (m³)
                      </Label>
                      <Input
                        id="volumen"
                        type="number"
                        step="0.01"
                        value={newProduct.volumen || ""}
                        onChange={(e) =>
                          setNewProduct({ ...newProduct, volumen: Number.parseFloat(e.target.value) || undefined })
                        }
                        placeholder="Opcional"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="precio_compra" className="font-manrope">
                        Precio de Compra (Bs)
                      </Label>
                      <Input
                        id="precio_compra"
                        type="number"
                        value={newProduct.precio_compra || ""}
                        onChange={(e) =>
                          setNewProduct({ ...newProduct, precio_compra: Number.parseFloat(e.target.value) || 0 })
                        }
                        placeholder="0.00"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="precio_venta" className="font-manrope">
                        Precio de Venta (Bs)
                      </Label>
                      <Input
                        id="precio_venta"
                        type="number"
                        value={newProduct.precio_venta || ""}
                        onChange={(e) =>
                          setNewProduct({ ...newProduct, precio_venta: Number.parseFloat(e.target.value) || 0 })
                        }
                        placeholder="0.00"
                      />
                    </div>
                  </div>

                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setIsAddDialogOpen(false)
                        setEditingProduct(null)
                        setNewProduct({ categoria: "", subcategoria: "" })
                      }}
                    >
                      Cancelar
                    </Button>
                    <Button onClick={editingProduct ? handleUpdateProduct : handleAddProduct}>
                      {editingProduct ? "Actualizar" : "Agregar"} Producto
                    </Button>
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
                placeholder="Buscar por nombre, SKU o marca..."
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
                  <TableHead className="font-manrope">SKU</TableHead>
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
                {filteredProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className="font-geist font-mono text-sm">{product.sku}</TableCell>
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
                        <Button variant="ghost" size="sm" onClick={() => handleEditProduct(product)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteProduct(product.id)}
                          className="text-destructive hover:text-destructive"
                        >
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
    </div>
  )
}

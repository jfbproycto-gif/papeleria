"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Package, AlertTriangle } from "lucide-react"
import { useInventory } from "@/hooks/use-api"
import type { Product } from "@/types/product"

export default function InventoryStats() {
  const { data: products, loading } = useInventory()

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardContent className="p-4">
              <div className="animate-pulse">
                <div className="h-4 bg-muted rounded mb-2"></div>
                <div className="h-8 bg-muted rounded"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  const lowStockCount = products.filter((p: Product) => p.stock_actual <= p.stock_minimo).length
  const totalValue = products.reduce((sum: number, p: Product) => sum + p.stock_actual * p.precio_venta, 0)
  const categories = [...new Set(products.map((p: Product) => p.categoria))].length

  return (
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
            <p className="text-2xl font-geist font-bold">Bs. {totalValue.toLocaleString()}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div>
            <p className="text-sm font-manrope text-muted-foreground">Categorías</p>
            <p className="text-2xl font-geist font-bold">{categories}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

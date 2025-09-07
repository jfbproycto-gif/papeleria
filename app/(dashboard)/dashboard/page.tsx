"use client"

import DashboardStats from "@/components/dashboard/dashboard-stats"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Package } from "lucide-react"
import { useLowStockProducts, useSales } from "@/hooks/use-api"
import { DataTransformer } from "@/lib/utils/data-transformer"
import type { Product, Sale } from "@/types"

function DashboardOverview() {
  const { data: lowStockProducts, loading: lowStockLoading } = useLowStockProducts()
  const { data: sales, loading: salesLoading } = useSales()

  if (lowStockLoading || salesLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-64 bg-muted rounded"></div>
            <div className="h-64 bg-muted rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  const recentSales = sales
    .sort((a: Sale, b: Sale) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())
    .slice(0, 3)

  return (
    <div className="space-y-6">
      <DashboardStats />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-geist">
              <Package className="h-5 w-5 text-destructive" />
              Stock Bajo
            </CardTitle>
            <CardDescription className="font-manrope">Productos que requieren reabastecimiento</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lowStockProducts.length > 0 ? (
                lowStockProducts.slice(0, 3).map((product: Product, index: number) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="font-geist font-medium">{product.nombre_producto}</p>
                      <p className="text-sm text-muted-foreground font-manrope">{product.categoria}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-geist">
                        <span className="text-destructive font-semibold">{product.stock_actual}</span>
                        {" / "}
                        {product.stock_minimo}
                      </p>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-manrope bg-destructive/10 text-destructive">
                        Crítico
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Package className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-muted-foreground font-manrope">No hay productos con stock bajo</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-geist">
              <Package className="h-5 w-5 text-chart-2" />
              Ventas Recientes
            </CardTitle>
            <CardDescription className="font-manrope">Últimas transacciones registradas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentSales.length > 0 ? (
                recentSales.map((sale: Sale, index: number) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="font-geist font-medium">{sale.id}</p>
                      <p className="text-sm text-muted-foreground font-manrope">{sale.cliente}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-geist font-semibold">
                        {DataTransformer.formatCurrency(sale.monto_total, sale.divisa)}
                      </p>
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-manrope ${
                          sale.estado === "Pagada"
                            ? "bg-chart-2/10 text-chart-2"
                            : "bg-secondary/10 text-secondary-foreground"
                        }`}
                      >
                        {sale.estado}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Package className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-muted-foreground font-manrope">No hay ventas recientes</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  return <DashboardOverview />
}

"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3 } from "lucide-react"

export default function ReportsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-geist">
          <BarChart3 className="h-5 w-5 text-chart-1" />
          Módulo de Reportes
        </CardTitle>
        <CardDescription className="font-manrope">
          Este módulo está en desarrollo. Próximamente estará disponible.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center h-64 text-muted-foreground">
          <div className="text-center">
            <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="font-manrope">Reportes y análisis en construcción</p>
            <p className="text-sm font-manrope mt-2">
              Incluirá reportes de ventas, inventario, clientes y análisis financiero
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertTriangle, RefreshCw, WifiOff } from "lucide-react"

interface ErrorMessageProps {
  title?: string
  message: string
  onRetry?: () => void
  type?: "network" | "server" | "validation" | "general"
  className?: string
}

export function ErrorMessage({ title, message, onRetry, type = "general", className }: ErrorMessageProps) {
  const getIcon = () => {
    switch (type) {
      case "network":
        return <WifiOff className="h-5 w-5" />
      case "server":
        return <AlertTriangle className="h-5 w-5" />
      default:
        return <AlertTriangle className="h-5 w-5" />
    }
  }

  const getTitle = () => {
    if (title) return title
    switch (type) {
      case "network":
        return "Error de Conexión"
      case "server":
        return "Error del Servidor"
      case "validation":
        return "Error de Validación"
      default:
        return "Error"
    }
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-geist text-destructive">
          {getIcon()}
          {getTitle()}
        </CardTitle>
        <CardDescription className="font-manrope">{message}</CardDescription>
      </CardHeader>
      {onRetry && (
        <CardContent>
          <Button onClick={onRetry} variant="outline" className="w-full bg-transparent">
            <RefreshCw className="h-4 w-4 mr-2" />
            Reintentar
          </Button>
        </CardContent>
      )}
    </Card>
  )
}

import type { Product, Sale, Customer } from "@/lib/types"

export class DataTransformer {
  static formatCurrency(amount: number, currency: "VES" | "USD" | "EUR" = "VES"): string {
    const symbols = { VES: "Bs.", USD: "$", EUR: "€" }
    return `${symbols[currency]} ${amount.toLocaleString("es-VE", { minimumFractionDigits: 2 })}`
  }

  static formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString("es-VE", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  static formatDateTime(dateString: string): string {
    return new Date(dateString).toLocaleString("es-VE", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  static calculateSaleTotal(items: Sale["items"]): number {
    return items.reduce((total, item) => total + item.cantidad * item.precio_unitario, 0)
  }

  static calculateInventoryValue(products: Product[]): number {
    return products.reduce((total, product) => total + product.stock_actual * product.precio_venta, 0)
  }

  static getStockStatus(product: Product): "normal" | "low" | "critical" | "out" {
    if (product.stock_actual === 0) return "out"
    if (product.stock_actual <= product.stock_minimo * 0.5) return "critical"
    if (product.stock_actual <= product.stock_minimo) return "low"
    return "normal"
  }

  static getCustomerRiskLevel(customer: Customer): "low" | "medium" | "high" {
    const utilizationRatio = customer.saldo_actual / customer.limite_credito
    if (utilizationRatio >= 0.9) return "high"
    if (utilizationRatio >= 0.7) return "medium"
    return "low"
  }

  static generateSKU(categoria: string, subcategoria?: string): string {
    const catCode = categoria.substring(0, 3).toUpperCase()
    const subCode = subcategoria ? subcategoria.substring(0, 3).toUpperCase() : "GEN"
    const timestamp = Date.now().toString().slice(-6)
    return `${catCode}-${subCode}-${timestamp}`
  }
}

import type { Product, Customer, Sale } from "@/lib/types"

export class Validators {
  static validateProduct(product: Partial<Product>): { isValid: boolean; errors: string[] } {
    const errors: string[] = []

    if (!product.nombre_producto?.trim()) {
      errors.push("El nombre del producto es requerido")
    }

    if (!product.categoria?.trim()) {
      errors.push("La categoría es requerida")
    }

    if (product.stock_actual !== undefined && product.stock_actual < 0) {
      errors.push("El stock actual no puede ser negativo")
    }

    if (product.stock_minimo !== undefined && product.stock_minimo < 0) {
      errors.push("El stock mínimo no puede ser negativo")
    }

    if (product.precio_compra !== undefined && product.precio_compra < 0) {
      errors.push("El precio de compra no puede ser negativo")
    }

    if (product.precio_venta !== undefined && product.precio_venta < 0) {
      errors.push("El precio de venta no puede ser negativo")
    }

    if (product.precio_compra && product.precio_venta && product.precio_venta <= product.precio_compra) {
      errors.push("El precio de venta debe ser mayor al precio de compra")
    }

    return { isValid: errors.length === 0, errors }
  }

  static validateCustomer(customer: Partial<Customer>): { isValid: boolean; errors: string[] } {
    const errors: string[] = []

    if (!customer.nombre_cliente?.trim()) {
      errors.push("El nombre del cliente es requerido")
    }

    if (!customer.rif?.trim()) {
      errors.push("El RIF es requerido")
    } else if (!/^[VEJPG]-\d{8}-\d$/.test(customer.rif)) {
      errors.push("El formato del RIF no es válido (ej: J-12345678-9)")
    }

    if (customer.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
      errors.push("El formato del email no es válido")
    }

    if (customer.limite_credito !== undefined && customer.limite_credito < 0) {
      errors.push("El límite de crédito no puede ser negativo")
    }

    if (customer.terminos_credito !== undefined && customer.terminos_credito <= 0) {
      errors.push("Los términos de crédito deben ser mayor a 0 días")
    }

    return { isValid: errors.length === 0, errors }
  }

  static validateSale(sale: Partial<Sale>): { isValid: boolean; errors: string[] } {
    const errors: string[] = []

    if (!sale.cliente?.trim()) {
      errors.push("El cliente es requerido")
    }

    if (!sale.items || sale.items.length === 0) {
      errors.push("Debe incluir al menos un producto")
    }

    if (sale.items) {
      sale.items.forEach((item, index) => {
        if (!item.producto?.trim()) {
          errors.push(`El producto en la línea ${index + 1} es requerido`)
        }
        if (item.cantidad <= 0) {
          errors.push(`La cantidad en la línea ${index + 1} debe ser mayor a 0`)
        }
        if (item.precio_unitario <= 0) {
          errors.push(`El precio unitario en la línea ${index + 1} debe ser mayor a 0`)
        }
      })
    }

    if (sale.monto_total !== undefined && sale.monto_total <= 0) {
      errors.push("El monto total debe ser mayor a 0")
    }

    return { isValid: errors.length === 0, errors }
  }

  static validateEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  static validateRIF(rif: string): boolean {
    return /^[VEJPG]-\d{8}-\d$/.test(rif)
  }

  static validatePhone(phone: string): boolean {
    return /^(\+58|0)?(2|4|5)\d{2}-?\d{7}$/.test(phone)
  }
}

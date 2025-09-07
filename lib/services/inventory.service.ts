import { ApiService } from "@/lib/api"
import type { Product, ApiResponse } from "@/lib/types"

export class InventoryService {
  static async getProducts(): Promise<ApiResponse<Product[]>> {
    return ApiService.getInventory()
  }

  static async getProduct(id: number): Promise<ApiResponse<Product>> {
    return ApiService.request(`/inventory/${id}`)
  }

  static async createProduct(product: Omit<Product, "id" | "fecha_actualizacion">): Promise<ApiResponse<Product>> {
    return ApiService.addProduct(product)
  }

  static async updateProduct(id: number, product: Partial<Product>): Promise<ApiResponse<Product>> {
    return ApiService.request(`/inventory/${id}`, {
      method: "PUT",
      body: JSON.stringify(product),
    })
  }

  static async deleteProduct(id: number): Promise<ApiResponse<void>> {
    return ApiService.request(`/inventory/${id}`, {
      method: "DELETE",
    })
  }

  static async updateStock(id: number, quantity: number, operation: "add" | "subtract"): Promise<ApiResponse<Product>> {
    return ApiService.request(`/inventory/${id}/stock`, {
      method: "PATCH",
      body: JSON.stringify({ quantity, operation }),
    })
  }

  static async getLowStockProducts(): Promise<ApiResponse<Product[]>> {
    return ApiService.request("/inventory?filter=low-stock")
  }

  static async getProductsByCategory(category: string): Promise<ApiResponse<Product[]>> {
    return ApiService.request(`/inventory?category=${encodeURIComponent(category)}`)
  }

  static async searchProducts(query: string): Promise<ApiResponse<Product[]>> {
    return ApiService.request(`/inventory/search?q=${encodeURIComponent(query)}`)
  }
}

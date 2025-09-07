import { ApiService } from "@/lib/api"
import type { Sale, ApiResponse } from "@/lib/types"

export class SalesService {
  static async getSales(): Promise<ApiResponse<Sale[]>> {
    return ApiService.getSales()
  }

  static async getSale(id: string): Promise<ApiResponse<Sale>> {
    return ApiService.request(`/sales/${id}`)
  }

  static async createSale(sale: Omit<Sale, "id" | "fecha">): Promise<ApiResponse<Sale>> {
    return ApiService.createSale(sale)
  }

  static async updateSale(id: string, sale: Partial<Sale>): Promise<ApiResponse<Sale>> {
    return ApiService.request(`/sales/${id}`, {
      method: "PUT",
      body: JSON.stringify(sale),
    })
  }

  static async cancelSale(id: string): Promise<ApiResponse<Sale>> {
    return ApiService.request(`/sales/${id}/cancel`, {
      method: "PATCH",
    })
  }

  static async getSalesByDateRange(startDate: string, endDate: string): Promise<ApiResponse<Sale[]>> {
    return ApiService.request(`/sales?start_date=${startDate}&end_date=${endDate}`)
  }

  static async getSalesByCustomer(customer: string): Promise<ApiResponse<Sale[]>> {
    return ApiService.request(`/sales?customer=${encodeURIComponent(customer)}`)
  }

  static async getDailySalesReport(date: string): Promise<ApiResponse<any>> {
    return ApiService.request(`/sales/reports/daily?date=${date}`)
  }

  static async getMonthlySalesReport(year: number, month: number): Promise<ApiResponse<any>> {
    return ApiService.request(`/sales/reports/monthly?year=${year}&month=${month}`)
  }
}

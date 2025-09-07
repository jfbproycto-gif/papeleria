import { ApiService } from "@/lib/api"
import type { Customer, ApiResponse } from "@/lib/types"

export class CustomerService {
  static async getCustomers(): Promise<ApiResponse<Customer[]>> {
    return ApiService.getCustomers()
  }

  static async getCustomer(id: number): Promise<ApiResponse<Customer>> {
    return ApiService.request(`/customers/${id}`)
  }

  static async createCustomer(customer: Omit<Customer, "id" | "saldo_actual">): Promise<ApiResponse<Customer>> {
    return ApiService.addCustomer(customer)
  }

  static async updateCustomer(id: number, customer: Partial<Customer>): Promise<ApiResponse<Customer>> {
    return ApiService.request(`/customers/${id}`, {
      method: "PUT",
      body: JSON.stringify(customer),
    })
  }

  static async deleteCustomer(id: number): Promise<ApiResponse<void>> {
    return ApiService.request(`/customers/${id}`, {
      method: "DELETE",
    })
  }

  static async updateCreditLimit(id: number, newLimit: number): Promise<ApiResponse<Customer>> {
    return ApiService.request(`/customers/${id}/credit-limit`, {
      method: "PATCH",
      body: JSON.stringify({ limite_credito: newLimit }),
    })
  }

  static async getCustomerBalance(
    id: number,
  ): Promise<ApiResponse<{ saldo_actual: number; facturas_pendientes: any[] }>> {
    return ApiService.request(`/customers/${id}/balance`)
  }

  static async getCustomersWithCredit(): Promise<ApiResponse<Customer[]>> {
    return ApiService.request("/customers?filter=credit")
  }
}

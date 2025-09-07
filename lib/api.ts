const API_BASE_URL = "/api"

interface ApiResponse<T> {
  data: T
  status: number
  message: string
}

interface Product {
  id: number
  name: string
  price: number
  fecha_actualizacion: Date
}

interface Sale {
  id: number
  amount: number
  fecha: Date
}

interface ExchangeRate {
  currency: string
  rate: number
  fecha: Date
}

interface Customer {
  id: number
  name: string
  saldo_actual: number
}

export class ApiService {
  private static async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`

    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    }

    try {
      const response = await fetch(url, config)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error)
      throw error
    }
  }

  // Inventory API methods
  static async getInventory(): Promise<ApiResponse<Product[]>> {
    return this.request("/inventory")
  }

  static async addProduct(product: Omit<Product, "id" | "fecha_actualizacion">): Promise<ApiResponse<Product>> {
    return this.request("/inventory", {
      method: "POST",
      body: JSON.stringify(product),
    })
  }

  // Sales API methods
  static async getSales(): Promise<ApiResponse<Sale[]>> {
    return this.request("/sales")
  }

  static async createSale(sale: Omit<Sale, "id" | "fecha">): Promise<ApiResponse<Sale>> {
    return this.request("/sales", {
      method: "POST",
      body: JSON.stringify(sale),
    })
  }

  // Exchange rates API methods
  static async getExchangeRates(): Promise<ApiResponse<ExchangeRate[]>> {
    return this.request("/exchange-rates")
  }

  static async updateExchangeRate(rates: Omit<ExchangeRate, "fecha">): Promise<ApiResponse<ExchangeRate>> {
    return this.request("/exchange-rates", {
      method: "POST",
      body: JSON.stringify(rates),
    })
  }

  // Customers API methods
  static async getCustomers(): Promise<ApiResponse<Customer[]>> {
    return this.request("/customers")
  }

  static async addCustomer(customer: Omit<Customer, "id" | "saldo_actual">): Promise<ApiResponse<Customer>> {
    return this.request("/customers", {
      method: "POST",
      body: JSON.stringify(customer),
    })
  }
}

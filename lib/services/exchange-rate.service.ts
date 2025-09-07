import { ApiService } from "@/lib/api"
import type { ExchangeRate, ApiResponse } from "@/lib/types"

export class ExchangeRateService {
  static async getExchangeRates(): Promise<ApiResponse<ExchangeRate[]>> {
    return ApiService.getExchangeRates()
  }

  static async getCurrentRate(): Promise<ApiResponse<ExchangeRate>> {
    return ApiService.request("/exchange-rates/current")
  }

  static async updateRate(rates: Omit<ExchangeRate, "fecha" | "actualizado_por">): Promise<ApiResponse<ExchangeRate>> {
    return ApiService.updateExchangeRate(rates)
  }

  static async getRateHistory(days = 30): Promise<ApiResponse<ExchangeRate[]>> {
    return ApiService.request(`/exchange-rates/history?days=${days}`)
  }

  static async convertCurrency(
    amount: number,
    from: "VES" | "USD" | "EUR",
    to: "VES" | "USD" | "EUR",
  ): Promise<number> {
    const response = await this.getCurrentRate()
    const currentRate = response.data

    if (from === to) return amount

    // Convert to VES first if needed
    let vesAmount = amount
    if (from === "USD") vesAmount = amount * currentRate.usd_to_ves
    if (from === "EUR") vesAmount = amount * currentRate.eur_to_ves

    // Convert from VES to target currency
    if (to === "USD") return vesAmount / currentRate.usd_to_ves
    if (to === "EUR") return vesAmount / currentRate.eur_to_ves

    return vesAmount
  }
}

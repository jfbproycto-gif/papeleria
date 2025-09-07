"use client"

import { useState, useEffect, useCallback } from "react"
import { InventoryService } from "@/lib/services/inventory.service"
import { SalesService } from "@/lib/services/sales.service"
import { CustomerService } from "@/lib/services/customer.service"
import { ExchangeRateService } from "@/lib/services/exchange-rate.service"
import type { Product, Sale, Customer, ExchangeRate, FormSubmissionState, ApiError, ApiResponse } from "@/lib/types"

function createApiError(error: unknown): ApiError {
  if (error instanceof Error) {
    // Network errors
    if (error.message.includes("fetch")) {
      return {
        message: "Error de conexión. Verifica tu conexión a internet.",
        type: "network",
      }
    }

    // Server errors
    if (error.message.includes("500")) {
      return {
        message: "Error interno del servidor. Intenta más tarde.",
        status: 500,
        type: "server",
      }
    }

    return {
      message: error.message,
      type: "general",
    }
  }

  return {
    message: "Ha ocurrido un error inesperado",
    type: "general",
  }
}

function useApiHook<T>(apiCall: () => Promise<ApiResponse<T>>, initialData: T, dependencies: unknown[] = []) {
  const [data, setData] = useState<T>(initialData)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await apiCall()
      setData(response.data)
    } catch (err) {
      const apiError = createApiError(err)
      setError(apiError.message)
      console.error("API fetch error:", err)
    } finally {
      setLoading(false)
    }
  }, dependencies) // Only depend on external dependencies, not fetchData itself

  const retry = useCallback(async () => {
    await fetchData()
  }, [fetchData])

  useEffect(() => {
    fetchData()
  }, dependencies) // Remove fetchData from dependencies to prevent infinite loop

  return { data, loading, error, refetch: fetchData, retry }
}

export function useInventory() {
  return useApiHook(() => InventoryService.getProducts(), [] as Product[], [])
}

export function useSales() {
  return useApiHook(() => SalesService.getSales(), [] as Sale[], [])
}

export function useCustomers() {
  return useApiHook(() => CustomerService.getCustomers(), [] as Customer[], [])
}

export function useExchangeRates() {
  const [current, setCurrent] = useState<ExchangeRate | null>(null)

  const apiState = useApiHook(
    async () => {
      const response = await ExchangeRateService.getExchangeRates()
      setCurrent(response.data[0] || null)
      return response
    },
    [] as ExchangeRate[],
    [],
  )

  return { ...apiState, current }
}

export function useLowStockProducts() {
  return useApiHook(() => InventoryService.getLowStockProducts(), [] as Product[], [])
}

export function useDailySales(date: string) {
  return useApiHook(() => SalesService.getDailySalesReport(date), [] as Sale[], [date])
}

export function useFormSubmission<T = unknown>(): FormSubmissionState<T> {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const submit = useCallback(async (apiCall: () => Promise<T>): Promise<T | null> => {
    try {
      setLoading(true)
      setError(null)
      setSuccess(false)

      const result = await apiCall()
      setSuccess(true)
      return result
    } catch (err) {
      const apiError = createApiError(err)
      setError(apiError.message)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const reset = useCallback(() => {
    setLoading(false)
    setError(null)
    setSuccess(false)
  }, [])

  return { submit, loading, error, success, reset }
}

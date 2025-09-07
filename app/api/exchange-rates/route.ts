import { NextResponse } from "next/server"

// Mock exchange rates data
const mockExchangeRates = [
  {
    fecha: "2024-01-15",
    usd_to_ves: 36.5,
    eur_to_ves: 39.8,
    actualizado_por: "Sistema",
  },
  {
    fecha: "2024-01-14",
    usd_to_ves: 36.25,
    eur_to_ves: 39.55,
    actualizado_por: "Admin",
  },
  {
    fecha: "2024-01-13",
    usd_to_ves: 36.1,
    eur_to_ves: 39.3,
    actualizado_por: "Sistema",
  },
]

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 200))

  return NextResponse.json({
    success: true,
    data: mockExchangeRates,
    current: mockExchangeRates[0],
  })
}

export async function POST(request: Request) {
  const body = await request.json()

  await new Promise((resolve) => setTimeout(resolve, 300))

  const newRate = {
    fecha: new Date().toISOString().split("T")[0],
    ...body,
    actualizado_por: "Admin",
  }

  mockExchangeRates.unshift(newRate)

  return NextResponse.json({
    success: true,
    data: newRate,
    message: "Tasa de cambio actualizada",
  })
}

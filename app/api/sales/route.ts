import { NextResponse } from "next/server"

// Mock data for sales
const mockSales = [
  {
    id: "F-001234",
    cliente: "Empresa ABC",
    monto_total: 125000,
    divisa: "VES",
    fecha: "2024-01-15",
    estado: "Pagada",
    tipo_pago: "contado",
    vendedor: "Juan Pérez",
    items: [
      { producto: "Papel Bond A4", cantidad: 10, precio_unitario: 18.0 },
      { producto: "Bolígrafos Azules", cantidad: 50, precio_unitario: 1.25 },
    ],
  },
  {
    id: "F-001235",
    cliente: "Colegio XYZ",
    monto_total: 89500,
    divisa: "VES",
    fecha: "2024-01-15",
    estado: "Pendiente",
    tipo_pago: "credito",
    vendedor: "María González",
    items: [{ producto: "Carpetas Manila", cantidad: 25, precio_unitario: 3.5 }],
  },
  {
    id: "F-001236",
    cliente: "Oficina 123",
    monto_total: 67800,
    divisa: "VES",
    fecha: "2024-01-14",
    estado: "Pagada",
    tipo_pago: "contado",
    vendedor: "Carlos Rodríguez",
    items: [{ producto: "Papel Bond A4", cantidad: 5, precio_unitario: 18.0 }],
  },
]

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 400))

  return NextResponse.json({
    success: true,
    data: mockSales,
    total: mockSales.length,
  })
}

export async function POST(request: Request) {
  const body = await request.json()

  await new Promise((resolve) => setTimeout(resolve, 600))

  const newSale = {
    id: `F-${String(mockSales.length + 1001).padStart(6, "0")}`,
    ...body,
    fecha: new Date().toISOString().split("T")[0],
  }

  mockSales.push(newSale)

  return NextResponse.json({
    success: true,
    data: newSale,
    message: "Venta registrada exitosamente",
  })
}

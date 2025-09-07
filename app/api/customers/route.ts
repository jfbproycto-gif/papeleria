import { NextResponse } from "next/server"

// Mock customers data
const mockCustomers = [
  {
    id: 1,
    nombre_cliente: "Empresa ABC",
    rif: "J-12345678-9",
    direccion: "Av. Principal, Caracas",
    telefono: "0212-1234567",
    email: "contacto@empresaabc.com",
    limite_credito: 500000,
    terminos_credito: 30,
    saldo_actual: 125000,
    estado: "activo",
  },
  {
    id: 2,
    nombre_cliente: "Colegio XYZ",
    rif: "J-98765432-1",
    direccion: "Calle Secundaria, Valencia",
    telefono: "0241-9876543",
    email: "admin@colegioxyz.edu.ve",
    limite_credito: 300000,
    terminos_credito: 45,
    saldo_actual: 89500,
    estado: "activo",
  },
]

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 350))

  return NextResponse.json({
    success: true,
    data: mockCustomers,
    total: mockCustomers.length,
  })
}

export async function POST(request: Request) {
  const body = await request.json()

  await new Promise((resolve) => setTimeout(resolve, 400))

  const newCustomer = {
    id: mockCustomers.length + 1,
    ...body,
    saldo_actual: 0,
    estado: "activo",
  }

  mockCustomers.push(newCustomer)

  return NextResponse.json({
    success: true,
    data: newCustomer,
    message: "Cliente registrado exitosamente",
  })
}

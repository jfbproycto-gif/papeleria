import { NextResponse } from "next/server";

//data para pruebas de invetario
const mockInventory = [
  {
    id: 1,
    nombre_producto: "Papel Bond A4",
    descripcion: "Papel bond blanco tamaño carta",
    marca: "Xerox",
    categoria: "Papel",
    subcategoria: "Bond",
    stock_actual: 5,
    stock_minimo: 20,
    precio_compra: 12.5,
    precio_venta: 18.0,
    unidades_por_bulto: 500,
    peso: 2.5,
    volumen: 0.05,
    ubicacion_fisica: "A1-B2",
    fecha_actualizacion: "2024-01-15",
  },
  {
    id: 2,
    nombre_producto: "Bolígrafos Azules",
    descripcion: "Bolígrafos de tinta azul punta fina",
    marca: "BIC",
    categoria: "Escritura",
    subcategoria: "Bolígrafos",
    stock_actual: 12,
    stock_minimo: 50,
    precio_compra: 0.75,
    precio_venta: 1.25,
    unidades_por_bulto: 12,
    peso: 0.01,
    volumen: 0.001,
    ubicacion_fisica: "B2-C1",
    fecha_actualizacion: "2024-01-14",
  },
  {
    id: 3,
    nombre_producto: "Carpetas Manila",
    descripcion: "Carpetas manila tamaño oficio",
    marca: "Norma",
    categoria: "Archivo",
    subcategoria: "Carpetas",
    stock_actual: 8,
    stock_minimo: 25,
    precio_compra: 2.0,
    precio_venta: 3.5,
    unidades_por_bulto: 25,
    peso: 0.05,
    volumen: 0.002,
    ubicacion_fisica: "C1-D2",
    fecha_actualizacion: "2024-01-13",
  },
  {
    id: 4,
    nombre_producto: "mesas",
    descripcion: "Carpetas manila tamaño oficio",
    marca: "Norma",
    categoria: "Archivo",
    subcategoria: "Carpetas",
    stock_actual: 8,
    stock_minimo: 25,
    precio_compra: 2.0,
    precio_venta: 3.5,
    unidades_por_bulto: 25,
    peso: 0.05,
    volumen: 0.002,
    ubicacion_fisica: "C1-D2",
    fecha_actualizacion: "2024-01-13",
  },
];

export async function GET() {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  return NextResponse.json({
    success: true,
    data: mockInventory,
    total: mockInventory.length,
  });
}

export async function POST(request: Request) {
  const body = await request.json();

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  const newProduct = {
    id: mockInventory.length + 1,
    ...body,
    fecha_actualizacion: new Date().toISOString().split("T")[0],
  };

  mockInventory.push(newProduct);

  return NextResponse.json({
    success: true,
    data: newProduct,
    message: "Producto agregado exitosamente",
  });
}

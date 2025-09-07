export interface Product {
  id: number
  nombre_producto: string
  descripcion: string
  marca: string
  categoria: string
  subcategoria: string
  stock_actual: number
  stock_minimo: number
  precio_compra: number
  precio_venta: number
  unidades_por_bulto?: number
  peso?: number
  volumen?: number
  ubicacion_fisica: string
  fecha_actualizacion: string
}

export interface Sale {
  id: string
  cliente: string
  monto_total: number
  divisa: "VES" | "USD" | "EUR"
  fecha: string
  estado: "Pagada" | "Pendiente" | "Cancelada"
  tipo_pago: "contado" | "credito"
  vendedor: string
  items: SaleItem[]
}

export interface SaleItem {
  producto: string
  cantidad: number
  precio_unitario: number
}

export interface Customer {
  id: number
  nombre_cliente: string
  rif: string
  direccion: string
  telefono: string
  email: string
  limite_credito: number
  terminos_credito: number
  saldo_actual: number
  estado: "activo" | "inactivo"
}

export interface ExchangeRate {
  fecha: string
  usd_to_ves: number
  eur_to_ves: number
  actualizado_por: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  total?: number
}

export interface ApiError {
  message: string
  status?: number
  code?: string
}

export interface User {
  id: string
  username: string
  email: string
  fullName: string
  role: "admin" | "vendedor" | "supervisor"
  status: "active" | "inactive"
  createdAt: string
  lastLogin?: string
}

export interface Purchase {
  id: string
  proveedor: string
  fecha: string
  estado: "pendiente" | "recibida" | "cancelada"
  monto_total: number
  divisa: "VES" | "USD" | "EUR"
  items: PurchaseItem[]
  usuario: string
}

export interface PurchaseItem {
  producto: string
  cantidad: number
  precio_unitario: number
}

export interface AccountReceivable {
  id: string
  id_factura: string
  cliente: string
  monto_adeudado: number
  fecha_vencimiento: string
  dias_vencido: number
  estado: "pendiente" | "pagada" | "vencida"
}

export interface DashboardStats {
  ventasDelDia: number
  productosEnStock: number
  facturasPendientes: number
  clientesActivos: number
}

export interface FormSubmissionState<T = unknown> {
  loading: boolean
  error: string | null
  success: boolean
  submit: (apiCall: () => Promise<T>) => Promise<T | null>
  reset: () => void
}

export interface UseApiState<T> {
  data: T
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
  retry: () => Promise<void>
}

export type Currency = "VES" | "USD" | "EUR"
export type UserRole = "admin" | "vendedor" | "supervisor"
export type ProductCategory = "Papel" | "Escritura" | "Archivo" | "Oficina" | "Escolar"

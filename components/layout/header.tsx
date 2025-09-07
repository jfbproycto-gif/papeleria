"use client";

import { Badge } from "@/components/ui/badge";
import { useExchangeRates } from "@/hooks/use-api";

const modules = [
  { id: "dashboard", name: "Dashboard" },
  { id: "inventory", name: "Inventario" },
  { id: "pricing", name: "Precios y Cotización" },
  { id: "sales", name: "Ventas y Facturación" },
  { id: "purchases", name: "Compras" },
  { id: "accounts", name: "Cuentas por Cobrar" },
  { id: "users", name: "Usuarios" },
  { id: "reports", name: "Reportes" },
];

interface HeaderProps {
  activeModule: string;
  user: any;
}

export default function Header({ activeModule, user }: HeaderProps) {
  const { current } = useExchangeRates();

  return (
    <header className="bg-card border-b border-border p-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-geist font-semibold text-card-foreground">
            {modules.find((m) => m.id === activeModule)?.name || "Dashboard"}
          </h2>
          <p className="text-muted-foreground font-manrope">
            Sistema integral de gestión para papelería
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-manrope text-muted-foreground">
              Tasa del día
            </p>
            <p className="font-geist font-semibold">
              1 USD = {current?.usd_to_ves || "150"} Bs
            </p>
          </div>
          <Badge variant="secondary" className="font-manrope">
            {user.fullName}
          </Badge>
        </div>
      </div>
    </header>
  );
}

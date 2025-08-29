"use client"

import { Button } from "@/components/ui/button"
import { Home, MapPin, Wheat, Package, TrendingUp, ShoppingCart, Tractor, FileText, User } from "lucide-react"

interface NavigationProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  user?: any
  onLogout?: () => void
}

export default function Navigation({ activeTab, setActiveTab, user, onLogout }: NavigationProps) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "fields", label: "Campos", icon: MapPin },
    { id: "activities", label: "Actividades", icon: Wheat },
    { id: "inventory", label: "Inventario", icon: Package },
    { id: "sales", label: "Ventas", icon: TrendingUp },
    { id: "purchases", label: "Compras", icon: ShoppingCart },
    { id: "machinery", label: "Maquinaria", icon: Tractor },
    { id: "reports", label: "Reportes", icon: FileText },
  ]

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Wheat className="h-8 w-8 text-green-600" />
              <span className="text-xl font-bold text-gray-900">AgroGest</span>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={activeTab === item.id ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab(item.id)}
                className="flex items-center space-x-2"
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Button>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            {user && (
              <div className="hidden md:flex items-center space-x-2 mr-4">
                <div className="text-right">
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.role}</p>
                </div>
              </div>
            )}
            <Button variant="ghost" size="sm">
              <User className="h-4 w-4" />
            </Button>
            {onLogout && (
              <Button variant="ghost" size="sm" onClick={onLogout}>
                Salir
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <div className="grid grid-cols-4 gap-2">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={activeTab === item.id ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab(item.id)}
                className="flex flex-col items-center space-y-1 h-auto py-2"
              >
                <item.icon className="h-4 w-4" />
                <span className="text-xs">{item.label}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

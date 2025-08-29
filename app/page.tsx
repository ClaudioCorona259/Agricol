"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Tractor,
  Wheat,
  Package,
  TrendingUp,
  Calendar,
  AlertTriangle,
  MapPin,
  Sun,
  Cloud,
  CloudRain,
} from "lucide-react"
import Navigation from "@/components/navigation"
import ActivitiesManagement from "@/components/activities-management"
import InventoryManagement from "@/components/inventory-management"
import SalesManagement from "@/components/sales-management"
import PurchasesManagement from "@/components/purchases-management"
import MachineryManagement from "@/components/machinery-management"
import ReportsManagement from "@/components/reports-management"
import LoginPage from "@/components/login-page"
import FieldsManagement from "@/components/fields-management"

export default function AgriculturalManagementSystem() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  const dashboardStats = [
    {
      title: "Lotes Activos",
      value: "24",
      description: "Hectáreas en producción: 1,250",
      icon: MapPin,
      color: "text-green-600",
    },
    {
      title: "Actividades Pendientes",
      value: "8",
      description: "Fumigación y fertilización",
      icon: Calendar,
      color: "text-orange-600",
    },
    {
      title: "Stock Crítico",
      value: "3",
      description: "Insumos por debajo del mínimo",
      icon: AlertTriangle,
      color: "text-red-600",
    },
    {
      title: "Contratos Activos",
      value: "12",
      description: "Ventas programadas",
      icon: TrendingUp,
      color: "text-blue-600",
    },
  ]

  const weatherData = {
    current: {
      temp: "22°C",
      condition: "Parcialmente nublado",
      humidity: "65%",
      precipitation: "10%",
    },
    forecast: [
      { day: "Hoy", icon: Cloud, temp: "22°C", rain: "10%" },
      { day: "Mañana", icon: Sun, temp: "25°C", rain: "0%" },
      { day: "Miércoles", icon: CloudRain, temp: "18°C", rain: "80%" },
      { day: "Jueves", icon: Sun, temp: "24°C", rain: "5%" },
    ],
  }

  const recentActivities = [
    {
      id: 1,
      type: "Fumigación",
      lote: "Lote A-12",
      date: "2024-01-15",
      status: "Completada",
      worker: "Juan Pérez",
    },
    {
      id: 2,
      type: "Fertilización",
      lote: "Lote B-08",
      date: "2024-01-14",
      status: "En progreso",
      worker: "María García",
    },
    {
      id: 3,
      type: "Siembra",
      lote: "Lote C-15",
      date: "2024-01-13",
      status: "Completada",
      worker: "Carlos López",
    },
  ]

  const lowStockItems = [
    { name: "Glifosato", current: 25, minimum: 50, unit: "L" },
    { name: "Urea", current: 180, minimum: 200, unit: "kg" },
    { name: "Semilla Soja", current: 45, minimum: 100, unit: "kg" },
  ]

  if (!isAuthenticated) {
    return <LoginPage onLogin={setIsAuthenticated} setUser={setUser} />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onLogout={() => setIsAuthenticated(false)}
      />

      <main className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsContent value="dashboard" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Dashboard Agrícola</h1>
                <p className="text-gray-600">Resumen general de la gestión agrícola</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Última actualización</p>
                <p className="font-semibold">15 Enero 2024, 14:30</p>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {dashboardStats.map((stat, index) => (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">{stat.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Weather Widget */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sun className="h-5 w-5" />
                    Pronóstico del Tiempo
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold">{weatherData.current.temp}</div>
                    <p className="text-sm text-gray-600">{weatherData.current.condition}</p>
                    <div className="flex justify-between mt-2 text-sm">
                      <span>Humedad: {weatherData.current.humidity}</span>
                      <span>Lluvia: {weatherData.current.precipitation}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {weatherData.forecast.map((day, index) => (
                      <div key={index} className="text-center p-2 bg-gray-50 rounded">
                        <p className="text-xs font-medium">{day.day}</p>
                        <day.icon className="h-4 w-4 mx-auto my-1" />
                        <p className="text-xs">{day.temp}</p>
                        <p className="text-xs text-blue-600">{day.rain}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle>Actividades Recientes</CardTitle>
                  <CardDescription>Últimas tareas realizadas</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div>
                          <p className="font-medium text-sm">{activity.type}</p>
                          <p className="text-xs text-gray-600">
                            {activity.lote} - {activity.worker}
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge variant={activity.status === "Completada" ? "default" : "secondary"}>
                            {activity.status}
                          </Badge>
                          <p className="text-xs text-gray-500 mt-1">{activity.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Low Stock Alert */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-orange-500" />
                    Stock Crítico
                  </CardTitle>
                  <CardDescription>Insumos que requieren reposición</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {lowStockItems.map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{item.name}</span>
                          <span>
                            {item.current}/{item.minimum} {item.unit}
                          </span>
                        </div>
                        <Progress value={(item.current / item.minimum) * 100} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Acciones Rápidas</CardTitle>
                <CardDescription>Tareas frecuentes del sistema</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button
                    variant="outline"
                    className="h-20 flex-col gap-2 bg-transparent"
                    onClick={() => setActiveTab("activities")}
                  >
                    <Wheat className="h-6 w-6" />
                    Nueva Actividad
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex-col gap-2 bg-transparent"
                    onClick={() => setActiveTab("inventory")}
                  >
                    <Package className="h-6 w-6" />
                    Actualizar Stock
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex-col gap-2 bg-transparent"
                    onClick={() => setActiveTab("sales")}
                  >
                    <TrendingUp className="h-6 w-6" />
                    Nuevo Contrato
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex-col gap-2 bg-transparent"
                    onClick={() => setActiveTab("machinery")}
                  >
                    <Tractor className="h-6 w-6" />
                    Mantenimiento
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fields">
            <FieldsManagement />
          </TabsContent>

          <TabsContent value="activities">
            <ActivitiesManagement />
          </TabsContent>

          <TabsContent value="inventory">
            <InventoryManagement />
          </TabsContent>

          <TabsContent value="sales">
            <SalesManagement />
          </TabsContent>

          <TabsContent value="purchases">
            <PurchasesManagement />
          </TabsContent>

          <TabsContent value="machinery">
            <MachineryManagement />
          </TabsContent>

          <TabsContent value="reports">
            <ReportsManagement />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

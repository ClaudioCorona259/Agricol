"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Plus, CalendarIcon, SprayCanIcon as Spray, Wheat, Scissors, User } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

export default function ActivitiesManagement() {
  const [activities, setActivities] = useState([
    {
      id: 1,
      type: "Fumigación",
      lote: "Lote A-12",
      date: "2024-01-15",
      status: "Completada",
      worker: "Juan Pérez",
      product: "Glifosato",
      quantity: "2.5 L/ha",
      cost: 15000,
    },
    {
      id: 2,
      type: "Fertilización",
      lote: "Lote B-08",
      date: "2024-01-14",
      status: "En progreso",
      worker: "María García",
      product: "Urea",
      quantity: "150 kg/ha",
      cost: 25000,
    },
    {
      id: 3,
      type: "Siembra",
      lote: "Lote C-15",
      date: "2024-01-13",
      status: "Programada",
      worker: "Carlos López",
      product: "Semilla Soja",
      quantity: "80 kg/ha",
      cost: 45000,
    },
  ])

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState(new Date())

  const getActivityIcon = (type) => {
    switch (type) {
      case "Fumigación":
        return Spray
      case "Fertilización":
        return Wheat
      case "Siembra":
        return Wheat
      case "Cosecha":
        return Scissors
      default:
        return Wheat
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Completada":
        return "bg-green-100 text-green-800"
      case "En progreso":
        return "bg-yellow-100 text-yellow-800"
      case "Programada":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Actividades</h1>
          <p className="text-gray-600">Planifica y registra las actividades agrícolas</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Nueva Actividad
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Nueva Actividad</DialogTitle>
              <DialogDescription>Registra una nueva actividad agrícola</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="type">Tipo de Actividad</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fumigacion">Fumigación</SelectItem>
                    <SelectItem value="fertilizacion">Fertilización</SelectItem>
                    <SelectItem value="siembra">Siembra</SelectItem>
                    <SelectItem value="cosecha">Cosecha</SelectItem>
                    <SelectItem value="preparacion">Preparación del suelo</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="lote">Lote</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar lote" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lote-a12">Lote A-12</SelectItem>
                    <SelectItem value="lote-b08">Lote B-08</SelectItem>
                    <SelectItem value="lote-c15">Lote C-15</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Fecha Programada</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selectedDate ? format(selectedDate, "PPP", { locale: es }) : "Seleccionar fecha"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label htmlFor="worker">Trabajador Asignado</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar trabajador" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="juan">Juan Pérez</SelectItem>
                    <SelectItem value="maria">María García</SelectItem>
                    <SelectItem value="carlos">Carlos López</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="product">Producto/Insumo</Label>
                <Input id="product" placeholder="Ej: Glifosato, Urea, etc." />
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity">Cantidad</Label>
                <Input id="quantity" placeholder="Ej: 2.5 L/ha" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cost">Costo Estimado</Label>
                <Input id="cost" type="number" placeholder="15000" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Observaciones</Label>
                <Textarea id="notes" placeholder="Notas adicionales..." />
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={() => setIsDialogOpen(false)}>Crear Actividad</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Activities List */}
      <div className="space-y-4">
        {activities.map((activity) => {
          const ActivityIcon = getActivityIcon(activity.type)
          return (
            <Card key={activity.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <ActivityIcon className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{activity.type}</h3>
                      <p className="text-gray-600">{activity.lote}</p>
                    </div>
                  </div>
                  <Badge className={getStatusColor(activity.status)}>{activity.status}</Badge>
                </div>

                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Fecha</p>
                    <p className="font-medium">{activity.date}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Trabajador</p>
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4 text-gray-400" />
                      <p className="font-medium">{activity.worker}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-500">Producto</p>
                    <p className="font-medium">{activity.product}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Cantidad</p>
                    <p className="font-medium">{activity.quantity}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="text-sm">
                    <span className="text-gray-500">Costo: </span>
                    <span className="font-semibold">${activity.cost.toLocaleString()}</span>
                  </div>
                  <div className="space-x-2">
                    <Button variant="outline" size="sm">
                      Editar
                    </Button>
                    {activity.status === "Programada" && <Button size="sm">Iniciar</Button>}
                    {activity.status === "En progreso" && <Button size="sm">Completar</Button>}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">
              {activities.filter((a) => a.status === "Completada").length}
            </div>
            <p className="text-sm text-gray-600">Completadas</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-yellow-600">
              {activities.filter((a) => a.status === "En progreso").length}
            </div>
            <p className="text-sm text-gray-600">En Progreso</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">
              {activities.filter((a) => a.status === "Programada").length}
            </div>
            <p className="text-sm text-gray-600">Programadas</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-gray-600">
              ${activities.reduce((sum, a) => sum + a.cost, 0).toLocaleString()}
            </div>
            <p className="text-sm text-gray-600">Costo Total</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

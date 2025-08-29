"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
import { Plus, Tractor, Wrench, Calendar, AlertTriangle, CheckCircle } from "lucide-react"

export default function MachineryManagement() {
  const [machinery, setMachinery] = useState([
    {
      id: 1,
      name: "Tractor John Deere 6120",
      type: "Tractor",
      model: "6120",
      brand: "John Deere",
      year: 2020,
      status: "Operativo",
      hoursWorked: 1250,
      lastMaintenance: "2024-01-05",
      nextMaintenance: "2024-02-05",
      location: "Campo Norte",
    },
    {
      id: 2,
      name: "Pulverizadora Apache",
      type: "Pulverizadora",
      model: "AS1200",
      brand: "Apache",
      year: 2019,
      status: "Mantenimiento",
      hoursWorked: 850,
      lastMaintenance: "2024-01-10",
      nextMaintenance: "2024-01-15",
      location: "Taller",
    },
    {
      id: 3,
      name: "Sembradora Gherardi",
      type: "Sembradora",
      model: "G400",
      brand: "Gherardi",
      year: 2021,
      status: "Disponible",
      hoursWorked: 320,
      lastMaintenance: "2023-12-20",
      nextMaintenance: "2024-01-20",
      location: "Galpón A",
    },
  ])

  const [maintenanceRecords, setMaintenanceRecords] = useState([
    {
      id: 1,
      machineryId: 1,
      type: "Preventivo",
      description: "Cambio de aceite y filtros",
      date: "2024-01-05",
      cost: 25000,
      technician: "Carlos Méndez",
      status: "Completado",
    },
    {
      id: 2,
      machineryId: 2,
      type: "Correctivo",
      description: "Reparación de bomba hidráulica",
      date: "2024-01-10",
      cost: 85000,
      technician: "Luis Rodríguez",
      status: "En progreso",
    },
  ])

  const [isMachineryDialogOpen, setIsMachineryDialogOpen] = useState(false)
  const [isMaintenanceDialogOpen, setIsMaintenanceDialogOpen] = useState(false)

  const getStatusColor = (status) => {
    switch (status) {
      case "Operativo":
        return "bg-green-100 text-green-800"
      case "Disponible":
        return "bg-blue-100 text-blue-800"
      case "Mantenimiento":
        return "bg-yellow-100 text-yellow-800"
      case "Fuera de servicio":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getMaintenanceTypeColor = (type) => {
    switch (type) {
      case "Preventivo":
        return "bg-blue-100 text-blue-800"
      case "Correctivo":
        return "bg-orange-100 text-orange-800"
      case "Emergencia":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Maquinaria</h1>
          <p className="text-gray-600">Administra maquinaria y mantenimientos</p>
        </div>
        <div className="flex space-x-2">
          <Dialog open={isMachineryDialogOpen} onOpenChange={setIsMachineryDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <Plus className="h-4 w-4" />
                Nueva Máquina
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Registrar Maquinaria</DialogTitle>
                <DialogDescription>Registra una nueva máquina en el inventario</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre/Identificación</Label>
                  <Input id="name" placeholder="Ej: Tractor John Deere 6120" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Tipo</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tractor">Tractor</SelectItem>
                      <SelectItem value="pulverizadora">Pulverizadora</SelectItem>
                      <SelectItem value="sembradora">Sembradora</SelectItem>
                      <SelectItem value="cosechadora">Cosechadora</SelectItem>
                      <SelectItem value="implemento">Implemento</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="brand">Marca</Label>
                    <Input id="brand" placeholder="John Deere" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="model">Modelo</Label>
                    <Input id="model" placeholder="6120" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="year">Año</Label>
                  <Input id="year" type="number" placeholder="2020" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Ubicación</Label>
                  <Input id="location" placeholder="Campo Norte, Galpón A, etc." />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsMachineryDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsMachineryDialogOpen(false)}>Registrar</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isMaintenanceDialogOpen} onOpenChange={setIsMaintenanceDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Nuevo Mantenimiento
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Registrar Mantenimiento</DialogTitle>
                <DialogDescription>Registra un nuevo mantenimiento</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="machinery">Maquinaria</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar máquina" />
                    </SelectTrigger>
                    <SelectContent>
                      {machinery.map((machine) => (
                        <SelectItem key={machine.id} value={machine.id.toString()}>
                          {machine.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Tipo de Mantenimiento</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="preventivo">Preventivo</SelectItem>
                      <SelectItem value="correctivo">Correctivo</SelectItem>
                      <SelectItem value="emergencia">Emergencia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Descripción</Label>
                  <Textarea id="description" placeholder="Descripción del mantenimiento..." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="technician">Técnico</Label>
                  <Input id="technician" placeholder="Nombre del técnico" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cost">Costo Estimado</Label>
                  <Input id="cost" type="number" placeholder="25000" />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsMaintenanceDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsMaintenanceDialogOpen(false)}>Registrar</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Machinery Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {machinery.map((machine) => (
          <Card key={machine.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Tractor className="h-5 w-5 text-blue-600" />
                  {machine.name}
                </CardTitle>
                <Badge className={getStatusColor(machine.status)}>{machine.status}</Badge>
              </div>
              <CardDescription>
                {machine.brand} {machine.model} ({machine.year})
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Horas Trabajadas</p>
                  <p className="font-semibold">{machine.hoursWorked}h</p>
                </div>
                <div>
                  <p className="text-gray-500">Ubicación</p>
                  <p className="font-semibold">{machine.location}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Último Mantenimiento</span>
                  <span className="font-medium">{machine.lastMaintenance}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Próximo Mantenimiento</span>
                  <div className="flex items-center gap-1">
                    {new Date(machine.nextMaintenance) < new Date() ? (
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                    ) : (
                      <Calendar className="h-4 w-4 text-gray-400" />
                    )}
                    <span
                      className={`font-medium ${new Date(machine.nextMaintenance) < new Date() ? "text-red-600" : ""}`}
                    >
                      {machine.nextMaintenance}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  <Wrench className="h-4 w-4 mr-1" />
                  Mantenimiento
                </Button>
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  Ver Historial
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Maintenance Records */}
      <Card>
        <CardHeader>
          <CardTitle>Historial de Mantenimientos</CardTitle>
          <CardDescription>Últimos mantenimientos realizados</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {maintenanceRecords.map((record) => {
              const machine = machinery.find((m) => m.id === record.machineryId)
              return (
                <div key={record.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Wrench className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{machine?.name}</h4>
                      <p className="text-sm text-gray-600">{record.description}</p>
                      <div className="flex items-center space-x-4 mt-1">
                        <Badge className={getMaintenanceTypeColor(record.type)}>{record.type}</Badge>
                        <span className="text-xs text-gray-500">
                          {record.technician} - {record.date}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">${record.cost.toLocaleString()}</div>
                    <Badge
                      className={
                        record.status === "Completado" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                      }
                    >
                      {record.status === "Completado" ? (
                        <CheckCircle className="h-3 w-3 mr-1" />
                      ) : (
                        <Wrench className="h-3 w-3 mr-1" />
                      )}
                      {record.status}
                    </Badge>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">
              {machinery.filter((m) => m.status === "Operativo").length}
            </div>
            <p className="text-sm text-gray-600">Operativas</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-yellow-600">
              {machinery.filter((m) => m.status === "Mantenimiento").length}
            </div>
            <p className="text-sm text-gray-600">En Mantenimiento</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">
              {machinery.filter((m) => new Date(m.nextMaintenance) < new Date()).length}
            </div>
            <p className="text-sm text-gray-600">Mantenimiento Vencido</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-gray-600">
              ${maintenanceRecords.reduce((sum, r) => sum + r.cost, 0).toLocaleString()}
            </div>
            <p className="text-sm text-gray-600">Costo Mantenimientos</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

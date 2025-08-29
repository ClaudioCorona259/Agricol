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
import { Plus, Edit, MapPin, Calendar, Wheat } from "lucide-react"

export default function LotsManagement() {
  const [lots, setLots] = useState([
    {
      id: 1,
      name: "Lote A-12",
      hectares: 25.5,
      location: "Campo Norte",
      currentCrop: "Soja",
      status: "En producción",
      lastActivity: "2024-01-10",
      soilType: "Franco arcilloso",
    },
    {
      id: 2,
      name: "Lote B-08",
      hectares: 18.2,
      location: "Campo Sur",
      currentCrop: "Maíz",
      status: "En preparación",
      lastActivity: "2024-01-08",
      soilType: "Franco arenoso",
    },
    {
      id: 3,
      name: "Lote C-15",
      hectares: 32.0,
      location: "Campo Este",
      currentCrop: "Trigo",
      status: "Cosechado",
      lastActivity: "2024-01-05",
      soilType: "Arcilloso",
    },
  ])

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingLot, setEditingLot] = useState(null)

  const handleAddLot = () => {
    setEditingLot(null)
    setIsDialogOpen(true)
  }

  const handleEditLot = (lot) => {
    setEditingLot(lot)
    setIsDialogOpen(true)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "En producción":
        return "bg-green-100 text-green-800"
      case "En preparación":
        return "bg-yellow-100 text-yellow-800"
      case "Cosechado":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Lotes</h1>
          <p className="text-gray-600">Administra los lotes y campos de producción</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAddLot} className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Nuevo Lote
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{editingLot ? "Editar Lote" : "Nuevo Lote"}</DialogTitle>
              <DialogDescription>
                {editingLot ? "Modifica los datos del lote" : "Registra un nuevo lote de producción"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre del Lote</Label>
                <Input id="name" placeholder="Ej: Lote A-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hectares">Hectáreas</Label>
                <Input id="hectares" type="number" placeholder="25.5" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Ubicación</Label>
                <Input id="location" placeholder="Campo Norte" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="soilType">Tipo de Suelo</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="franco">Franco</SelectItem>
                    <SelectItem value="arcilloso">Arcilloso</SelectItem>
                    <SelectItem value="arenoso">Arenoso</SelectItem>
                    <SelectItem value="franco-arcilloso">Franco arcilloso</SelectItem>
                    <SelectItem value="franco-arenoso">Franco arenoso</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Observaciones</Label>
                <Textarea id="notes" placeholder="Notas adicionales..." />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={() => setIsDialogOpen(false)}>{editingLot ? "Actualizar" : "Crear"}</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lots.map((lot) => (
          <Card key={lot.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-green-600" />
                  {lot.name}
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => handleEditLot(lot)}>
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
              <CardDescription>{lot.location}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Hectáreas</p>
                  <p className="font-semibold">{lot.hectares} ha</p>
                </div>
                <div>
                  <p className="text-gray-500">Tipo de Suelo</p>
                  <p className="font-semibold">{lot.soilType}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Cultivo Actual</span>
                  <div className="flex items-center gap-1">
                    <Wheat className="h-4 w-4 text-amber-600" />
                    <span className="font-medium">{lot.currentCrop}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Estado</span>
                  <Badge className={getStatusColor(lot.status)}>{lot.status}</Badge>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Última Actividad</span>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{lot.lastActivity}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t">
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Ver Historial
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">
              {lots.reduce((sum, lot) => sum + lot.hectares, 0).toFixed(1)}
            </div>
            <p className="text-sm text-gray-600">Total Hectáreas</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">
              {lots.filter((lot) => lot.status === "En producción").length}
            </div>
            <p className="text-sm text-gray-600">En Producción</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-yellow-600">
              {lots.filter((lot) => lot.status === "En preparación").length}
            </div>
            <p className="text-sm text-gray-600">En Preparación</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-gray-600">
              {lots.filter((lot) => lot.status === "Cosechado").length}
            </div>
            <p className="text-sm text-gray-600">Cosechados</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

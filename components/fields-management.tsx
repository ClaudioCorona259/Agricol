"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Edit, MapPin, Calendar, Wheat, BarChart3, TrendingUp } from "lucide-react"

export default function FieldsManagement() {
  const [fields, setFields] = useState([
    {
      id: 1,
      name: "Campo Norte",
      location: "Ruta 9 Km 45",
      totalHectares: 125.5,
      owner: "Juan Pérez",
      lots: [
        {
          id: 1,
          name: "Lote A-12",
          hectares: 25.5,
          currentCrop: "Soja",
          status: "En producción",
          lastActivity: "2024-01-10",
          soilType: "Franco arcilloso",
          yield: 3.2,
          plantingDate: "2023-11-15",
        },
        {
          id: 2,
          name: "Lote A-13",
          hectares: 18.2,
          currentCrop: "Maíz",
          status: "En preparación",
          lastActivity: "2024-01-08",
          soilType: "Franco arenoso",
          yield: 0,
          plantingDate: null,
        },
        {
          id: 3,
          name: "Lote A-14",
          hectares: 32.0,
          currentCrop: "Trigo",
          status: "Cosechado",
          lastActivity: "2024-01-05",
          soilType: "Arcilloso",
          yield: 2.8,
          plantingDate: "2023-06-20",
        },
      ],
    },
    {
      id: 2,
      name: "Campo Sur",
      location: "Ruta 33 Km 12",
      totalHectares: 89.3,
      owner: "María García",
      lots: [
        {
          id: 4,
          name: "Lote B-08",
          hectares: 45.0,
          currentCrop: "Soja",
          status: "En producción",
          lastActivity: "2024-01-12",
          soilType: "Franco",
          yield: 3.5,
          plantingDate: "2023-11-20",
        },
        {
          id: 5,
          name: "Lote B-09",
          hectares: 44.3,
          currentCrop: "Girasol",
          status: "Floración",
          lastActivity: "2024-01-09",
          soilType: "Franco arcilloso",
          yield: 0,
          plantingDate: "2023-12-01",
        },
      ],
    },
    {
      id: 3,
      name: "Campo Este",
      location: "Camino Rural S/N",
      totalHectares: 156.8,
      owner: "Carlos López",
      lots: [
        {
          id: 6,
          name: "Lote C-15",
          hectares: 52.3,
          currentCrop: "Maíz",
          status: "Siembra",
          lastActivity: "2024-01-14",
          soilType: "Franco arenoso",
          yield: 0,
          plantingDate: "2024-01-10",
        },
        {
          id: 7,
          name: "Lote C-16",
          hectares: 48.5,
          currentCrop: "Soja",
          status: "En producción",
          lastActivity: "2024-01-11",
          soilType: "Franco",
          yield: 3.1,
          plantingDate: "2023-11-18",
        },
        {
          id: 8,
          name: "Lote C-17",
          hectares: 56.0,
          currentCrop: "Trigo",
          status: "Cosechado",
          lastActivity: "2024-01-03",
          soilType: "Arcilloso",
          yield: 3.0,
          plantingDate: "2023-06-15",
        },
      ],
    },
  ])

  const [selectedField, setSelectedField] = useState(fields[0])
  const [isFieldDialogOpen, setIsFieldDialogOpen] = useState(false)
  const [isLotDialogOpen, setIsLotDialogOpen] = useState(false)
  const [editingField, setEditingField] = useState(null)

  const getStatusColor = (status) => {
    switch (status) {
      case "En producción":
        return "bg-green-100 text-green-800"
      case "En preparación":
        return "bg-yellow-100 text-yellow-800"
      case "Cosechado":
        return "bg-blue-100 text-blue-800"
      case "Siembra":
        return "bg-purple-100 text-purple-800"
      case "Floración":
        return "bg-pink-100 text-pink-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const calculateFieldStats = (field) => {
    const totalLots = field.lots.length
    const activeLots = field.lots.filter((lot) => lot.status === "En producción").length
    const averageYield = field.lots.reduce((sum, lot) => sum + lot.yield, 0) / totalLots
    const totalProduction = field.lots.reduce((sum, lot) => sum + lot.yield * lot.hectares, 0)

    return {
      totalLots,
      activeLots,
      averageYield: averageYield.toFixed(2),
      totalProduction: totalProduction.toFixed(1),
    }
  }

  const handleAddField = () => {
    setEditingField(null)
    setIsFieldDialogOpen(true)
  }

  const handleEditField = (field) => {
    setEditingField(field)
    setIsFieldDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Campos</h1>
          <p className="text-gray-600">Administra los campos y sus lotes de producción</p>
        </div>
        <div className="flex space-x-2">
          <Dialog open={isFieldDialogOpen} onOpenChange={setIsFieldDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" onClick={handleAddField} className="flex items-center gap-2 bg-transparent">
                <Plus className="h-4 w-4" />
                Nuevo Campo
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>{editingField ? "Editar Campo" : "Nuevo Campo"}</DialogTitle>
                <DialogDescription>
                  {editingField ? "Modifica los datos del campo" : "Registra un nuevo campo de producción"}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fieldName">Nombre del Campo</Label>
                  <Input id="fieldName" placeholder="Ej: Campo Norte" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Ubicación</Label>
                  <Input id="location" placeholder="Ruta 9 Km 45" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="owner">Propietario</Label>
                  <Input id="owner" placeholder="Juan Pérez" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="totalHectares">Hectáreas Totales</Label>
                  <Input id="totalHectares" type="number" placeholder="125.5" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Observaciones</Label>
                  <Textarea id="notes" placeholder="Notas adicionales..." />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsFieldDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsFieldDialogOpen(false)}>{editingField ? "Actualizar" : "Crear"}</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isLotDialogOpen} onOpenChange={setIsLotDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Nuevo Lote
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Nuevo Lote</DialogTitle>
                <DialogDescription>Registra un nuevo lote en {selectedField.name}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="lotName">Nombre del Lote</Label>
                  <Input id="lotName" placeholder="Ej: Lote A-15" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hectares">Hectáreas</Label>
                  <Input id="hectares" type="number" placeholder="25.5" />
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
                  <Label htmlFor="currentCrop">Cultivo Actual</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar cultivo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="soja">Soja</SelectItem>
                      <SelectItem value="maiz">Maíz</SelectItem>
                      <SelectItem value="trigo">Trigo</SelectItem>
                      <SelectItem value="girasol">Girasol</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsLotDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsLotDialogOpen(false)}>Crear Lote</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lista de Campos */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Campos Registrados</CardTitle>
              <CardDescription>Selecciona un campo para ver sus lotes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {fields.map((field) => {
                const stats = calculateFieldStats(field)
                return (
                  <div
                    key={field.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                      selectedField.id === field.id ? "bg-blue-50 border-blue-200" : "bg-gray-50 hover:bg-gray-100"
                    }`}
                    onClick={() => setSelectedField(field)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{field.name}</h3>
                      <Button variant="ghost" size="sm" onClick={() => handleEditField(field)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{field.location}</p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-gray-500">Hectáreas:</span>
                        <span className="font-medium ml-1">{field.totalHectares}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Lotes:</span>
                        <span className="font-medium ml-1">{stats.totalLots}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Activos:</span>
                        <span className="font-medium ml-1">{stats.activeLots}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Rend. Prom:</span>
                        <span className="font-medium ml-1">{stats.averageYield} tn/ha</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </div>

        {/* Detalles del Campo Seleccionado */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="lots" className="w-full">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold">{selectedField.name}</h2>
                <p className="text-gray-600">{selectedField.location}</p>
              </div>
              <TabsList>
                <TabsTrigger value="lots">Lotes</TabsTrigger>
                <TabsTrigger value="stats">Estadísticas</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="lots" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedField.lots.map((lot) => (
                  <Card key={lot.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-green-600" />
                          {lot.name}
                        </CardTitle>
                        <Badge className={getStatusColor(lot.status)}>{lot.status}</Badge>
                      </div>
                      <CardDescription>{lot.hectares} hectáreas</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <p className="text-gray-500">Cultivo</p>
                          <div className="flex items-center gap-1">
                            <Wheat className="h-4 w-4 text-amber-600" />
                            <span className="font-medium">{lot.currentCrop}</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-gray-500">Tipo de Suelo</p>
                          <p className="font-medium">{lot.soilType}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Rendimiento</p>
                          <p className="font-medium">{lot.yield > 0 ? `${lot.yield} tn/ha` : "N/A"}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Última Actividad</p>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <span className="text-sm">{lot.lastActivity}</span>
                          </div>
                        </div>
                      </div>

                      {lot.plantingDate && (
                        <div className="text-sm">
                          <p className="text-gray-500">Fecha de Siembra</p>
                          <p className="font-medium">{lot.plantingDate}</p>
                        </div>
                      )}

                      <div className="pt-2 border-t">
                        <Button variant="outline" size="sm" className="w-full bg-transparent">
                          Ver Historial
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="stats" className="space-y-6">
              {(() => {
                const stats = calculateFieldStats(selectedField)
                return (
                  <>
                    {/* Resumen General */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <Card>
                        <CardContent className="p-4 text-center">
                          <div className="text-2xl font-bold text-blue-600">{selectedField.totalHectares}</div>
                          <p className="text-sm text-gray-600">Hectáreas Totales</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <div className="text-2xl font-bold text-green-600">{stats.totalLots}</div>
                          <p className="text-sm text-gray-600">Total Lotes</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <div className="text-2xl font-bold text-yellow-600">{stats.activeLots}</div>
                          <p className="text-sm text-gray-600">Lotes Activos</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <div className="text-2xl font-bold text-purple-600">{stats.averageYield}</div>
                          <p className="text-sm text-gray-600">Rend. Promedio (tn/ha)</p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Distribución por Estado */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <BarChart3 className="h-5 w-5" />
                          Distribución por Estado
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {Object.entries(
                            selectedField.lots.reduce((acc, lot) => {
                              acc[lot.status] = (acc[lot.status] || 0) + 1
                              return acc
                            }, {}),
                          ).map(([status, count]) => {
                            const percentage = ((count as number) / selectedField.lots.length) * 100
                            return (
                              <div key={status} className="space-y-1">
                                <div className="flex justify-between text-sm">
                                  <span>{status}</span>
                                  <span>
                                    {count} lotes ({percentage.toFixed(1)}%)
                                  </span>
                                </div>
                                <Progress value={percentage} className="h-2" />
                              </div>
                            )
                          })}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Rendimientos por Lote */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <TrendingUp className="h-5 w-5" />
                          Rendimientos por Lote
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {selectedField.lots
                            .filter((lot) => lot.yield > 0)
                            .sort((a, b) => b.yield - a.yield)
                            .map((lot) => (
                              <div key={lot.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                                <div>
                                  <p className="font-medium">{lot.name}</p>
                                  <p className="text-sm text-gray-600">
                                    {lot.currentCrop} - {lot.hectares} ha
                                  </p>
                                </div>
                                <div className="text-right">
                                  <p className="font-bold text-green-600">{lot.yield} tn/ha</p>
                                  <p className="text-sm text-gray-500">
                                    {(lot.yield * lot.hectares).toFixed(1)} tn total
                                  </p>
                                </div>
                              </div>
                            ))}
                        </div>
                      </CardContent>
                    </Card>
                  </>
                )
              })()}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

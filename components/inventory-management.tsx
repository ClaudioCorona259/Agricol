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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Package, AlertTriangle, Droplets, Wheat, Zap } from "lucide-react"

export default function InventoryManagement() {
  const [supplies, setSupplies] = useState([
    {
      id: 1,
      name: "Glifosato",
      category: "Herbicida",
      current: 25,
      minimum: 50,
      maximum: 200,
      unit: "L",
      cost: 1200,
      supplier: "AgroQuim SA",
      expiryDate: "2024-12-15",
    },
    {
      id: 2,
      name: "Urea",
      category: "Fertilizante",
      current: 180,
      minimum: 200,
      maximum: 500,
      unit: "kg",
      cost: 850,
      supplier: "Fertilizantes del Sur",
      expiryDate: "2025-06-30",
    },
    {
      id: 3,
      name: "Semilla Soja",
      category: "Semilla",
      current: 45,
      minimum: 100,
      maximum: 300,
      unit: "kg",
      cost: 2500,
      supplier: "Semillas Premium",
      expiryDate: "2024-08-20",
    },
  ])

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Soja",
      variety: "RR",
      current: 1250,
      unit: "tn",
      quality: "Grado 1",
      humidity: "14%",
      location: "Silo A",
      harvestDate: "2024-01-10",
    },
    {
      id: 2,
      name: "Maíz",
      variety: "Flint",
      current: 850,
      unit: "tn",
      quality: "Grado 2",
      humidity: "15.5%",
      location: "Silo B",
      harvestDate: "2024-01-05",
    },
  ])

  const [isSupplyDialogOpen, setIsSupplyDialogOpen] = useState(false)
  const [isProductDialogOpen, setIsProductDialogOpen] = useState(false)

  const getStockStatus = (current, minimum) => {
    const percentage = (current / minimum) * 100
    if (percentage <= 50) return { status: "Crítico", color: "text-red-600", bgColor: "bg-red-100" }
    if (percentage <= 80) return { status: "Bajo", color: "text-yellow-600", bgColor: "bg-yellow-100" }
    return { status: "Normal", color: "text-green-600", bgColor: "bg-green-100" }
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Herbicida":
        return Droplets
      case "Fertilizante":
        return Zap
      case "Semilla":
        return Wheat
      default:
        return Package
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Inventario</h1>
          <p className="text-gray-600">Control de insumos y productos almacenados</p>
        </div>
      </div>

      <Tabs defaultValue="supplies" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="supplies">Insumos Agrícolas</TabsTrigger>
          <TabsTrigger value="products">Productos Cosechados</TabsTrigger>
        </TabsList>

        <TabsContent value="supplies" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Insumos Agrícolas</h2>
            <Dialog open={isSupplyDialogOpen} onOpenChange={setIsSupplyDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Nuevo Insumo
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Nuevo Insumo</DialogTitle>
                  <DialogDescription>Registra un nuevo insumo en el inventario</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre del Insumo</Label>
                    <Input id="name" placeholder="Ej: Glifosato" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Categoría</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar categoría" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="herbicida">Herbicida</SelectItem>
                        <SelectItem value="fertilizante">Fertilizante</SelectItem>
                        <SelectItem value="semilla">Semilla</SelectItem>
                        <SelectItem value="insecticida">Insecticida</SelectItem>
                        <SelectItem value="fungicida">Fungicida</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="current">Stock Actual</Label>
                      <Input id="current" type="number" placeholder="100" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="unit">Unidad</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Unidad" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="L">Litros</SelectItem>
                          <SelectItem value="kg">Kilogramos</SelectItem>
                          <SelectItem value="tn">Toneladas</SelectItem>
                          <SelectItem value="unidad">Unidades</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="minimum">Stock Mínimo</Label>
                      <Input id="minimum" type="number" placeholder="50" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="maximum">Stock Máximo</Label>
                      <Input id="maximum" type="number" placeholder="200" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="supplier">Proveedor</Label>
                    <Input id="supplier" placeholder="Nombre del proveedor" />
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setIsSupplyDialogOpen(false)}>
                      Cancelar
                    </Button>
                    <Button onClick={() => setIsSupplyDialogOpen(false)}>Crear</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {supplies.map((supply) => {
              const stockStatus = getStockStatus(supply.current, supply.minimum)
              const CategoryIcon = getCategoryIcon(supply.category)
              const stockPercentage = (supply.current / supply.maximum) * 100

              return (
                <Card key={supply.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <CategoryIcon className="h-5 w-5 text-green-600" />
                        {supply.name}
                      </CardTitle>
                      <Badge className={`${stockStatus.bgColor} ${stockStatus.color}`}>{stockStatus.status}</Badge>
                    </div>
                    <CardDescription>{supply.category}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Stock Actual</span>
                        <span className="font-semibold">
                          {supply.current} / {supply.maximum} {supply.unit}
                        </span>
                      </div>
                      <Progress value={stockPercentage} className="h-2" />
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>
                          Mín: {supply.minimum} {supply.unit}
                        </span>
                        <span>
                          Máx: {supply.maximum} {supply.unit}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500">Costo/Unidad</p>
                        <p className="font-semibold">${supply.cost}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Proveedor</p>
                        <p className="font-semibold text-xs">{supply.supplier}</p>
                      </div>
                    </div>

                    <div className="text-sm">
                      <p className="text-gray-500">Vencimiento</p>
                      <p className="font-semibold">{supply.expiryDate}</p>
                    </div>

                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        Editar
                      </Button>
                      <Button size="sm" className="flex-1">
                        Reabastecer
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Critical Stock Alert */}
          <Card className="border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-800">
                <AlertTriangle className="h-5 w-5" />
                Alertas de Stock Crítico
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {supplies
                  .filter((supply) => getStockStatus(supply.current, supply.minimum).status === "Crítico")
                  .map((supply) => (
                    <div key={supply.id} className="flex items-center justify-between p-2 bg-white rounded">
                      <span className="font-medium">{supply.name}</span>
                      <span className="text-sm text-red-600">
                        {supply.current} {supply.unit} (Mín: {supply.minimum} {supply.unit})
                      </span>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Productos Cosechados</h2>
            <Dialog open={isProductDialogOpen} onOpenChange={setIsProductDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Registrar Cosecha
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Registrar Cosecha</DialogTitle>
                  <DialogDescription>Registra una nueva cosecha en el inventario</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="product">Producto</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar producto" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="soja">Soja</SelectItem>
                        <SelectItem value="maiz">Maíz</SelectItem>
                        <SelectItem value="trigo">Trigo</SelectItem>
                        <SelectItem value="girasol">Girasol</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="variety">Variedad</Label>
                    <Input id="variety" placeholder="Ej: RR, Flint, etc." />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="quantity">Cantidad</Label>
                      <Input id="quantity" type="number" placeholder="1250" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="unit">Unidad</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Unidad" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tn">Toneladas</SelectItem>
                          <SelectItem value="kg">Kilogramos</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="quality">Grado</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Grado" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Grado 1</SelectItem>
                          <SelectItem value="2">Grado 2</SelectItem>
                          <SelectItem value="3">Grado 3</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="humidity">Humedad (%)</Label>
                      <Input id="humidity" type="number" placeholder="14" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Ubicación</Label>
                    <Input id="location" placeholder="Silo A, Galpón B, etc." />
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setIsProductDialogOpen(false)}>
                      Cancelar
                    </Button>
                    <Button onClick={() => setIsProductDialogOpen(false)}>Registrar</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wheat className="h-5 w-5 text-amber-600" />
                    {product.name} {product.variety}
                  </CardTitle>
                  <CardDescription>Cosechado el {product.harvestDate}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">{product.current}</div>
                    <p className="text-sm text-gray-600">{product.unit} disponibles</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Calidad</p>
                      <p className="font-semibold">{product.quality}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Humedad</p>
                      <p className="font-semibold">{product.humidity}</p>
                    </div>
                  </div>

                  <div className="text-sm">
                    <p className="text-gray-500">Ubicación</p>
                    <p className="font-semibold">{product.location}</p>
                  </div>

                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      Mover
                    </Button>
                    <Button size="sm" className="flex-1">
                      Vender
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

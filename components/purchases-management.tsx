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
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Plus, CalendarIcon, ShoppingCart, Package, Truck, CheckCircle } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

export default function PurchasesManagement() {
  const [purchases, setPurchases] = useState([
    {
      id: 1,
      type: "Insumo",
      supplier: "AgroQuim SA",
      product: "Glifosato",
      quantity: 100,
      unit: "L",
      unitPrice: 1200,
      totalAmount: 120000,
      orderDate: "2024-01-10",
      deliveryDate: "2024-01-15",
      status: "Entregado",
    },
    {
      id: 2,
      type: "Maquinaria",
      supplier: "Tractores del Sur",
      product: "Pulverizadora",
      quantity: 1,
      unit: "unidad",
      unitPrice: 2500000,
      totalAmount: 2500000,
      orderDate: "2024-01-08",
      deliveryDate: "2024-01-20",
      status: "En tránsito",
    },
    {
      id: 3,
      type: "Insumo",
      supplier: "Fertilizantes Premium",
      product: "Urea",
      quantity: 500,
      unit: "kg",
      unitPrice: 850,
      totalAmount: 425000,
      orderDate: "2024-01-05",
      deliveryDate: "2024-01-12",
      status: "Pendiente",
    },
  ])

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState(new Date())

  const getTypeColor = (type) => {
    switch (type) {
      case "Insumo":
        return "bg-green-100 text-green-800"
      case "Maquinaria":
        return "bg-blue-100 text-blue-800"
      case "Semilla":
        return "bg-yellow-100 text-yellow-800"
      case "Servicio":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Entregado":
        return "bg-green-100 text-green-800"
      case "En tránsito":
        return "bg-blue-100 text-blue-800"
      case "Pendiente":
        return "bg-yellow-100 text-yellow-800"
      case "Cancelado":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "Entregado":
        return CheckCircle
      case "En tránsito":
        return Truck
      case "Pendiente":
        return Package
      default:
        return Package
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Compras</h1>
          <p className="text-gray-600">Administra compras de insumos y maquinaria</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Nueva Compra
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Nueva Orden de Compra</DialogTitle>
              <DialogDescription>Registra una nueva orden de compra</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="type">Tipo de Compra</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="insumo">Insumo</SelectItem>
                    <SelectItem value="maquinaria">Maquinaria</SelectItem>
                    <SelectItem value="semilla">Semilla</SelectItem>
                    <SelectItem value="servicio">Servicio</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="supplier">Proveedor</Label>
                <Input id="supplier" placeholder="Nombre del proveedor" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="product">Producto/Servicio</Label>
                <Input id="product" placeholder="Descripción del producto" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="quantity">Cantidad</Label>
                  <Input id="quantity" type="number" placeholder="100" />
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

              <div className="space-y-2">
                <Label htmlFor="unitPrice">Precio Unitario</Label>
                <Input id="unitPrice" type="number" placeholder="1200" />
              </div>

              <div className="space-y-2">
                <Label>Fecha de Entrega Esperada</Label>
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

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={() => setIsDialogOpen(false)}>Crear Orden</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Purchases List */}
      <div className="space-y-4">
        {purchases.map((purchase) => {
          const StatusIcon = getStatusIcon(purchase.status)
          return (
            <Card key={purchase.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <ShoppingCart className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{purchase.supplier}</h3>
                      <p className="text-gray-600">{purchase.product}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={getTypeColor(purchase.type)}>{purchase.type}</Badge>
                    <Badge className={getStatusColor(purchase.status)}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {purchase.status}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Cantidad</p>
                    <p className="font-semibold">
                      {purchase.quantity} {purchase.unit}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Precio Unitario</p>
                    <p className="font-semibold">${purchase.unitPrice.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Monto Total</p>
                    <p className="font-semibold">${purchase.totalAmount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Entrega</p>
                    <p className="font-semibold">{purchase.deliveryDate}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="text-sm text-gray-500">Orden creada: {purchase.orderDate}</div>
                  <div className="space-x-2">
                    <Button variant="outline" size="sm">
                      Ver Detalles
                    </Button>
                    {purchase.status === "Pendiente" && <Button size="sm">Confirmar Recepción</Button>}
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
            <div className="text-2xl font-bold text-orange-600">
              ${purchases.reduce((sum, p) => sum + p.totalAmount, 0).toLocaleString()}
            </div>
            <p className="text-sm text-gray-600">Total Compras</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">
              {purchases.filter((p) => p.status === "Entregado").length}
            </div>
            <p className="text-sm text-gray-600">Entregadas</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">
              {purchases.filter((p) => p.status === "En tránsito").length}
            </div>
            <p className="text-sm text-gray-600">En Tránsito</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-yellow-600">
              {purchases.filter((p) => p.status === "Pendiente").length}
            </div>
            <p className="text-sm text-gray-600">Pendientes</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

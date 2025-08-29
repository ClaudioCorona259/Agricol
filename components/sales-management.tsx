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
import { Plus, CalendarIcon, TrendingUp, DollarSign, Clock, CheckCircle } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

export default function SalesManagement() {
  const [contracts, setContracts] = useState([
    {
      id: 1,
      type: "Contado",
      client: "Molino San Luis",
      product: "Soja RR",
      quantity: 500,
      unit: "tn",
      price: 350000,
      totalAmount: 175000000,
      deliveryDate: "2024-02-15",
      status: "Pendiente",
      contractDate: "2024-01-10",
    },
    {
      id: 2,
      type: "Forward",
      client: "Exportadora del Sur",
      product: "Maíz Flint",
      quantity: 300,
      unit: "tn",
      price: 280000,
      totalAmount: 84000000,
      deliveryDate: "2024-03-20",
      status: "Confirmado",
      contractDate: "2024-01-08",
    },
    {
      id: 3,
      type: "Canje",
      client: "Cooperativa Agrícola",
      product: "Trigo",
      quantity: 200,
      unit: "tn",
      price: 0,
      totalAmount: 0,
      deliveryDate: "2024-02-28",
      status: "Completado",
      contractDate: "2024-01-05",
    },
  ])

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState(new Date())

  const getContractTypeColor = (type) => {
    switch (type) {
      case "Contado":
        return "bg-green-100 text-green-800"
      case "Forward":
        return "bg-blue-100 text-blue-800"
      case "Canje":
        return "bg-purple-100 text-purple-800"
      case "A fijar":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Completado":
        return "bg-green-100 text-green-800"
      case "Confirmado":
        return "bg-blue-100 text-blue-800"
      case "Pendiente":
        return "bg-yellow-100 text-yellow-800"
      case "Vencido":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "Completado":
        return CheckCircle
      case "Confirmado":
        return TrendingUp
      case "Pendiente":
        return Clock
      default:
        return Clock
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Ventas</h1>
          <p className="text-gray-600">Administra contratos y ventas de productos</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Nuevo Contrato
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Nuevo Contrato de Venta</DialogTitle>
              <DialogDescription>Registra un nuevo contrato de venta</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="type">Tipo de Contrato</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="contado">Contado</SelectItem>
                    <SelectItem value="forward">Forward</SelectItem>
                    <SelectItem value="canje">Canje</SelectItem>
                    <SelectItem value="a-fijar">A fijar</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="client">Cliente</Label>
                <Input id="client" placeholder="Nombre del cliente" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="product">Producto</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar producto" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="soja-rr">Soja RR</SelectItem>
                    <SelectItem value="maiz-flint">Maíz Flint</SelectItem>
                    <SelectItem value="trigo">Trigo</SelectItem>
                    <SelectItem value="girasol">Girasol</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="quantity">Cantidad</Label>
                  <Input id="quantity" type="number" placeholder="500" />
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

              <div className="space-y-2">
                <Label htmlFor="price">Precio por Unidad</Label>
                <Input id="price" type="number" placeholder="350000" />
              </div>

              <div className="space-y-2">
                <Label>Fecha de Entrega</Label>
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
                <Button onClick={() => setIsDialogOpen(false)}>Crear Contrato</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Contracts List */}
      <div className="space-y-4">
        {contracts.map((contract) => {
          const StatusIcon = getStatusIcon(contract.status)
          return (
            <Card key={contract.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <TrendingUp className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{contract.client}</h3>
                      <p className="text-gray-600">{contract.product}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={getContractTypeColor(contract.type)}>{contract.type}</Badge>
                    <Badge className={getStatusColor(contract.status)}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {contract.status}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Cantidad</p>
                    <p className="font-semibold">
                      {contract.quantity} {contract.unit}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Precio/Unidad</p>
                    <p className="font-semibold">
                      {contract.type === "Canje" ? "Canje" : `$${contract.price.toLocaleString()}`}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Monto Total</p>
                    <p className="font-semibold">
                      {contract.type === "Canje" ? "N/A" : `$${contract.totalAmount.toLocaleString()}`}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Entrega</p>
                    <p className="font-semibold">{contract.deliveryDate}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="text-sm text-gray-500">Contrato firmado: {contract.contractDate}</div>
                  <div className="space-x-2">
                    <Button variant="outline" size="sm">
                      Editar
                    </Button>
                    {contract.status === "Pendiente" && <Button size="sm">Confirmar</Button>}
                    {contract.status === "Confirmado" && <Button size="sm">Entregar</Button>}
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
            <div className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5 text-green-600" />
              <div>
                <div className="text-2xl font-bold text-green-600">
                  $
                  {contracts
                    .filter((c) => c.type !== "Canje")
                    .reduce((sum, c) => sum + c.totalAmount, 0)
                    .toLocaleString()}
                </div>
                <p className="text-sm text-gray-600">Valor Total Contratos</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">
              {contracts.filter((c) => c.status === "Confirmado").length}
            </div>
            <p className="text-sm text-gray-600">Contratos Confirmados</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-yellow-600">
              {contracts.filter((c) => c.status === "Pendiente").length}
            </div>
            <p className="text-sm text-gray-600">Pendientes</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">
              {contracts.filter((c) => c.status === "Completado").length}
            </div>
            <p className="text-sm text-gray-600">Completados</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

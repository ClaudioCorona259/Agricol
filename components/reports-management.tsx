"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DatePickerWithRange } from "@/components/ui/date-range-picker"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, TrendingUp, BarChart3, DollarSign, Package, Tractor, Wheat } from "lucide-react"

export default function ReportsManagement() {
  const [selectedReport, setSelectedReport] = useState("")
  const [dateRange, setDateRange] = useState({
    from: new Date(2024, 0, 1),
    to: new Date(),
  })

  const reportTypes = [
    {
      id: "activities",
      name: "Reporte de Actividades",
      description: "Actividades agrícolas realizadas por período",
      icon: Wheat,
      category: "Operaciones",
    },
    {
      id: "costs",
      name: "Análisis de Costos",
      description: "Costos por lote, actividad y período",
      icon: DollarSign,
      category: "Financiero",
    },
    {
      id: "yields",
      name: "Rendimientos por Lote",
      description: "Productividad y rendimientos de cosecha",
      icon: TrendingUp,
      category: "Producción",
    },
    {
      id: "inventory",
      name: "Estado de Inventario",
      description: "Stock actual de insumos y productos",
      icon: Package,
      category: "Inventario",
    },
    {
      id: "sales",
      name: "Reporte de Ventas",
      description: "Contratos y ventas realizadas",
      icon: BarChart3,
      category: "Comercial",
    },
    {
      id: "machinery",
      name: "Estado de Maquinaria",
      description: "Mantenimientos y disponibilidad",
      icon: Tractor,
      category: "Maquinaria",
    },
  ]

  const sampleData = {
    activities: {
      totalActivities: 45,
      completedActivities: 38,
      pendingActivities: 7,
      totalCost: 2850000,
      byType: [
        { type: "Fumigación", count: 15, cost: 750000 },
        { type: "Fertilización", count: 12, cost: 1200000 },
        { type: "Siembra", count: 8, cost: 600000 },
        { type: "Cosecha", count: 10, cost: 300000 },
      ],
    },
    costs: {
      totalCosts: 5200000,
      costsByCategory: [
        { category: "Insumos", amount: 2800000, percentage: 54 },
        { category: "Mano de obra", amount: 1200000, percentage: 23 },
        { category: "Maquinaria", amount: 800000, percentage: 15 },
        { category: "Otros", amount: 400000, percentage: 8 },
      ],
    },
    yields: {
      totalHectares: 1250,
      totalProduction: 3200,
      averageYield: 2.56,
      byLot: [
        { lot: "Lote A-12", hectares: 25.5, production: 89, yield: 3.49 },
        { lot: "Lote B-08", hectares: 18.2, production: 52, yield: 2.86 },
        { lot: "Lote C-15", hectares: 32.0, production: 96, yield: 3.0 },
      ],
    },
  }

  const generateReport = () => {
    // Aquí se implementaría la lógica para generar el reporte
    console.log("Generando reporte:", selectedReport, dateRange)
  }

  const exportReport = (format) => {
    // Aquí se implementaría la lógica para exportar el reporte
    console.log("Exportando reporte en formato:", format)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reportes e Informes</h1>
          <p className="text-gray-600">Genera reportes detallados de la gestión agrícola</p>
        </div>
      </div>

      {/* Report Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Configuración de Reporte
          </CardTitle>
          <CardDescription>Selecciona el tipo de reporte y período</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Tipo de Reporte</label>
              <Select value={selectedReport} onValueChange={setSelectedReport}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar tipo de reporte" />
                </SelectTrigger>
                <SelectContent>
                  {reportTypes.map((report) => (
                    <SelectItem key={report.id} value={report.id}>
                      {report.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Período</label>
              <DatePickerWithRange date={dateRange} setDate={setDateRange} />
            </div>
          </div>
          <div className="flex space-x-2">
            <Button onClick={generateReport} disabled={!selectedReport}>
              Generar Reporte
            </Button>
            <Button variant="outline" onClick={() => exportReport("pdf")} disabled={!selectedReport}>
              <Download className="h-4 w-4 mr-2" />
              Exportar PDF
            </Button>
            <Button variant="outline" onClick={() => exportReport("excel")} disabled={!selectedReport}>
              <Download className="h-4 w-4 mr-2" />
              Exportar Excel
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Available Reports */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reportTypes.map((report) => (
          <Card
            key={report.id}
            className="hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => setSelectedReport(report.id)}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <report.icon className="h-5 w-5 text-blue-600" />
                  {report.name}
                </CardTitle>
                <Badge variant="outline">{report.category}</Badge>
              </div>
              <CardDescription>{report.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant={selectedReport === report.id ? "default" : "outline"} size="sm" className="w-full">
                Seleccionar
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Sample Report Preview */}
      {selectedReport && (
        <Card>
          <CardHeader>
            <CardTitle>Vista Previa del Reporte</CardTitle>
            <CardDescription>{reportTypes.find((r) => r.id === selectedReport)?.name}</CardDescription>
          </CardHeader>
          <CardContent>
            {selectedReport === "activities" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{sampleData.activities.totalActivities}</div>
                    <p className="text-sm text-gray-600">Total Actividades</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{sampleData.activities.completedActivities}</div>
                    <p className="text-sm text-gray-600">Completadas</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-600">{sampleData.activities.pendingActivities}</div>
                    <p className="text-sm text-gray-600">Pendientes</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-600">
                      ${sampleData.activities.totalCost.toLocaleString()}
                    </div>
                    <p className="text-sm text-gray-600">Costo Total</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Actividades por Tipo</h4>
                  {sampleData.activities.byType.map((item, index) => (
                    <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <span>{item.type}</span>
                      <div className="text-right">
                        <div className="font-semibold">{item.count} actividades</div>
                        <div className="text-sm text-gray-600">${item.cost.toLocaleString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedReport === "costs" && (
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600">${sampleData.costs.totalCosts.toLocaleString()}</div>
                  <p className="text-gray-600">Costo Total del Período</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Distribución de Costos</h4>
                  {sampleData.costs.costsByCategory.map((item, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between">
                        <span>{item.category}</span>
                        <span className="font-semibold">
                          ${item.amount.toLocaleString()} ({item.percentage}%)
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${item.percentage}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedReport === "yields" && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600">{sampleData.yields.totalHectares}</div>
                    <p className="text-sm text-gray-600">Hectáreas</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">{sampleData.yields.totalProduction}</div>
                    <p className="text-sm text-gray-600">Toneladas</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">{sampleData.yields.averageYield}</div>
                    <p className="text-sm text-gray-600">Tn/Ha Promedio</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Rendimiento por Lote</h4>
                  {sampleData.yields.byLot.map((item, index) => (
                    <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <span className="font-medium">{item.lot}</span>
                      <div className="text-right">
                        <div>
                          {item.hectares} ha - {item.production} tn
                        </div>
                        <div className="text-sm font-semibold text-green-600">{item.yield} tn/ha</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

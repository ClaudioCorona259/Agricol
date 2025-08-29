"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Wheat, User, Lock, AlertCircle } from "lucide-react"

interface LoginPageProps {
  onLogin: (authenticated: boolean) => void
  setUser: (user: any) => void
}

export default function LoginPage({ onLogin, setUser }: LoginPageProps) {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
    role: "",
  })
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  // Usuarios de ejemplo para demostración
  const demoUsers = [
    {
      username: "admin",
      password: "admin123",
      role: "Administrador",
      name: "Juan Carlos Pérez",
      permissions: ["all"],
    },
    {
      username: "trabajador",
      password: "trabajo123",
      role: "Trabajador de Campo",
      name: "María García López",
      permissions: ["activities", "inventory", "machinery"],
    },
    {
      username: "tecnico",
      password: "tecnico123",
      role: "Técnico de Mantenimiento",
      name: "Carlos Rodríguez",
      permissions: ["machinery", "inventory"],
    },
  ]

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Simular delay de autenticación
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const user = demoUsers.find(
      (u) => u.username === credentials.username && u.password === credentials.password && u.role === credentials.role,
    )

    if (user) {
      setUser(user)
      onLogin(true)
    } else {
      setError("Credenciales incorrectas. Verifique usuario, contraseña y rol.")
    }

    setIsLoading(false)
  }

  const handleDemoLogin = (demoUser: any) => {
    setCredentials({
      username: demoUser.username,
      password: demoUser.password,
      role: demoUser.role,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo y Título */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <div className="p-3 bg-green-600 rounded-full">
              <Wheat className="h-8 w-8 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">AgroGest</h1>
            <p className="text-gray-600">Sistema de Gestión Agrícola</p>
          </div>
        </div>

        {/* Formulario de Login */}
        <Card className="shadow-lg">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center">Iniciar Sesión</CardTitle>
            <CardDescription className="text-center">Ingrese sus credenciales para acceder al sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Usuario</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Ingrese su usuario"
                    value={credentials.username}
                    onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Ingrese su contraseña"
                    value={credentials.password}
                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Rol</Label>
                <Select
                  value={credentials.role}
                  onValueChange={(value) => setCredentials({ ...credentials, role: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccione su rol" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Administrador">Administrador</SelectItem>
                    <SelectItem value="Trabajador de Campo">Trabajador de Campo</SelectItem>
                    <SelectItem value="Técnico de Mantenimiento">Técnico de Mantenimiento</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Usuarios de Demostración */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg">Usuarios de Demostración</CardTitle>
            <CardDescription>
              Haga clic en cualquier usuario para completar automáticamente el formulario
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {demoUsers.map((user, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleDemoLogin(user)}
              >
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-gray-600">{user.role}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-mono text-gray-500">{user.username}</p>
                  <p className="text-xs text-gray-400">Clic para usar</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500">
          <p>© 2024 AgroGest - Sistema de Gestión Agrícola</p>
          <p>Desarrollado para optimizar la gestión del campo</p>
        </div>
      </div>
    </div>
  )
}

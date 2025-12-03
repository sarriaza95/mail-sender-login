"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { LoginForm } from "./login-form"

interface AuthGuardProps {
  children: React.ReactNode
}

export function AuthGuard({ children }: AuthGuardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = () => {
    try {
      const authData = localStorage.getItem("mail-auth")
      if (authData) {
        const parsed = JSON.parse(authData)
        const isValid = parsed.email && parsed.password && parsed.timestamp

        // Verificar si la sesión no ha expirado (24 horas)
        if (isValid) {
          const sessionAge = Date.now() - parsed.timestamp
          const maxAge = 24 * 60 * 60 * 1000 // 24 horas en milisegundos

          if (sessionAge < maxAge) {
            setIsAuthenticated(true)
          } else {
            // Sesión expirada
            localStorage.removeItem("mail-auth")
            setIsAuthenticated(false)
          }
        }
      }
    } catch (error) {
      console.error("Error checking auth status:", error)
      localStorage.removeItem("mail-auth")
      setIsAuthenticated(false)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogin = (email: string, password: string) => {
    const authData = {
      email,
      password,
      timestamp: Date.now(),
    }
    localStorage.setItem("mail-auth", JSON.stringify(authData))
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    localStorage.removeItem("mail-auth")
    setIsAuthenticated(false)
  }

  if (isLoading) {
    return (
      <div className="h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
          <p className="text-sm text-muted-foreground">Verificando autenticación...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <LoginForm onLogin={handleLogin} />
  }

  return (
    <>
      {typeof children === "object" && children !== null && "type" in children
        ? { ...children, props: { ...children.props, onLogout: handleLogout } }
        : children}
    </>
  )
}

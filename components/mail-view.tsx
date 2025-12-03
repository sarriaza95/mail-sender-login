"use client"

import { formatDistanceToNow } from "date-fns"
import { es } from "date-fns/locale"
import { Reply, ReplyAll, Forward, Star, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import type { Email } from "./mail-client"

interface MailViewProps {
  email: Email | null
  onReply: () => void
}

export function MailView({ email, onReply }: MailViewProps) {
  if (!email) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">Selecciona un correo</h3>
          <p className="text-muted-foreground">Elige un correo de la lista para ver su contenido</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Header del correo */}
      <div className="border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold text-balance">{email.subject}</h1>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Star className="h-4 w-4 mr-2" />
              Destacar
            </Button>
            <Button variant="outline" size="sm">
              <Trash2 className="h-4 w-4 mr-2" />
              Eliminar
            </Button>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <Avatar>
            <AvatarFallback>{email.from.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <span className="font-medium">{email.from}</span>
              <span className="text-muted-foreground">→</span>
              <span className="text-muted-foreground">{email.to}</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {formatDistanceToNow(new Date(email.date), {
                addSuffix: true,
                locale: es,
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Contenido del correo */}
      <div className="flex-1 overflow-y-auto p-6">
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="text-xs">{email.from.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-sm">{email.from}</p>
                  <p className="text-xs text-muted-foreground">{new Date(email.date).toLocaleString("es-ES")}</p>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <div className="prose prose-sm max-w-none">
              <p className="text-pretty leading-relaxed whitespace-pre-wrap">{email.body}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Acciones del correo */}
      <div className="border-t bg-card px-6 py-4">
        <div className="flex items-center space-x-2">
          <Button onClick={onReply} className="bg-primary hover:bg-primary/90">
            <Reply className="h-4 w-4 mr-2" />
            Responder
          </Button>
          <Button variant="outline">
            <ReplyAll className="h-4 w-4 mr-2" />
            Responder a todos
          </Button>
          <Button variant="outline">
            <Forward className="h-4 w-4 mr-2" />
            Reenviar
          </Button>
        </div>
      </div>
    </div>
  )
}

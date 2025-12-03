"use client"

import { useState, useEffect } from "react"
import { X, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { Email } from "./mail-client"

interface ComposeModalProps {
  isOpen: boolean
  onClose: () => void
  onSend: (emailData: { to: string; subject: string; body: string }) => void
  replyTo?: Email | null
}

export function ComposeModal({ isOpen, onClose, onSend, replyTo }: ComposeModalProps) {
  const [to, setTo] = useState("")
  const [subject, setSubject] = useState("")
  const [body, setBody] = useState("")

  useEffect(() => {
    if (replyTo) {
      setTo(replyTo.from)
      setSubject(replyTo.subject.startsWith("Re: ") ? replyTo.subject : `Re: ${replyTo.subject}`)
      setBody(
        `\n\n--- Mensaje original ---\nDe: ${replyTo.from}\nFecha: ${new Date(replyTo.date).toLocaleString("es-ES")}\nAsunto: ${replyTo.subject}\n\n${replyTo.body}`,
      )
    } else {
      setTo("")
      setSubject("")
      setBody("")
    }
  }, [replyTo, isOpen])

  const handleSend = () => {
    if (!to || !subject || !body) return

    onSend({ to, subject, body })
    setTo("")
    setSubject("")
    setBody("")
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>{replyTo ? "Responder correo" : "Redactar correo"}</DialogTitle>
        </DialogHeader>

        <div className="flex-1 space-y-4 overflow-y-auto">
          <div className="space-y-2">
            <Label htmlFor="to">Para</Label>
            <Input
              id="to"
              type="email"
              placeholder="destinatario@ejemplo.com"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="subject">Asunto</Label>
            <Input
              id="subject"
              placeholder="Asunto del correo"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <div className="space-y-2 flex-1">
            <Label htmlFor="body">Mensaje</Label>
            <Textarea
              id="body"
              placeholder="Escribe tu mensaje aquí..."
              className="min-h-[300px] resize-none"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            <X className="h-4 w-4 mr-2" />
            Cancelar
          </Button>

          <Button onClick={handleSend} disabled={!to || !subject || !body} className="bg-primary hover:bg-primary/90">
            <Send className="h-4 w-4 mr-2" />
            Enviar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

"use client"

import { useState } from "react"
import { MailSidebar } from "./mail-sidebar"
import { MailList } from "./mail-list"
import { MailView } from "./mail-view"
import { ComposeModal } from "./compose-modal"
import { MailHeader } from "./mail-header"

export interface Email {
  id: string
  from: string
  to: string
  subject: string
  body: string
  date: string
  read: boolean
  starred: boolean
  folder: string
}

interface MailClientProps {
  onLogout: () => void
}

// Mock data para demostración
const mockEmails: Email[] = [
  {
    id: "1",
    from: "cliente@empresa.com",
    to: "tu@tudominio.com",
    subject: "Consulta sobre servicios",
    body: "Hola, me gustaría obtener más información sobre sus servicios. ¿Podrían enviarme un presupuesto detallado?",
    date: "2024-01-15T10:30:00Z",
    read: false,
    starred: true,
    folder: "inbox",
  },
  {
    id: "2",
    from: "proveedor@empresa.com",
    to: "tu@tudominio.com",
    subject: "Factura #2024-001",
    body: "Adjunto encontrará la factura correspondiente al mes de enero. El pago debe realizarse antes del día 30.",
    date: "2024-01-14T15:45:00Z",
    read: true,
    starred: false,
    folder: "inbox",
  },
  {
    id: "3",
    from: "equipo@tudominio.com",
    to: "cliente@empresa.com",
    subject: "Re: Propuesta de proyecto",
    body: "Gracias por su interés. Hemos preparado una propuesta detallada que incluye cronograma y presupuesto.",
    date: "2024-01-13T09:15:00Z",
    read: true,
    starred: false,
    folder: "sent",
  },
]

export function MailClient({ onLogout }: MailClientProps) {
  const [emails, setEmails] = useState<Email[]>(mockEmails)
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null)
  const [currentFolder, setCurrentFolder] = useState("inbox")
  const [isComposeOpen, setIsComposeOpen] = useState(false)

  const filteredEmails = emails.filter((email) => email.folder === currentFolder)

  const handleEmailSelect = (email: Email) => {
    setSelectedEmail(email)
    if (!email.read) {
      setEmails((prev) => prev.map((e) => (e.id === email.id ? { ...e, read: true } : e)))
    }
  }

  const handleStarToggle = (emailId: string) => {
    setEmails((prev) => prev.map((e) => (e.id === emailId ? { ...e, starred: !e.starred } : e)))
  }

  const handleDelete = (emailId: string) => {
    setEmails((prev) => prev.filter((e) => e.id !== emailId))
    if (selectedEmail?.id === emailId) {
      setSelectedEmail(null)
    }
  }

  const handleCompose = (emailData: { to: string; subject: string; body: string }) => {
    const newEmail: Email = {
      id: Date.now().toString(),
      from: "tu@tudominio.com",
      to: emailData.to,
      subject: emailData.subject,
      body: emailData.body,
      date: new Date().toISOString(),
      read: true,
      starred: false,
      folder: "sent",
    }
    setEmails((prev) => [...prev, newEmail])
    setIsComposeOpen(false)
  }

  return (
    <div className="flex h-full">
      <MailSidebar
        currentFolder={currentFolder}
        onFolderChange={setCurrentFolder}
        onCompose={() => setIsComposeOpen(true)}
        emailCounts={{
          inbox: emails.filter((e) => e.folder === "inbox").length,
          sent: emails.filter((e) => e.folder === "sent").length,
          drafts: emails.filter((e) => e.folder === "drafts").length,
          trash: emails.filter((e) => e.folder === "trash").length,
        }}
      />

      <div className="flex-1 flex flex-col">
        <MailHeader onLogout={onLogout} />

        <div className="flex-1 flex">
          <MailList
            emails={filteredEmails}
            selectedEmail={selectedEmail}
            onEmailSelect={handleEmailSelect}
            onStarToggle={handleStarToggle}
            onDelete={handleDelete}
          />

          <MailView
            email={selectedEmail}
            onReply={() => {
              if (selectedEmail) {
                setIsComposeOpen(true)
              }
            }}
          />
        </div>
      </div>

      <ComposeModal
        isOpen={isComposeOpen}
        onClose={() => setIsComposeOpen(false)}
        onSend={handleCompose}
        replyTo={selectedEmail}
      />
    </div>
  )
}

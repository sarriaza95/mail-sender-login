"use client"

import { Inbox, Send, FileText, Trash2, Star, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface MailSidebarProps {
  currentFolder: string
  onFolderChange: (folder: string) => void
  onCompose: () => void
  emailCounts: {
    inbox: number
    sent: number
    drafts: number
    trash: number
  }
}

const folders = [
  { id: "inbox", label: "Bandeja de entrada", icon: Inbox },
  { id: "starred", label: "Destacados", icon: Star },
  { id: "sent", label: "Enviados", icon: Send },
  { id: "drafts", label: "Borradores", icon: FileText },
  { id: "trash", label: "Papelera", icon: Trash2 },
]

export function MailSidebar({ currentFolder, onFolderChange, onCompose, emailCounts }: MailSidebarProps) {
  return (
    <aside className="w-64 bg-sidebar border-r flex flex-col">
      <div className="p-4">
        <Button onClick={onCompose} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="mr-2 h-4 w-4" />
          Redactar
        </Button>
      </div>

      <nav className="flex-1 px-2">
        <ul className="space-y-1">
          {folders.map((folder) => {
            const Icon = folder.icon
            const count = emailCounts[folder.id as keyof typeof emailCounts] || 0

            return (
              <li key={folder.id}>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    currentFolder === folder.id && "bg-sidebar-accent text-sidebar-accent-foreground",
                  )}
                  onClick={() => onFolderChange(folder.id)}
                >
                  <Icon className="mr-3 h-4 w-4" />
                  <span className="flex-1 text-left">{folder.label}</span>
                  {count > 0 && (
                    <Badge variant="secondary" className="ml-auto">
                      {count}
                    </Badge>
                  )}
                </Button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4 border-t">
        <div className="text-xs text-muted-foreground">
          <p>Conectado a:</p>
          <p className="font-medium">mail.tudominio.com</p>
        </div>
      </div>
    </aside>
  )
}

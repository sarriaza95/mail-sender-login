"use client"

import { formatDistanceToNow } from "date-fns"
import { es } from "date-fns/locale"
import { Star, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Email } from "./mail-client"

interface MailListProps {
  emails: Email[]
  selectedEmail: Email | null
  onEmailSelect: (email: Email) => void
  onStarToggle: (emailId: string) => void
  onDelete: (emailId: string) => void
}

export function MailList({ emails, selectedEmail, onEmailSelect, onStarToggle, onDelete }: MailListProps) {
  if (emails.length === 0) {
    return (
      <div className="w-80 border-r bg-card flex items-center justify-center">
        <p className="text-muted-foreground">No hay correos en esta carpeta</p>
      </div>
    )
  }

  return (
    <div className="w-80 border-r bg-card">
      <div className="p-4 border-b">
        <h2 className="font-semibold text-card-foreground">
          {emails.length} correo{emails.length !== 1 ? "s" : ""}
        </h2>
      </div>

      <div className="overflow-y-auto">
        {emails.map((email) => (
          <div
            key={email.id}
            className={cn(
              "p-4 border-b cursor-pointer hover:bg-muted/50 transition-colors",
              selectedEmail?.id === email.id && "bg-muted",
              !email.read && "bg-accent/5 border-l-4 border-l-primary",
            )}
            onClick={() => onEmailSelect(email)}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 min-w-0">
                <p className={cn("text-sm truncate", !email.read ? "font-semibold" : "font-medium")}>{email.from}</p>
                <p className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(email.date), {
                    addSuffix: true,
                    locale: es,
                  })}
                </p>
              </div>

              <div className="flex items-center space-x-1 ml-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={(e) => {
                    e.stopPropagation()
                    onStarToggle(email.id)
                  }}
                >
                  <Star
                    className={cn(
                      "h-3 w-3",
                      email.starred ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground",
                    )}
                  />
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-destructive hover:text-destructive"
                  onClick={(e) => {
                    e.stopPropagation()
                    onDelete(email.id)
                  }}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>

            <h3 className={cn("text-sm mb-1 truncate", !email.read ? "font-semibold" : "font-normal")}>
              {email.subject}
            </h3>

            <p className="text-xs text-muted-foreground line-clamp-2">{email.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

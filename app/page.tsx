"use client"

import { MailClient } from "@/components/mail-client"
import { AuthGuard } from "@/components/auth-guard"

export default function Home() {
  return (
    <main className="h-screen bg-background">
      <AuthGuard>
        <MailClient onLogout={() => {}} />
      </AuthGuard>
    </main>
  )
}

export interface MailConfig {
  host: string
  imapPort: number
  smtpPort: number
  secure: boolean
  user?: string
  password?: string
}

export function getMailConfig(): MailConfig {
  return {
    host: process.env.MAIL_HOST || "mail.tudominio.com",
    imapPort: Number.parseInt(process.env.MAIL_IMAP_PORT || "993"),
    smtpPort: Number.parseInt(process.env.MAIL_SMTP_PORT || "465"),
    secure: process.env.MAIL_SECURE === "true",
  }
}

export function getUserCredentials(): { email: string; password: string } | null {
  try {
    if (typeof window !== "undefined") {
      const authData = localStorage.getItem("mail-auth")
      if (authData) {
        const parsed = JSON.parse(authData)
        return {
          email: parsed.email,
          password: parsed.password,
        }
      }
    }
  } catch (error) {
    console.error("Error getting user credentials:", error)
  }
  return null
}

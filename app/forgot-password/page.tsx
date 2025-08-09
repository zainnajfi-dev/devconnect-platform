import { ForgotPasswordForm } from "@/components/auth/forgot-password-form"
import { Navbar } from "@/components/navbar"

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <Navbar />
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4">
        <ForgotPasswordForm />
      </div>
    </div>
  )
}

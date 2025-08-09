"use client"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import { DashboardContent } from "./dashboard-content"

export function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <DashboardContent onMenuClick={() => setSidebarOpen(true)} />
    </div>
  )
}

"use client"

import { Menu, TrendingUp, Users, Briefcase, DollarSign, Calendar, Clock, Star } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import { Progress } from "@/components/ui/progress"

interface DashboardContentProps {
  onMenuClick: () => void
}

export function DashboardContent({ onMenuClick }: DashboardContentProps) {
  const stats = [
    {
      title: "Active Projects",
      value: "5",
      description: "Currently working on",
      icon: Briefcase,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900",
      change: "+12%",
    },
    {
      title: "Recent Bids",
      value: "3",
      description: "Submitted this week",
      icon: TrendingUp,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-100 dark:bg-green-900",
      change: "+8%",
    },
    {
      title: "Total Clients",
      value: "12",
      description: "Happy customers",
      icon: Users,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900",
      change: "+25%",
    },
    {
      title: "Earnings",
      value: "$2,450",
      description: "This month",
      icon: DollarSign,
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-100 dark:bg-orange-900",
      change: "+15%",
    },
  ]

  const recentProjects = [
    {
      name: "E-commerce Website",
      client: "TechCorp Inc.",
      progress: 75,
      status: "In Progress",
      dueDate: "5 days",
      image: "/images/coding-workspace.jpg",
      color: "bg-green-500",
    },
    {
      name: "Mobile App Design",
      client: "StartupXYZ",
      progress: 45,
      status: "Review",
      dueDate: "12 days",
      image: "/images/team-collaboration.jpg",
      color: "bg-blue-500",
    },
    {
      name: "API Integration",
      client: "DataFlow Ltd.",
      progress: 80,
      status: "Testing",
      dueDate: "3 days",
      image: "/images/dashboard-bg.jpg",
      color: "bg-yellow-500",
    },
  ]

  return (
    <div className="flex-1 flex flex-col overflow-hidden relative">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-5 dark:opacity-3">
        <Image src="/images/dashboard-bg.jpg" alt="Dashboard background" fill className="object-cover" />
      </div>

      {/* Header */}
      <header className="glass-effect border-b border-gray-200/50 dark:border-gray-700/50 px-4 sm:px-6 py-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" onClick={onMenuClick} className="lg:hidden">
              <Menu className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Welcome back, John!</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <Calendar className="h-4 w-4" />
              <span>Today, Dec 7</span>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section with Image */}
          <div className="mb-12 relative">
            <div className="glass-effect rounded-3xl p-8 lg:p-12 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 opacity-10 dark:opacity-5">
                <Image src="/images/success-celebration.jpg" alt="Success" fill className="object-cover rounded-full" />
              </div>
              <div className="relative">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-3">
                  Welcome back, <span className="text-gradient">John</span>! 👋
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-lg mb-6">
                  Here's what's happening with your projects today. You're doing great!
                </p>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">4.9 Rating</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-green-500" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">98% On-time Delivery</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <Card
                key={stat.title}
                className="card-hover glass-effect rounded-3xl border-2 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</CardTitle>
                  <div className={`p-2 rounded-full ${stat.bgColor}`}>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{stat.description}</p>
                    </div>
                    <div className="text-xs font-medium text-green-600 dark:text-green-400">{stat.change}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="card-hover glass-effect rounded-3xl border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="h-5 w-5" />
                  Recent Projects
                </CardTitle>
                <CardDescription>Your latest project activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {recentProjects.map((project, index) => (
                    <div key={project.name} className="flex items-start space-x-4">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                        <Image
                          src={project.image || "/placeholder.svg"}
                          alt={project.name}
                          fill
                          className="object-cover"
                        />
                        <div
                          className={`absolute bottom-0 right-0 w-3 h-3 ${project.color} rounded-full border-2 border-white dark:border-gray-800`}
                        ></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{project.name}</p>
                          <span className="text-xs text-gray-500 dark:text-gray-400">Due in {project.dueDate}</span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                          {project.client} • {project.status}
                        </p>
                        <div className="flex items-center space-x-2">
                          <Progress value={project.progress} className="flex-1 h-2" />
                          <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                            {project.progress}%
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="card-hover glass-effect rounded-3xl border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
                <CardDescription>Common tasks and shortcuts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col items-center justify-center space-y-2 bg-transparent hover:bg-blue-50 dark:hover:bg-blue-900/20 border-2 rounded-2xl"
                  >
                    <Briefcase className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    <span className="text-sm font-medium">New Project</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col items-center justify-center space-y-2 bg-transparent hover:bg-green-50 dark:hover:bg-green-900/20 border-2 rounded-2xl"
                  >
                    <Users className="h-6 w-6 text-green-600 dark:text-green-400" />
                    <span className="text-sm font-medium">Find Clients</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col items-center justify-center space-y-2 bg-transparent hover:bg-purple-50 dark:hover:bg-purple-900/20 border-2 rounded-2xl"
                  >
                    <TrendingUp className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                    <span className="text-sm font-medium">View Analytics</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col items-center justify-center space-y-2 bg-transparent hover:bg-orange-50 dark:hover:bg-orange-900/20 border-2 rounded-2xl"
                  >
                    <DollarSign className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                    <span className="text-sm font-medium">Invoices</span>
                  </Button>
                </div>

                {/* Achievement Badge */}
                <div className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-2xl border border-yellow-200 dark:border-yellow-800">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
                      <Star className="h-5 w-5 text-yellow-800" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">Top Performer!</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">You're in the top 5% this month</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

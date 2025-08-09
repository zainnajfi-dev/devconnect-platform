import Image from "next/image"
import { Github, Linkedin, MapPin, Star, Clock, CheckCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface Developer {
  id: string
  name: string
  title: string
  location: string
  avatar: string
  coverImage?: string
  rating: number
  hourlyRate: number
  skills: string[]
  description: string
  githubUrl?: string
  linkedinUrl?: string
  completedProjects: number
  responseTime: string
  availability: "available" | "busy" | "offline"
}

interface DeveloperCardProps {
  developer: Developer
}

export function DeveloperCard({ developer }: DeveloperCardProps) {
  const getAvailabilityColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-500"
      case "busy":
        return "bg-yellow-500"
      default:
        return "bg-gray-500"
    }
  }

  const getAvailabilityText = (status: string) => {
    switch (status) {
      case "available":
        return "Available now"
      case "busy":
        return "Busy"
      default:
        return "Offline"
    }
  }

  return (
    <Card className="card-hover glass-effect rounded-3xl overflow-hidden border-2">
      {/* Cover Image */}
      {developer.coverImage && (
        <div className="relative h-32 overflow-hidden">
          <Image
            src={developer.coverImage || "/images/coding-workspace.jpg"}
            alt="Cover"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>
      )}

      <CardHeader className="relative">
        <div className="flex items-start space-x-4">
          <div className="relative">
            <Avatar className="w-16 h-16 border-4 border-white dark:border-gray-800 shadow-lg">
              <AvatarImage src={developer.avatar || "/placeholder.svg"} alt={developer.name} />
              <AvatarFallback className="text-lg font-semibold">
                {developer.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div
              className={`absolute -bottom-1 -right-1 w-5 h-5 ${getAvailabilityColor(developer.availability)} rounded-full border-2 border-white dark:border-gray-800`}
            ></div>
          </div>
          <div className="flex-1">
            <CardTitle className="text-lg flex items-center gap-2">
              {developer.name}
              <CheckCircle className="h-4 w-4 text-blue-500" />
            </CardTitle>
            <CardDescription className="text-sm font-medium">{developer.title}</CardDescription>
            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center space-x-1">
                <MapPin className="h-3 w-3" />
                <span>{developer.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className={`w-2 h-2 ${getAvailabilityColor(developer.availability)} rounded-full`}></div>
                <span>{getAvailabilityText(developer.availability)}</span>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{developer.rating}</span>
            <span className="text-sm text-gray-500">({developer.completedProjects} projects)</span>
          </div>
          <div className="text-right">
            <span className="text-lg font-bold text-green-600">${developer.hourlyRate}</span>
            <span className="text-sm text-gray-500">/hour</span>
          </div>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">{developer.description}</p>

        <div className="flex flex-wrap gap-2">
          {developer.skills.slice(0, 4).map((skill) => (
            <Badge key={skill} variant="secondary" className="text-xs rounded-full">
              {skill}
            </Badge>
          ))}
          {developer.skills.length > 4 && (
            <Badge variant="outline" className="text-xs rounded-full">
              +{developer.skills.length - 4} more
            </Badge>
          )}
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center space-x-1">
            <Clock className="h-3 w-3" />
            <span>Responds in {developer.responseTime}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4">
          <div className="flex space-x-2">
            {developer.githubUrl && (
              <Button variant="outline" size="icon" className="h-8 w-8 rounded-full bg-transparent" asChild>
                <a href={developer.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="h-3 w-3" />
                </a>
              </Button>
            )}
            {developer.linkedinUrl && (
              <Button variant="outline" size="icon" className="h-8 w-8 rounded-full bg-transparent" asChild>
                <a href={developer.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-3 w-3" />
                </a>
              </Button>
            )}
          </div>
          <Button className="button-hover bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full px-6">
            Contact
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

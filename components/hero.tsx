"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Search, ArrowRight, Code2, Users, Zap, Star, TrendingUp, Play, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export function Hero() {
  const [searchQuery, setSearchQuery] = useState("")

  const testimonials = [
    {
      name: "Zain Ali",
      role: "Frontend Developer",
      image: "/images/profile.jpg",
      text: "Found my dream project in just 2 days!",
    },
    {
      name: "Mike Johnson",
      role: "Startup Founder",
      image: "/images/profile.jpg",
      text: "Amazing developers, quality work delivered on time.",
    },
    {
      name: "Lisa Rodriguez",
      role: "Full Stack Developer",
      image: "/images/profile.jpg",
      text: "Best platform for remote development work.",
    },
  ]

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900/20 animate-gradient"></div>
      <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>

      {/* Background Images */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-64 h-64 opacity-10 dark:opacity-5 rounded-3xl overflow-hidden rotate-12 animate-float">
          <Image src="/images/coding-workspace.jpg" alt="Coding workspace" fill className="object-cover" />
        </div>
        <div
          className="absolute bottom-20 left-10 w-48 h-48 opacity-10 dark:opacity-5 rounded-3xl overflow-hidden -rotate-12 animate-float"
          style={{ animationDelay: "2s" }}
        >
          <Image src="/images/team-collaboration.jpg" alt="Team collaboration" fill className="object-cover" />
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/10 rounded-full blur-xl animate-float"></div>
      <div
        className="absolute top-40 right-20 w-32 h-32 bg-purple-500/10 rounded-full blur-xl animate-float"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute bottom-20 left-20 w-24 h-24 bg-green-500/10 rounded-full blur-xl animate-float"
        style={{ animationDelay: "4s" }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center animate-fade-in">
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Badge variant="secondary" className="px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
              Trusted by 10K+ developers
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <Star className="h-4 w-4 mr-2 text-yellow-500" />
              4.9/5 average rating
            </Badge>
          </div>

          {/* Animated Logo */}
          <div className="flex justify-center mb-12">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-opacity animate-pulse"></div>
              <div className="relative p-8 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 rounded-full animate-float shadow-2xl">
                <Code2 className="h-16 w-16 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 bg-yellow-400 rounded-full p-2 animate-bounce">
                <Star className="h-4 w-4 text-yellow-800" />
              </div>
            </div>
          </div>

          {/* Hero Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="block text-gray-900 dark:text-white">Connect Developers</span>
                <span className="block text-gradient mt-2">With Amazing Projects</span>
              </h1>

              <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Bridge the gap between talented developers and exciting projects.
                <br className="hidden sm:block" />
                Find your next opportunity or discover the perfect developer for your vision.
              </p>
            </div>

            {/* Stats with Icons */}
            <div className="flex flex-wrap justify-center gap-6 sm:gap-8 lg:gap-12 py-8">
              <div className="text-center animate-scale-in" style={{ animationDelay: "0.2s" }}>
                <div className="bg-blue-100 dark:bg-blue-900/50 rounded-2xl p-4 w-16 h-16 mx-auto mb-2">
                  <Users className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400">10K+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Developers</div>
              </div>
              <div className="text-center animate-scale-in" style={{ animationDelay: "0.4s" }}>
                <div className="bg-green-100 dark:bg-green-900/50 rounded-2xl p-4 w-16 h-16 mx-auto mb-2">
                  <Code2 className="h-8 w-8 text-green-600 dark:text-green-400 mx-auto" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-green-600 dark:text-green-400">5K+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Projects</div>
              </div>
              <div className="text-center animate-scale-in" style={{ animationDelay: "0.6s" }}>
                <div className="bg-purple-100 dark:bg-purple-900/50 rounded-2xl p-4 w-16 h-16 mx-auto mb-2">
                  <TrendingUp className="h-8 w-8 text-purple-600 dark:text-purple-400 mx-auto" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-purple-600 dark:text-purple-400">98%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Success Rate</div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto animate-scale-in" style={{ animationDelay: "0.8s" }}>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity"></div>
                <div className="relative glass-effect rounded-2xl p-2">
                  <div className="flex items-center">
                    <Search className="absolute left-6 text-gray-400 h-5 w-5 z-10" />
                    <Input
                      type="text"
                      placeholder="Search for developers, projects, or skills..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-14 pr-4 py-4 text-lg border-0 bg-transparent focus:ring-0 focus:outline-none"
                    />
                    <Button className="button-hover bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl px-6">
                      Search
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center pt-8 animate-scale-in"
              style={{ animationDelay: "1s" }}
            >
              <Button
                asChild
                size="lg"
                className="button-hover bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8 py-4 rounded-2xl shadow-lg shadow-blue-500/25 min-w-[200px]"
              >
                <Link href="/select" className="flex items-center gap-3">
                  Get Started
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="button-hover text-lg px-8 py-4 rounded-2xl glass-effect border-2 min-w-[200px] bg-transparent"
              >
                <Link href="#demo" className="flex items-center gap-3">
                  <Play className="h-5 w-5" />
                  Watch Demo
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-20 animate-fade-in" style={{ animationDelay: "1.2s" }}>
          <div className="text-center mb-8">
            <p className="text-gray-600 dark:text-gray-400 mb-4">Trusted by developers and clients worldwide</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className="glass-effect rounded-2xl p-6 text-center animate-slide-up"
                style={{ animationDelay: `${1.4 + index * 0.2}s` }}
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full overflow-hidden">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="object-cover"
                  />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">{testimonial.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Cards with Images */}
        <div id="features" className="grid md:grid-cols-3 gap-6 lg:gap-8 mt-24 lg:mt-32">
          <div
            className="card-hover glass-effect rounded-3xl overflow-hidden animate-slide-up"
            style={{ animationDelay: "1.2s" }}
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src="/images/dev.jpg"
                alt="Developer workspace"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/80 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3">
                  <Code2 className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
            <div className="p-8 text-center">
              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-4">For Developers</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                Showcase your skills, find exciting projects, and connect with clients who value your expertise.
              </p>
              <div className="flex items-center justify-center text-blue-600 dark:text-blue-400">
                <TrendingUp className="h-4 w-4 mr-2" />
                <span className="text-sm font-medium">Grow Your Career</span>
              </div>
            </div>
          </div>

          <div
            className="card-hover glass-effect rounded-3xl overflow-hidden animate-slide-up"
            style={{ animationDelay: "1.4s" }}
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src="/images/hero-client.jpg"
                alt="Client meeting"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-600/80 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
            <div className="p-8 text-center">
              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-4">For Clients</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                Find the perfect developer for your project. Browse portfolios and connect with top talent.
              </p>
              <div className="flex items-center justify-center text-green-600 dark:text-green-400">
                <Star className="h-4 w-4 mr-2" />
                <span className="text-sm font-medium">Quality Guaranteed</span>
              </div>
            </div>
          </div>

          <div
            className="card-hover glass-effect rounded-3xl overflow-hidden animate-slide-up"
            style={{ animationDelay: "1.6s" }}
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src="/images/success-celebration.jpg"
                alt="Success celebration"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-600/80 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3">
                  <Zap className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
            <div className="p-8 text-center">
              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-4">Fast & Secure</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                Quick matching, secure payments, and reliable project management tools for seamless collaboration.
              </p>
              <div className="flex items-center justify-center text-purple-600 dark:text-purple-400">
                <Zap className="h-4 w-4 mr-2" />
                <span className="text-sm font-medium">Lightning Fast</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

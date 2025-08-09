"use client"

import Link from "next/link"
import Image from "next/image"
import { Code2, Users, ArrowRight, Star, Trophy, Briefcase, Zap, Shield, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function RoleSelection() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900/20 py-20 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
      <div className="absolute top-20 right-20 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16 lg:mb-20 animate-fade-in">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Choose Your <span className="text-gradient">Path</span>
          </h1>
          <p className="text-xl lg:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Select your role to get started with DevConnect and unlock amazing opportunities
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Developer Card */}
          <Link href="/login/developer" className="group animate-slide-up">
            <Card className="h-full card-hover glass-effect border-2 hover:border-blue-500/50 dark:hover:border-blue-400/50 rounded-3xl overflow-hidden">
              {/* Hero Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="/images/hero-developer.jpg"
                  alt="Developer workspace"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-600/90 via-blue-600/50 to-transparent"></div>
                <div className="absolute top-4 right-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                    <Code2 className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4">
                  <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">I'm a Developer</h2>
                  <p className="text-blue-100 text-sm">Build amazing projects</p>
                </div>
              </div>

              <CardContent className="p-8 lg:p-10 relative">
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-2xl"></div>

                <div className="relative">
                  <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed text-lg">
                    Showcase your skills, build your portfolio, and connect with clients looking for talented developers
                    like you.
                  </p>

                  <div className="flex items-center justify-center text-blue-600 dark:text-blue-400 font-semibold text-lg group-hover:text-blue-700 dark:group-hover:text-blue-300 mb-8">
                    Get Started as Developer
                    <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform" />
                  </div>

                  {/* Feature Grid */}
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    <div className="text-center">
                      <div className="bg-blue-50 dark:bg-blue-900/50 rounded-2xl p-4 mb-3 group-hover:bg-blue-100 dark:group-hover:bg-blue-800/50 transition-colors">
                        <Briefcase className="h-6 w-6 text-blue-600 dark:text-blue-400 mx-auto" />
                      </div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Build Portfolio</span>
                    </div>
                    <div className="text-center">
                      <div className="bg-blue-50 dark:bg-blue-900/50 rounded-2xl p-4 mb-3 group-hover:bg-blue-100 dark:group-hover:bg-blue-800/50 transition-colors">
                        <Star className="h-6 w-6 text-blue-600 dark:text-blue-400 mx-auto" />
                      </div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Find Projects</span>
                    </div>
                    <div className="text-center">
                      <div className="bg-blue-50 dark:bg-blue-900/50 rounded-2xl p-4 mb-3 group-hover:bg-blue-100 dark:group-hover:bg-blue-800/50 transition-colors">
                        <Trophy className="h-6 w-6 text-blue-600 dark:text-blue-400 mx-auto" />
                      </div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Earn Money</span>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <Zap className="h-4 w-4 mr-3 text-blue-500" />
                      <span>Remote work opportunities</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <Clock className="h-4 w-4 mr-3 text-blue-500" />
                      <span>Flexible working hours</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <Shield className="h-4 w-4 mr-3 text-blue-500" />
                      <span>Secure payments guaranteed</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-center gap-3">
                    <span className="px-4 py-2 bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                      $50-150/hr
                    </span>
                    <span className="px-4 py-2 bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                      Top 1% Talent
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* User/Client Card */}
          <Link href="/login/user" className="group animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Card className="h-full card-hover glass-effect border-2 hover:border-green-500/50 dark:hover:border-green-400/50 rounded-3xl overflow-hidden">
              {/* Hero Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="/images/hero-client.jpg"
                  alt="Client meeting"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-600/90 via-green-600/50 to-transparent"></div>
                <div className="absolute top-4 right-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4">
                  <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">I'm a Client</h2>
                  <p className="text-green-100 text-sm">Find perfect developers</p>
                </div>
              </div>

              <CardContent className="p-8 lg:p-10 relative">
                {/* Background decoration */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-full blur-2xl"></div>

                <div className="relative">
                  <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed text-lg">
                    Post your projects, browse developer profiles, and find the perfect talent to bring your ideas to
                    life.
                  </p>

                  <div className="flex items-center justify-center text-green-600 dark:text-green-400 font-semibold text-lg group-hover:text-green-700 dark:group-hover:text-green-300 mb-8">
                    Get Started as Client
                    <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform" />
                  </div>

                  {/* Feature Grid */}
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    <div className="text-center">
                      <div className="bg-green-50 dark:bg-green-900/50 rounded-2xl p-4 mb-3 group-hover:bg-green-100 dark:group-hover:bg-green-800/50 transition-colors">
                        <Briefcase className="h-6 w-6 text-green-600 dark:text-green-400 mx-auto" />
                      </div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Post Projects</span>
                    </div>
                    <div className="text-center">
                      <div className="bg-green-50 dark:bg-green-900/50 rounded-2xl p-4 mb-3 group-hover:bg-green-100 dark:group-hover:bg-green-800/50 transition-colors">
                        <Star className="h-6 w-6 text-green-600 dark:text-green-400 mx-auto" />
                      </div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Find Talent</span>
                    </div>
                    <div className="text-center">
                      <div className="bg-green-50 dark:bg-green-900/50 rounded-2xl p-4 mb-3 group-hover:bg-green-100 dark:group-hover:bg-green-800/50 transition-colors">
                        <Trophy className="h-6 w-6 text-green-600 dark:text-green-400 mx-auto" />
                      </div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Manage Projects</span>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <Zap className="h-4 w-4 mr-3 text-green-500" />
                      <span>Fast project delivery</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <Shield className="h-4 w-4 mr-3 text-green-500" />
                      <span>Quality work guaranteed</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <Clock className="h-4 w-4 mr-3 text-green-500" />
                      <span>24/7 project support</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-center gap-3">
                    <span className="px-4 py-2 bg-green-50 dark:bg-green-900/50 text-green-700 dark:text-green-300 rounded-full text-sm font-medium">
                      Vetted Talent
                    </span>
                    <span className="px-4 py-2 bg-green-50 dark:bg-green-900/50 text-green-700 dark:text-green-300 rounded-full text-sm font-medium">
                      Money Back
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Success Stories */}
        <div className="mt-20 text-center animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Join thousands of successful collaborations
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">2.5M+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">$50M+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Paid to Developers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">4.9★</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Smartphone, Users, BookOpen, Star, IndianRupee } from "lucide-react"
import Link from "next/link"
import { HeroSection } from "@/components/hero-section"
import { LearningPathCategories } from "@/components/learning-path-categories"

export default function Home() {

  const utilityFeatures = [
    {
      icon: <BookOpen className="h-8 w-8 text-blue-500" />,
      title: "Concept Clarity Focus",
      description: "We focus on understanding concepts, not exam guarantees or rank promises"
    },
    {
      icon: <IndianRupee className="h-8 w-8 text-green-500" />,
      title: "₹99/Month Utility Model",
      description: "Affordable learning utility like UPI - accessible to every Indian"
    },
    {
      icon: <Users className="h-8 w-8 text-purple-500" />,
      title: "Complete Learning Ecosystem",
      description: "School + College + Skills + Career - all in one platform"
    },
    {
      icon: <Smartphone className="h-8 w-8 text-orange-500" />,
      title: "India-First Design",
      description: "Built for Indian students with local context and practical relevance"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Learning Path Categories */}
      <section className="bg-white py-16">
        <LearningPathCategories />
      </section>

      {/* Utility Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <Badge variant="secondary" className="text-sm md:text-base px-4 py-2">
              🧠 Learning Utility Philosophy
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Why We're Different
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're not a coaching center. We're a learning utility focused on foundation building.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {utilityFeatures.map((feature, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <CardTitle className="text-lg mb-2">{feature.title}</CardTitle>
                <CardDescription className="text-gray-600">
                  {feature.description}
                </CardDescription>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What We Provide vs What We Avoid */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our Learning Philosophy
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Clear boundaries that keep us focused on what matters most - your learning
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="text-green-800 flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                What We Provide
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2"></div>
                <span className="text-green-700">Concept clarity and foundation strengthening</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2"></div>
                <span className="text-green-700">Revision and deep understanding</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2"></div>
                <span className="text-green-700">Short concept videos (5-10 mins)</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2"></div>
                <span className="text-green-700">Animated explanations and simple examples</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2"></div>
                <span className="text-green-700">Chapter-wise structure for systematic learning</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="text-red-800 flex items-center gap-2">
                ✕ What We Avoid
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2"></div>
                <span className="text-red-700">Exam guarantees and rank promises</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2"></div>
                <span className="text-red-700">Board-specific coaching claims</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2"></div>
                <span className="text-red-700">Model papers and predictions</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2"></div>
                <span className="text-red-700">"90% guarantee" marketing claims</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2"></div>
                <span className="text-red-700">University-specific syllabus promises</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="space-y-6">
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              🚀 Join the Learning Revolution
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Start Your Learning Journey?
            </h2>
            <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
              Join thousands of learners across India who are building their future with INR99.Academy
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/subscription">
                <Button size="lg" variant="secondary" className="px-8 py-4 text-lg">
                  Start Learning at ₹99/month
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg">
                Explore Learning Paths
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4">
            <h3 className="text-2xl font-bold">INR99.Academy</h3>
            <p className="text-gray-400">
              India's Learning Infrastructure - As reliable as UPI
            </p>
            <p className="text-sm text-gray-500 max-w-2xl mx-auto">
              This platform provides conceptual learning and academic support. 
              It is not affiliated with any board, university, or examination authority.
            </p>
            <div className="flex justify-center space-x-6 text-sm text-gray-400">
              <span>© 2024 INR99.Academy</span>
              <span>•</span>
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
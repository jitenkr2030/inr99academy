"use client"

import { useState } from 'react'
import { PaymentProcessor } from "@/components/payment-processor"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, IndianRupee, Star } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/contexts/auth-context"

interface SubscriptionPlan {
  id: string
  name: string
  price: number
  duration: string
  features: string[]
  popular?: boolean
  originalPrice?: number
}

export default function SubscriptionPage() {
  const [showPayment, setShowPayment] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<string>('monthly')
  const { toast } = useToast()
  const { isAuthenticated } = useAuth()

  const subscriptionPlans: SubscriptionPlan[] = [
    {
      id: 'monthly',
      name: 'Monthly Plan',
      price: 99,
      duration: 'month',
      features: [
        'Everything included - School + College + Career + Business',
        'All 18 learning categories',
        'Mobile & desktop access',
        'Progress tracking',
        'Community access',
        'Cancel anytime'
      ]
    },
    {
      id: 'quarterly',
      name: 'Quarterly Plan',
      price: 249,
      duration: 'quarter',
      features: [
        'Everything in Monthly',
        'Save ₹47 vs monthly',
        'Priority support',
        'Download certificates',
        'Early access to new content'
      ]
    },
    {
      id: 'yearly',
      name: 'Yearly Plan',
      price: 999,
      duration: 'year',
      features: [
        'Everything in Quarterly',
        'Save ₹189 vs monthly',
        'Offline access',
        '1-on-1 mentoring',
        'Exclusive workshops',
        'Priority customer support'
      ],
      popular: true
    }
  ]

  const handlePaymentSuccess = () => {
    toast({
      title: "Subscription Activated!",
      description: "Welcome to INR99.Academy! Your learning journey begins now."
    })
    setShowPayment(false)
    // Redirect to dashboard or courses page
    setTimeout(() => {
      window.location.href = '/dashboard'
    }, 2000)
  }

  const handleSubscribe = (planId: string) => {
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please login to subscribe",
        variant: "destructive"
      })
      return
    }
    setSelectedPlan(planId)
    setShowPayment(true)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount)
  }

  if (showPayment) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Complete Your Subscription
              </h1>
              <p className="text-lg text-gray-600">
                Choose your preferred payment method to activate your subscription
              </p>
            </div>
            <PaymentProcessor
              amount={subscriptionPlans.find(p => p.id === selectedPlan)?.price || 99}
              type="SUBSCRIPTION"
              onSuccess={handlePaymentSuccess}
              onCancel={() => setShowPayment(false)}
            />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="mb-6">
              <Badge variant="secondary" className="text-lg px-4 py-2 mb-4">
                🚀 India's Learning Utility - Just ₹99/month
              </Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              One Subscription = 
              <span className="text-orange-500 block">Everything</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Access School Learning (Class 1-12) + College Foundation + Career Skills + Money & Business. 
              All 18 learning categories included. No per-course pricing, no hidden fees.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <div className="flex items-center gap-2 bg-green-100 text-green-800 px-3 py-2 rounded-full">
                <CheckCircle className="h-4 w-4" />
                <span className="text-sm font-medium">No per-course pricing</span>
              </div>
              <div className="flex items-center gap-2 bg-blue-100 text-blue-800 px-3 py-2 rounded-full">
                <CheckCircle className="h-4 w-4" />
                <span className="text-sm font-medium">Cancel anytime</span>
              </div>
              <div className="flex items-center gap-2 bg-purple-100 text-purple-800 px-3 py-2 rounded-full">
                <CheckCircle className="h-4 w-4" />
                <span className="text-sm font-medium">Family sharing</span>
              </div>
            </div>
          </div>

          {/* Subscription Plans */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {subscriptionPlans.map((plan) => (
              <Card
                key={plan.id}
                className={`relative overflow-hidden transition-all hover:shadow-lg ${
                  plan.popular ? 'border-orange-500 ring-2 ring-orange-200' : 'border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-orange-500 text-white px-4 py-1 text-sm font-medium">
                    <Star className="inline h-4 w-4 mr-1" />
                    Most Popular
                  </div>
                )}
                
                <CardHeader className="text-center pb-6">
                  <div className="mb-4">
                    <div className="flex items-center justify-center gap-1">
                      <IndianRupee className="h-6 w-6 text-orange-500" />
                      <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                      <span className="text-gray-500">/{plan.duration}</span>
                    </div>
                    {plan.id === 'yearly' && (
                      <div className="flex items-center justify-center gap-2 mt-2">
                        <span className="text-lg text-gray-400 line-through">
                          ₹1,188
                        </span>
                        <Badge variant="destructive" className="text-xs">
                          Save ₹189
                        </Badge>
                      </div>
                    )}
                    {plan.id === 'quarterly' && (
                      <div className="flex items-center justify-center gap-2 mt-2">
                        <span className="text-lg text-gray-400 line-through">
                          ₹297
                        </span>
                        <Badge variant="destructive" className="text-xs">
                          Save ₹48
                        </Badge>
                      </div>
                    )}
                  </div>
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button
                    size="lg"
                    className={`w-full ${
                      plan.popular 
                        ? 'bg-orange-500 hover:bg-orange-600 text-white' 
                        : 'bg-gray-900 hover:bg-gray-800 text-white'
                    }`}
                    onClick={() => handleSubscribe(plan.id)}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Features Comparison */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Plan Comparison</CardTitle>
              <CardDescription className="text-center">
                See what's included in each plan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Feature</th>
                      <th className="text-center py-3 px-4">Monthly</th>
                      <th className="text-center py-3 px-4">Quarterly</th>
                      <th className="text-center py-3 px-4">Yearly</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="py-3 px-4 font-semibold">School Learning (Class 1-12)</td>
                      <td className="text-center py-3 px-4">✓ All Classes</td>
                      <td className="text-center py-3 px-4">✓ All Classes</td>
                      <td className="text-center py-3 px-4">✓ All Classes</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold">College Foundation</td>
                      <td className="text-center py-3 px-4">✓ All Degrees</td>
                      <td className="text-center py-3 px-4">✓ All Degrees</td>
                      <td className="text-center py-3 px-4">✓ All Degrees</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold">Career & Skills</td>
                      <td className="text-center py-3 px-4">✓ All Categories</td>
                      <td className="text-center py-3 px-4">✓ All Categories</td>
                      <td className="text-center py-3 px-4">✓ All Categories</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold">Money & Business</td>
                      <td className="text-center py-3 px-4">✓ All Topics</td>
                      <td className="text-center py-3 px-4">✓ All Topics</td>
                      <td className="text-center py-3 px-4">✓ All Topics</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold">18 Learning Categories</td>
                      <td className="text-center py-3 px-4">✓ Complete Access</td>
                      <td className="text-center py-3 px-4">✓ Complete Access</td>
                      <td className="text-center py-3 px-4">✓ Complete Access</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4">Mobile App Access</td>
                      <td className="text-center py-3 px-4">✓</td>
                      <td className="text-center py-3 px-4">✓</td>
                      <td className="text-center py-3 px-4">✓</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4">Progress Tracking</td>
                      <td className="text-center py-3 px-4">✓</td>
                      <td className="text-center py-3 px-4">✓</td>
                      <td className="text-center py-3 px-4">✓</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4">Community Access</td>
                      <td className="text-center py-3 px-4">✓</td>
                      <td className="text-center py-3 px-4">✓</td>
                      <td className="text-center py-3 px-4">✓</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4">Certificates</td>
                      <td className="text-center py-3 px-4">✓ Basic</td>
                      <td className="text-center py-3 px-4">✓ Premium</td>
                      <td className="text-center py-3 px-4">✓ Premium</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4">Priority Support</td>
                      <td className="text-center py-3 px-4">✗</td>
                      <td className="text-center py-3 px-4">✓</td>
                      <td className="text-center py-3 px-4">✓</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4">Offline Access</td>
                      <td className="text-center py-3 px-4">✗</td>
                      <td className="text-center py-3 px-4">✗</td>
                      <td className="text-center py-3 px-4">✓</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4">1-on-1 Mentoring</td>
                      <td className="text-center py-3 px-4">✗</td>
                      <td className="text-center py-3 px-4">✗</td>
                      <td className="text-center py-3 px-4">✓</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Money Back Guarantee */}
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="bg-green-100 text-green-800 p-3 rounded-full">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold">30-Day Money Back Guarantee</h3>
                </div>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Not satisfied with your learning experience? Get a full refund within 30 days of purchase. 
                  No questions asked, no hassle.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
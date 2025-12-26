"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Award, Download, ExternalLink, CheckCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/contexts/auth-context"
import { createAuthToken } from "@/lib/auth"

interface CertificateData {
  id: string
  certificateNumber: string
  issuedAt: string
  verified: boolean
  verificationUrl: string
  course: {
    title: string
    description: string
    difficulty: string
  }
  user: {
    name: string
    email: string
  }
}

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<CertificateData[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()
  const { user, isAuthenticated } = useAuth()

  useEffect(() => {
    if (isAuthenticated && user) {
      fetchCertificates()
    } else {
      setLoading(false)
    }
  }, [isAuthenticated, user])

  const fetchCertificates = async () => {
    if (!user) return

    try {
      const token = createAuthToken(user)
      const response = await fetch('/api/certificates', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setCertificates(data)
      } else {
        toast({
          title: "Error",
          description: "Failed to fetch certificates",
          variant: "destructive"
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch certificates",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const downloadCertificate = (certificate: CertificateData) => {
    // In a real implementation, this would generate a PDF
    const certificateData = {
      certificateNumber: certificate.certificateNumber,
      studentName: certificate.user.name,
      courseName: certificate.course.title,
      issueDate: new Date(certificate.issuedAt).toLocaleDateString(),
      verificationUrl: certificate.verificationUrl
    }

    const blob = new Blob([JSON.stringify(certificateData, null, 2)], {
      type: 'application/json'
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `certificate-${certificate.certificateNumber}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    toast({
      title: "Certificate Downloaded",
      description: "Your certificate has been downloaded successfully"
    })
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'BEGINNER':
        return 'bg-green-100 text-green-800'
      case 'INTERMEDIATE':
        return 'bg-yellow-100 text-yellow-800'
      case 'ADVANCED':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <Award className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Authentication Required</h1>
          <p className="text-gray-600 mb-6">
            Please log in to view your certificates
          </p>
          <Button
            onClick={() => window.location.href = '/'}
            className="bg-orange-500 hover:bg-orange-600 text-white"
          >
            Go to Login
          </Button>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-4 mb-8">
          <div className="flex items-center justify-center gap-2">
            <Award className="h-8 w-8 text-orange-500" />
            <h1 className="text-3xl font-bold text-gray-900">My Certificates</h1>
          </div>
          <p className="text-lg text-gray-600">
            View and download your course completion certificates
          </p>
        </div>

        {/* Certificates Grid */}
        {certificates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificates.map((certificate) => (
              <Card key={certificate.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getDifficultyColor(certificate.course.difficulty)}>
                      {certificate.course.difficulty}
                    </Badge>
                    <div className="flex items-center gap-1">
                      {certificate.verified ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <Award className="h-4 w-4 text-orange-500" />
                      )}
                      <span className="text-sm text-gray-500">
                        {certificate.verified ? 'Verified' : 'Pending'}
                      </span>
                    </div>
                  </div>
                  <CardTitle className="text-xl">{certificate.course.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {certificate.course.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Certificate Number:</span>
                      <span className="font-mono text-xs">{certificate.certificateNumber}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Issued Date:</span>
                      <span>{new Date(certificate.issuedAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Student:</span>
                      <span>{certificate.user.name}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => downloadCertificate(certificate)}
                      className="flex-1"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(certificate.verificationUrl, '_blank')}
                      className="flex-1"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Verify
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Award className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No certificates yet</h3>
            <p className="text-gray-600 mb-6">
              Complete courses to earn your certificates
            </p>
            <Button
              onClick={() => window.location.href = '/courses'}
              className="bg-orange-500 hover:bg-orange-600 text-white"
            >
              Browse Courses
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
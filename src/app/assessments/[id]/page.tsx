"use client"

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { AssessmentPlayer } from '@/components/assessment-player'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  ArrowLeft, 
  Target, 
  Clock, 
  BookOpen, 
  AlertTriangle,
  CheckCircle,
  Trophy
} from "lucide-react"
import Link from "next/link"

interface Assessment {
  id: string
  title: string
  type: 'QUIZ' | 'PRACTICE' | 'SCENARIO'
  course: {
    id: string
    title: string
  }
  lesson?: {
    id: string
    title: string
  }
  questions: Array<{
    id: string
    question: string
    type: 'MULTIPLE_CHOICE' | 'TRUE_FALSE' | 'SHORT_ANSWER'
    options?: string[]
    explanation?: string
  }>
  alreadyCompleted?: boolean
  previousScore?: number
}

interface AssessmentResult {
  id: string
  score: number
  correctAnswers: number
  totalQuestions: number
  passed: boolean
  assessment: {
    id: string
    title: string
    type: string
  }
}

export default function AssessmentPage() {
  const params = useParams()
  const router = useRouter()
  const { isAuthenticated } = useAuth()
  const assessmentId = params.id as string
  
  const [assessment, setAssessment] = useState<Assessment | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showPlayer, setShowPlayer] = useState(false)
  const [result, setResult] = useState<AssessmentResult | null>(null)

  useEffect(() => {
    if (isAuthenticated) {
      fetchAssessment()
    }
  }, [isAuthenticated, assessmentId])

  const fetchAssessment = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`/api/assessments/${assessmentId}`)
      const data = await response.json()

      if (data.success) {
        setAssessment(data.assessment)
      } else {
        setError(data.message || 'Failed to load assessment')
      }
    } catch (error) {
      console.error('Fetch assessment error:', error)
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleStartAssessment = () => {
    setShowPlayer(true)
    setResult(null)
  }

  const handleAssessmentComplete = (assessmentResult: AssessmentResult) => {
    setResult(assessmentResult)
    setShowPlayer(false)
  }

  const handleExit = () => {
    router.back()
  }

  const getAssessmentTypeColor = (type: string) => {
    switch (type) {
      case 'QUIZ':
        return 'bg-blue-100 text-blue-800'
      case 'PRACTICE':
        return 'bg-green-100 text-green-800'
      case 'SCENARIO':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatTime = (minutes: number) => {
    return `${minutes} min`
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <AlertTriangle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Login Required</h2>
          <p className="text-gray-600 mb-6">Please login to access assessments and track your progress.</p>
          <Button onClick={() => router.push('/courses')}>
            Back to Courses
          </Button>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="flex gap-4 justify-center">
            <Button variant="outline" onClick={fetchAssessment}>
              Try Again
            </Button>
            <Button onClick={() => router.push('/courses')}>
              Back to Courses
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (!assessment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Assessment not found</h2>
          <Button onClick={() => router.push('/courses')}>
            Back to Courses
          </Button>
        </div>
      </div>
    )
  }

  if (showPlayer) {
    return (
      <AssessmentPlayer
        assessment={assessment}
        onComplete={handleAssessmentComplete}
        onExit={handleExit}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Link href={`/courses/${assessment.course.id}`}>
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Course
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{assessment.title}</h1>
              <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                <span className="flex items-center gap-1">
                  <BookOpen className="h-4 w-4" />
                  {assessment.course.title}
                </span>
                {assessment.lesson && (
                  <span>Lesson: {assessment.lesson.title}</span>
                )}
                <Badge className={getAssessmentTypeColor(assessment.type)}>
                  {assessment.type}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {result ? (
            <Card>
              <CardHeader className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                  <Trophy className="h-10 w-10 text-green-600" />
                </div>
                <CardTitle className="text-2xl">Assessment Complete</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    {Math.round(result.score)}%
                  </div>
                  <Badge 
                    variant={result.passed ? "default" : "destructive"}
                    className="text-lg px-4 py-2"
                  >
                    {result.passed ? "PASSED" : "FAILED"}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600">
                      {result.correctAnswers}
                    </div>
                    <div className="text-sm text-gray-600">Correct Answers</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">
                      {result.totalQuestions}
                    </div>
                    <div className="text-sm text-gray-600">Total Questions</div>
                  </div>
                </div>

                {result.passed && (
                  <Alert className="border-green-200 bg-green-50">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      Congratulations! You have successfully completed the assessment.
                    </AlertDescription>
                  </Alert>
                )}

                <div className="flex gap-4">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={handleStartAssessment}
                  >
                    Retake Assessment
                  </Button>
                  <Button 
                    className="flex-1"
                    onClick={() => router.push(`/courses/${assessment.course.id}`)}
                  >
                    Continue Learning
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Assessment Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 mb-1">
                        {assessment.questions.length}
                      </div>
                      <div className="text-sm text-gray-600">Questions</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 mb-1">
                        {formatTime(assessment.questions.length)}
                      </div>
                      <div className="text-sm text-gray-600">Time Limit</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900 mb-1">
                        70%
                      </div>
                      <div className="text-sm text-gray-600">Passing Score</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Assessment Type:</h3>
                    <Badge className={getAssessmentTypeColor(assessment.type)}>
                      {assessment.type}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Instructions:</h3>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>Read each question carefully before answering</li>
                      <li>You can navigate between questions using the Previous/Next buttons</li>
                      <li>Your progress is saved automatically</li>
                      <li>You need 70% or higher to pass</li>
                      <li>Once submitted, you cannot change your answers</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {assessment.alreadyCompleted && assessment.previousScore && (
                <Alert>
                  <Clock className="h-4 w-4" />
                  <AlertDescription>
                    You previously completed this assessment with a score of {Math.round(assessment.previousScore)}%. 
                    You can retake it to improve your score.
                  </AlertDescription>
                </Alert>
              )}

              <div className="text-center">
                <Button 
                  size="lg" 
                  onClick={handleStartAssessment}
                  className="px-8 py-4 text-lg"
                >
                  Start Assessment
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
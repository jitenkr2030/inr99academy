"use client"

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  BookOpen, 
  Clock, 
  Trophy, 
  Target, 
  TrendingUp, 
  Calendar,
  Award,
  CheckCircle,
  Star,
  Filter,
  Download
} from "lucide-react"

interface LearningStats {
  totalCoursesEnrolled: number
  completedCourses: number
  totalTimeSpent: number
  averageScore: number
  totalBadges: number
}

interface Badge {
  id: string
  badge: {
    id: string
    name: string
    description: string
    icon?: string
    color?: string
  }
  earnedAt: string
}

interface TimelineEvent {
  id: string
  type: 'course_completed' | 'course_progress' | 'assessment_completed' | 'badge_earned'
  title: string
  description: string
  timestamp: string
  data: any
}

interface RecentActivity {
  id: string
  course: {
    id: string
    title: string
    thumbnail?: string
    difficulty: string
    learningPath?: {
      id: string
      title: string
      color: string
    }
  }
  progress: number
  timeSpent: number
  completed: boolean
  lastAccess: string
}

interface LearningLedger {
  stats: LearningStats
  recentActivity: RecentActivity[]
  badges: Badge[]
  timeline: TimelineEvent[]
}

export default function LearningLedgerPage() {
  const { user, isAuthenticated } = useAuth()
  const [ledgerData, setLedgerData] = useState<LearningLedger | null>(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'courses' | 'assessments' | 'badges'>('all')

  useEffect(() => {
    if (isAuthenticated && user) {
      fetchLearningLedger()
    }
  }, [isAuthenticated, user])

  const fetchLearningLedger = async () => {
    if (!user) return

    setLoading(true)
    try {
      const response = await fetch(`/api/learning-ledger?userId=${user.id}`)
      const data = await response.json()

      if (data.success) {
        setLedgerData(data.learningLedger)
      }
    } catch (error) {
      console.error('Fetch learning ledger error:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDuration = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes} min`
    }
    const hours = Math.floor(minutes / 60)
    const remainingMinutes = minutes % 60
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const formatRelativeTime = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) return 'Yesterday'
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`
    return `${Math.floor(diffDays / 365)} years ago`
  }

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'course_completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'course_progress':
        return <BookOpen className="h-5 w-5 text-blue-500" />
      case 'assessment_completed':
        return <Target className="h-5 w-5 text-purple-500" />
      case 'badge_earned':
        return <Award className="h-5 w-5 text-yellow-500" />
      default:
        return <Star className="h-5 w-5 text-gray-500" />
    }
  }

  const getEventColor = (type: string) => {
    switch (type) {
      case 'course_completed':
        return 'border-green-200 bg-green-50'
      case 'course_progress':
        return 'border-blue-200 bg-blue-50'
      case 'assessment_completed':
        return 'border-purple-200 bg-purple-50'
      case 'badge_earned':
        return 'border-yellow-200 bg-yellow-50'
      default:
        return 'border-gray-200 bg-gray-50'
    }
  }

  const filteredTimeline = ledgerData?.timeline.filter(event => {
    if (filter === 'all') return true
    if (filter === 'courses') return event.type.includes('course')
    if (filter === 'assessments') return event.type === 'assessment_completed'
    if (filter === 'badges') return event.type === 'badge_earned'
    return true
  }) || []

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Please login to view your learning ledger</h2>
          <p className="text-gray-600 mb-6">Access your skill history and learning timeline</p>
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

  if (!ledgerData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No learning data found</h2>
          <p className="text-gray-600 mb-6">Start learning to build your skill history</p>
        </div>
      </div>
    )
  }

  const { stats, recentActivity, badges, timeline } = ledgerData

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Learning Ledger
            </h1>
            <p className="text-lg text-gray-600">
              Your complete skill history and learning journey timeline
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-4 text-center">
                <BookOpen className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">{stats.totalCoursesEnrolled}</div>
                <div className="text-sm text-gray-600">Courses</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">{stats.completedCourses}</div>
                <div className="text-sm text-gray-600">Completed</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <Clock className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">{formatDuration(stats.totalTimeSpent)}</div>
                <div className="text-sm text-gray-600">Time Spent</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <Target className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">{stats.averageScore}%</div>
                <div className="text-sm text-gray-600">Avg Score</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">{stats.totalBadges}</div>
                <div className="text-sm text-gray-600">Badges</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="timeline" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="badges">Badges</TabsTrigger>
            <TabsTrigger value="activity">Recent Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="timeline" className="mt-8">
            <div className="max-w-4xl mx-auto">
              {/* Filter Controls */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Learning Timeline</h2>
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-gray-500" />
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value as any)}
                    className="border border-gray-300 rounded-md px-3 py-1 text-sm"
                  >
                    <option value="all">All Events</option>
                    <option value="courses">Courses</option>
                    <option value="assessments">Assessments</option>
                    <option value="badges">Badges</option>
                  </select>
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-4">
                {filteredTimeline.map((event, index) => (
                  <div key={event.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getEventColor(event.type)}`}>
                        {getEventIcon(event.type)}
                      </div>
                      {index < filteredTimeline.length - 1 && (
                        <div className="w-0.5 h-full bg-gray-200 mt-2"></div>
                      )}
                    </div>
                    
                    <Card className={`flex-1 ${getEventColor(event.type)}`}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 mb-1">{event.title}</h3>
                            <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span>{formatDate(event.timestamp)}</span>
                              <span>•</span>
                              <span>{formatRelativeTime(event.timestamp)}</span>
                            </div>
                          </div>
                          
                          {event.type === 'badge_earned' && (
                            <div className="flex items-center gap-2">
                              <div className={`w-8 h-8 rounded-full ${event.data.badgeColor || 'bg-yellow-100'} flex items-center justify-center`}>
                                {event.data.badgeIcon || <Award className="h-4 w-4" />}
                              </div>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>

              {filteredTimeline.length === 0 && (
                <div className="text-center py-12">
                  <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No events found</h3>
                  <p className="text-gray-600">Try adjusting your filter or start learning to see your timeline.</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="badges" className="mt-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Skill Badges</h2>
              
              {badges.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {badges.map((badge) => (
                    <Card key={badge.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6 text-center">
                        <div className={`w-16 h-16 rounded-full ${badge.badge.color || 'bg-yellow-100'} flex items-center justify-center mx-auto mb-4`}>
                          {badge.badge.icon || <Award className="h-8 w-8" />}
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-2">{badge.badge.name}</h3>
                        <p className="text-sm text-gray-600 mb-4">{badge.badge.description}</p>
                        <div className="text-xs text-gray-500">
                          Earned on {formatDate(badge.earnedAt)}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Trophy className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No badges earned yet</h3>
                  <p className="text-gray-600">Complete courses and assessments to earn skill badges.</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="activity" className="mt-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>
              
              {recentActivity.length > 0 ? (
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <Card key={activity.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                            {activity.course.thumbnail ? (
                              <img 
                                src={activity.course.thumbnail} 
                                alt={activity.course.title}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-100 to-green-100">
                                <BookOpen className="h-6 w-6 text-orange-500" />
                              </div>
                            )}
                          </div>
                          
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 mb-1">{activity.course.title}</h3>
                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {formatDuration(activity.timeSpent)}
                              </span>
                              {activity.course.learningPath && (
                                <Badge className={`${activity.course.learningPath.color} text-white text-xs`}>
                                  {activity.course.learningPath.title}
                                </Badge>
                              )}
                              <Badge className={activity.completed ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}>
                                {activity.completed ? 'Completed' : 'In Progress'}
                              </Badge>
                            </div>
                            <div className="text-xs text-gray-500">
                              Last accessed: {formatDate(activity.lastAccess)}
                            </div>
                          </div>
                          
                          <div className="text-right">
                            {activity.completed ? (
                              <CheckCircle className="h-6 w-6 text-green-500" />
                            ) : (
                              <div className="text-sm font-medium text-blue-600">
                                {Math.round(activity.progress)}%
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No recent activity</h3>
                  <p className="text-gray-600">Start learning to see your activity history.</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Export Options */}
      <div className="bg-white border-t mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Export Your Learning Data</h3>
              <p className="text-sm text-gray-600">Download your complete learning history for your records</p>
            </div>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Ledger
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
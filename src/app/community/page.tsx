"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  MessageCircle, 
  Search, 
  Plus, 
  Pin, 
  Clock, 
  User,
  BookOpen,
  Filter,
  ArrowRight
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/contexts/auth-context"
import { createAuthToken } from "@/lib/auth"
import Link from "next/link"

interface Discussion {
  id: string
  title: string
  content: string
  isPinned: boolean
  createdAt: string
  user: {
    id: string
    name: string
    avatar?: string
  }
  course: {
    id: string
    title: string
  }
  _count: {
    replies: number
  }
  replies: Array<{
    id: string
    content: string
    createdAt: string
    user: {
      id: string
      name: string
      avatar?: string
    }
  }>
}

interface Course {
  id: string
  title: string
}

export default function CommunityPage() {
  const [discussions, setDiscussions] = useState<Discussion[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('all')
  const [showNewDiscussion, setShowNewDiscussion] = useState(false)
  const [newDiscussion, setNewDiscussion] = useState({
    title: '',
    content: '',
    courseId: ''
  })
  const [submitting, setSubmitting] = useState(false)
  const { toast } = useToast()
  const { user, isAuthenticated } = useAuth()

  useEffect(() => {
    fetchDiscussions()
    fetchCourses()
  }, [])

  const fetchDiscussions = async () => {
    try {
      const response = await fetch('/api/discussions')
      if (response.ok) {
        const data = await response.json()
        setDiscussions(data.discussions)
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch discussions",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const fetchCourses = async () => {
    try {
      const response = await fetch('/api/courses')
      if (response.ok) {
        const data = await response.json()
        if (data.courses) {
          setCourses(data.courses)
        }
      }
    } catch (error) {
      console.error('Error fetching courses:', error)
    }
  }

  const handleSubmitDiscussion = async () => {
    if (!isAuthenticated || !user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to create a discussion",
        variant: "destructive"
      })
      return
    }

    if (!newDiscussion.title.trim() || !newDiscussion.content.trim() || !newDiscussion.courseId) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields",
        variant: "destructive"
      })
      return
    }

    setSubmitting(true)
    try {
      const token = createAuthToken(user)
      const response = await fetch('/api/discussions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: newDiscussion.title.trim(),
          content: newDiscussion.content.trim(),
          courseId: newDiscussion.courseId
        })
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Discussion created successfully"
        })
        setNewDiscussion({ title: '', content: '', courseId: '' })
        setShowNewDiscussion(false)
        fetchDiscussions()
      } else {
        const error = await response.json()
        toast({
          title: "Error",
          description: error.error || "Failed to create discussion",
          variant: "destructive"
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create discussion",
        variant: "destructive"
      })
    } finally {
      setSubmitting(false)
    }
  }

  const filteredDiscussions = discussions.filter(discussion => {
    const matchesSearch = discussion.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         discussion.content.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCourse = selectedCourse === 'all' || discussion.course.id === selectedCourse
    return matchesSearch && matchesCourse
  })

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    if (diffInHours < 48) return 'Yesterday'
    return date.toLocaleDateString()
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
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-4 mb-8">
          <div className="flex items-center justify-center gap-2">
            <MessageCircle className="h-8 w-8 text-orange-500" />
            <h1 className="text-3xl font-bold text-gray-900">Community Discussions</h1>
          </div>
          <p className="text-lg text-gray-600">
            Connect with fellow learners, ask questions, and share knowledge
          </p>
        </div>

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search discussions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Select value={selectedCourse} onValueChange={setSelectedCourse}>
              <SelectTrigger className="w-[200px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by course" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Courses</SelectItem>
                {courses.map((course) => (
                  <SelectItem key={course.id} value={course.id}>
                    {course.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              onClick={() => setShowNewDiscussion(true)}
              className="bg-orange-500 hover:bg-orange-600 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Discussion
            </Button>
          </div>
        </div>

        {/* New Discussion Modal */}
        {showNewDiscussion && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Create New Discussion</CardTitle>
              <CardDescription>
                Start a new discussion topic for the community
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Course</label>
                <Select value={newDiscussion.courseId} onValueChange={(value) => setNewDiscussion(prev => ({ ...prev, courseId: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course) => (
                      <SelectItem key={course.id} value={course.id}>
                        {course.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Title</label>
                <Input
                  placeholder="Enter discussion title..."
                  value={newDiscussion.title}
                  onChange={(e) => setNewDiscussion(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Content</label>
                <Textarea
                  placeholder="What would you like to discuss?"
                  value={newDiscussion.content}
                  onChange={(e) => setNewDiscussion(prev => ({ ...prev, content: e.target.value }))}
                  rows={4}
                />
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleSubmitDiscussion}
                  disabled={submitting}
                  className="bg-orange-500 hover:bg-orange-600 text-white"
                >
                  {submitting ? 'Creating...' : 'Create Discussion'}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowNewDiscussion(false)}
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Discussions List */}
        <div className="space-y-4">
          {filteredDiscussions.length > 0 ? (
            filteredDiscussions.map((discussion) => (
              <Card key={discussion.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={discussion.user.avatar} alt={discussion.user.name} />
                      <AvatarFallback>
                        {discussion.user.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            {discussion.isPinned && (
                              <Pin className="h-4 w-4 text-orange-500" />
                            )}
                            <h3 className="text-lg font-semibold text-gray-900 hover:text-orange-600 cursor-pointer">
                              <Link href={`/community/${discussion.id}`}>
                                {discussion.title}
                              </Link>
                            </h3>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              <span>{discussion.user.name}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <BookOpen className="h-3 w-3" />
                              <span>{discussion.course.title}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{formatDate(discussion.createdAt)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MessageCircle className="h-3 w-3" />
                              <span>{discussion._count.replies} replies</span>
                            </div>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                      <p className="text-gray-600 line-clamp-2">
                        {discussion.content}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-12">
              <MessageCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No discussions found</h3>
              <p className="text-gray-600 mb-6">
                {searchTerm || selectedCourse !== 'all' 
                  ? 'Try adjusting your search or filters'
                  : 'Be the first to start a discussion!'
                }
              </p>
              {(!searchTerm && selectedCourse === 'all') && (
                <Button
                  onClick={() => setShowNewDiscussion(true)}
                  className="bg-orange-500 hover:bg-orange-600 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Start Discussion
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
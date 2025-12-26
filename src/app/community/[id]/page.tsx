"use client"

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  MessageCircle, 
  ArrowLeft, 
  Send, 
  Pin, 
  Clock, 
  User,
  BookOpen,
  Edit,
  Trash2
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

export default function DiscussionDetailPage() {
  const params = useParams()
  const router = useRouter()
  const discussionId = params.id as string
  
  const [discussion, setDiscussion] = useState<Discussion | null>(null)
  const [loading, setLoading] = useState(true)
  const [replyContent, setReplyContent] = useState('')
  const [submittingReply, setSubmittingReply] = useState(false)
  const { toast } = useToast()
  const { user, isAuthenticated } = useAuth()

  useEffect(() => {
    fetchDiscussion()
  }, [discussionId])

  const fetchDiscussion = async () => {
    try {
      const response = await fetch(`/api/discussions/${discussionId}`)
      if (response.ok) {
        const data = await response.json()
        setDiscussion(data)
      } else {
        toast({
          title: "Error",
          description: "Discussion not found",
          variant: "destructive"
        })
        router.push('/community')
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch discussion",
        variant: "destructive"
      })
      router.push('/community')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmitReply = async () => {
    if (!isAuthenticated || !user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to reply",
        variant: "destructive"
      })
      return
    }

    if (!replyContent.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter a reply",
        variant: "destructive"
      })
      return
    }

    setSubmittingReply(true)
    try {
      const token = createAuthToken(user)
      const response = await fetch(`/api/discussions/${discussionId}/replies`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          content: replyContent.trim()
        })
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Reply posted successfully"
        })
        setReplyContent('')
        fetchDiscussion() // Refresh the discussion
      } else {
        const error = await response.json()
        toast({
          title: "Error",
          description: error.error || "Failed to post reply",
          variant: "destructive"
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to post reply",
        variant: "destructive"
      })
    } finally {
      setSubmittingReply(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    if (diffInHours < 48) return 'Yesterday'
    return date.toLocaleDateString()
  }

  const handleDeleteDiscussion = async () => {
    if (!isAuthenticated || !user) return

    if (!confirm('Are you sure you want to delete this discussion? This action cannot be undone.')) {
      return
    }

    try {
      const token = createAuthToken(user)
      const response = await fetch(`/api/discussions/${discussionId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Discussion deleted successfully"
        })
        router.push('/community')
      } else {
        const error = await response.json()
        toast({
          title: "Error",
          description: error.error || "Failed to delete discussion",
          variant: "destructive"
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete discussion",
        variant: "destructive"
      })
    }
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

  if (!discussion) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <MessageCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Discussion Not Found</h1>
          <Button
            onClick={() => router.push('/community')}
            className="bg-orange-500 hover:bg-orange-600 text-white"
          >
            Back to Community
          </Button>
        </div>
      </div>
    )
  }

  const isOwner = user && discussion.user.id === user.id

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/community">
            <Button variant="ghost" className="text-gray-600 hover:text-orange-500">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Community
            </Button>
          </Link>
        </div>

        {/* Discussion Header */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {discussion.isPinned && (
                    <Pin className="h-4 w-4 text-orange-500" />
                  )}
                  <h1 className="text-2xl font-bold text-gray-900">
                    {discussion.title}
                  </h1>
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
                    <span>{discussion.replies.length} replies</span>
                  </div>
                </div>
              </div>
              {isOwner && (
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={handleDeleteDiscussion}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none">
              <p className="text-gray-700 whitespace-pre-wrap">
                {discussion.content}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Reply Section */}
        {isAuthenticated && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-lg">Post a Reply</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Share your thoughts..."
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                rows={4}
              />
              <Button
                onClick={handleSubmitReply}
                disabled={submittingReply || !replyContent.trim()}
                className="bg-orange-500 hover:bg-orange-600 text-white"
              >
                <Send className="h-4 w-4 mr-2" />
                {submittingReply ? 'Posting...' : 'Post Reply'}
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Replies */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">
            Replies ({discussion.replies.length})
          </h2>
          
          {discussion.replies.length > 0 ? (
            discussion.replies.map((reply) => (
              <Card key={reply.id}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={reply.user.avatar} alt={reply.user.name} />
                      <AvatarFallback>
                        {reply.user.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-gray-900">
                            {reply.user.name}
                          </span>
                          <span className="text-sm text-gray-500">
                            {formatDate(reply.createdAt)}
                          </span>
                        </div>
                      </div>
                      <div className="prose prose-sm max-w-none">
                        <p className="text-gray-700 whitespace-pre-wrap">
                          {reply.content}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No replies yet</h3>
                <p className="text-gray-600">
                  Be the first to share your thoughts on this discussion.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
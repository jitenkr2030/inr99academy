"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Users, 
  BookOpen, 
  MessageCircle, 
  CreditCard, 
  TrendingUp, 
  TrendingDown,
  Shield,
  Settings,
  BarChart3,
  DollarSign,
  Activity,
  UserCheck,
  UserX,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal,
  FolderOpen,
  Plus,
  Tag,
  Pin,
  Star
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/contexts/auth-context"

interface DashboardStats {
  totalUsers: number
  activeUsers: number
  totalCourses: number
  totalDiscussions: number
  totalRevenue: number
  monthlyRevenue: number
}

interface User {
  id: string
  name?: string
  mobileNumber: string
  email?: string
  isActive: boolean
  createdAt: string
  subscriptions?: Array<{
    status: string
    type: string
  }>
}

interface Course {
  id: string
  title: string
  difficulty: string
  isActive: boolean
  createdAt: string
  _count: {
    lessons: number
    progress: number
  }
}

interface Discussion {
  id: string
  title: string
  isPinned: boolean
  isActive: boolean
  createdAt: string
  user: {
    name: string
  }
  _count: {
    replies: number
  }
}

interface Category {
  id: string
  name: string
  slug: string
  description?: string
  icon?: string
  color?: string
  isFeatured: boolean
  isActive: boolean
  sortOrder: number
  createdAt: string
  subcategories?: SubCategory[]
  categoryStats?: {
    courseCount: number
    studentCount: number
    totalDuration: number
    avgRating?: number
    revenue: number
  }
}

interface SubCategory {
  id: string
  name: string
  slug: string
  description?: string
  icon?: string
  color?: string
  isActive: boolean
  sortOrder: number
  createdAt: string
  category: {
    id: string
    name: string
  }
  subCategoryStats?: {
    courseCount: number
    studentCount: number
    totalDuration: number
    avgRating?: number
    revenue: number
  }
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    activeUsers: 0,
    totalCourses: 0,
    totalDiscussions: 0,
    totalRevenue: 0,
    monthlyRevenue: 0
  })
  const [users, setUsers] = useState<User[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [discussions, setDiscussions] = useState<Discussion[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()
  const { user, isAuthenticated } = useAuth()

  useEffect(() => {
    if (isAuthenticated && user) {
      // Check if user is admin
      if (user.id !== 'admin') {
        toast({
          title: "Access Denied",
          description: "You don't have permission to access the admin dashboard",
          variant: "destructive"
        })
        return
      }
      fetchDashboardData()
    }
  }, [isAuthenticated, user])

  const fetchDashboardData = async () => {
    try {
      // In a real implementation, these would be actual API calls
      // For now, we'll use mock data
      setStats({
        totalUsers: 1250,
        activeUsers: 890,
        totalCourses: 45,
        totalDiscussions: 234,
        totalRevenue: 124500,
        monthlyRevenue: 18500
      })

      setUsers([
        {
          id: '1',
          name: 'John Doe',
          mobileNumber: '+91 9876543210',
          email: 'john@example.com',
          isActive: true,
          createdAt: '2024-01-15',
          subscriptions: [{ status: 'ACTIVE', type: 'MONTHLY' }]
        },
        {
          id: '2',
          name: 'Jane Smith',
          mobileNumber: '+91 9876543211',
          email: 'jane@example.com',
          isActive: true,
          createdAt: '2024-02-20',
          subscriptions: [{ status: 'ACTIVE', type: 'YEARLY' }]
        },
        {
          id: '3',
          name: 'Bob Johnson',
          mobileNumber: '+91 9876543212',
          email: 'bob@example.com',
          isActive: false,
          createdAt: '2024-03-10',
          subscriptions: []
        }
      ])

      setCourses([
        {
          id: '1',
          title: 'Introduction to Programming',
          difficulty: 'BEGINNER',
          isActive: true,
          createdAt: '2024-01-01',
          _count: { lessons: 12, progress: 45 }
        },
        {
          id: '2',
          title: 'Advanced JavaScript',
          difficulty: 'ADVANCED',
          isActive: true,
          createdAt: '2024-01-15',
          _count: { lessons: 18, progress: 23 }
        },
        {
          id: '3',
          title: 'Web Development Basics',
          difficulty: 'BEGINNER',
          isActive: false,
          createdAt: '2024-02-01',
          _count: { lessons: 8, progress: 12 }
        }
      ])

      setDiscussions([
        {
          id: '1',
          title: 'Help with JavaScript arrays',
          isPinned: true,
          isActive: true,
          createdAt: '2024-03-15',
          user: { name: 'John Doe' },
          _count: { replies: 5 }
        },
        {
          id: '2',
          title: 'Best practices for React hooks',
          isPinned: false,
          isActive: true,
          createdAt: '2024-03-18',
          user: { name: 'Jane Smith' },
          _count: { replies: 12 }
        },
        {
          id: '3',
          title: 'Spam discussion',
          isPinned: false,
          isActive: false,
          createdAt: '2024-03-20',
          user: { name: 'Bob Johnson' },
          _count: { replies: 0 }
        }
      ])

      setCategories([
        {
          id: '1',
          name: 'Programming',
          slug: 'programming',
          description: 'Learn various programming languages and concepts',
          icon: 'BookOpen',
          color: 'bg-blue-100',
          isFeatured: true,
          isActive: true,
          sortOrder: 1,
          createdAt: '2024-01-01',
          subcategories: [
            {
              id: '1',
              name: 'Web Development',
              slug: 'web-development',
              description: 'Frontend and backend web development',
              icon: 'Tag',
              color: 'bg-blue-200',
              isActive: true,
              sortOrder: 1,
              createdAt: '2024-01-01',
              category: { id: '1', name: 'Programming' },
              subCategoryStats: { courseCount: 15, studentCount: 234, totalDuration: 1800, avgRating: 4.5, revenue: 23400 }
            },
            {
              id: '2',
              name: 'Mobile Development',
              slug: 'mobile-development',
              description: 'iOS and Android app development',
              icon: 'Tag',
              color: 'bg-blue-200',
              isActive: true,
              sortOrder: 2,
              createdAt: '2024-01-01',
              category: { id: '1', name: 'Programming' },
              subCategoryStats: { courseCount: 8, studentCount: 145, totalDuration: 1200, avgRating: 4.3, revenue: 14500 }
            }
          ],
          categoryStats: { courseCount: 23, studentCount: 379, totalDuration: 3000, avgRating: 4.4, revenue: 37900 }
        },
        {
          id: '2',
          name: 'Design',
          slug: 'design',
          description: 'UI/UX design and graphic design principles',
          icon: 'FolderOpen',
          color: 'bg-purple-100',
          isFeatured: true,
          isActive: true,
          sortOrder: 2,
          createdAt: '2024-01-01',
          subcategories: [
            {
              id: '3',
              name: 'UI Design',
              slug: 'ui-design',
              description: 'User interface design principles',
              icon: 'Tag',
              color: 'bg-purple-200',
              isActive: true,
              sortOrder: 1,
              createdAt: '2024-01-01',
              category: { id: '2', name: 'Design' },
              subCategoryStats: { courseCount: 6, studentCount: 89, totalDuration: 540, avgRating: 4.7, revenue: 8900 }
            }
          ],
          categoryStats: { courseCount: 6, studentCount: 89, totalDuration: 540, avgRating: 4.7, revenue: 8900 }
        },
        {
          id: '3',
          name: 'Business',
          slug: 'business',
          description: 'Business and entrepreneurship skills',
          icon: 'TrendingUp',
          color: 'bg-green-100',
          isFeatured: false,
          isActive: true,
          sortOrder: 3,
          createdAt: '2024-01-01',
          subcategories: [],
          categoryStats: { courseCount: 4, studentCount: 56, totalDuration: 360, avgRating: 4.2, revenue: 5600 }
        }
      ])
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch dashboard data",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  if (!isAuthenticated || user?.id !== 'admin') {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <Shield className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
          <p className="text-gray-600 mb-6">
            You don't have permission to access the admin dashboard.
          </p>
          <Button
            onClick={() => window.location.href = '/'}
            className="bg-orange-500 hover:bg-orange-600 text-white"
          >
            Go to Home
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
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="h-8 w-8 text-orange-500" />
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          </div>
          <p className="text-gray-600">
            Manage users, courses, and monitor platform activity
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +8% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalCourses}</div>
              <p className="text-xs text-muted-foreground">
                +3 new this month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Discussions</CardTitle>
              <MessageCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalDiscussions}</div>
              <p className="text-xs text-muted-foreground">
                +15% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(stats.totalRevenue)}</div>
              <p className="text-xs text-muted-foreground">
                +20% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(stats.monthlyRevenue)}</div>
              <p className="text-xs text-muted-foreground">
                +5% from last month
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="categories">Categories</TabsTrigger>
            <TabsTrigger value="discussions">Discussions</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>
                  Manage user accounts and subscriptions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarFallback>
                            {user.name?.charAt(0) || user.mobileNumber.slice(-2)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-medium">{user.name || 'Unknown User'}</h3>
                          <p className="text-sm text-gray-600">{user.mobileNumber}</p>
                          <p className="text-sm text-gray-500">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={user.isActive ? "default" : "secondary"}>
                          {user.isActive ? "Active" : "Inactive"}
                        </Badge>
                        {user.subscriptions && user.subscriptions.length > 0 && (
                          <Badge variant="outline">
                            {user.subscriptions[0].type}
                          </Badge>
                        )}
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="courses">
            <Card>
              <CardHeader>
                <CardTitle>Course Management</CardTitle>
                <CardDescription>
                  Manage courses and their content
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {courses.map((course) => (
                    <div key={course.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-medium">{course.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                          <span>Difficulty: {course.difficulty}</span>
                          <span>Lessons: {course._count.lessons}</span>
                          <span>Enrolled: {course._count.progress}</span>
                          <span>Created: {formatDate(course.createdAt)}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={course.isActive ? "default" : "secondary"}>
                          {course.isActive ? "Active" : "Inactive"}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="categories">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Category Management</CardTitle>
                    <CardDescription>
                      Manage course categories and subcategories
                    </CardDescription>
                  </div>
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Category
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Categories List */}
                  <div className="space-y-4">
                    {categories.map((category) => (
                      <div key={category.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              category.color || 'bg-orange-100'
                            }`}>
                              <FolderOpen className={`h-5 w-5 ${
                                category.color === 'bg-blue-100' ? 'text-blue-600' :
                                category.color === 'bg-purple-100' ? 'text-purple-600' :
                                category.color === 'bg-green-100' ? 'text-green-600' :
                                'text-orange-600'
                              }`} />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold">{category.name}</h3>
                                <Badge variant={category.isActive ? "default" : "secondary"}>
                                  {category.isActive ? "Active" : "Inactive"}
                                </Badge>
                                {category.isFeatured && (
                                  <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                                    <Star className="h-3 w-3 mr-1" />
                                    Featured
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-gray-600">{category.description}</p>
                              <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                                <span>Slug: {category.slug}</span>
                                <span>Order: {category.sortOrder}</span>
                                <span>Created: {formatDate(category.createdAt)}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        {/* Category Stats */}
                        {category.categoryStats && (
                          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4 p-3 bg-gray-50 rounded-lg">
                            <div className="text-center">
                              <div className="text-lg font-semibold text-blue-600">
                                {category.categoryStats.courseCount}
                              </div>
                              <div className="text-xs text-gray-600">Courses</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-semibold text-green-600">
                                {category.categoryStats.studentCount}
                              </div>
                              <div className="text-xs text-gray-600">Students</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-semibold text-purple-600">
                                {Math.floor(category.categoryStats.totalDuration / 60)}h
                              </div>
                              <div className="text-xs text-gray-600">Duration</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-semibold text-orange-600">
                                {category.categoryStats.avgRating?.toFixed(1) || '0.0'}⭐
                              </div>
                              <div className="text-xs text-gray-600">Rating</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-semibold text-emerald-600">
                                ₹{category.categoryStats.revenue.toLocaleString()}
                              </div>
                              <div className="text-xs text-gray-600">Revenue</div>
                            </div>
                          </div>
                        )}

                        {/* Subcategories */}
                        {category.subcategories && category.subcategories.length > 0 && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <h4 className="text-sm font-medium text-gray-700">Subcategories</h4>
                              <Button variant="outline" size="sm">
                                <Plus className="h-3 w-3 mr-1" />
                                Add Subcategory
                              </Button>
                            </div>
                            <div className="space-y-2">
                              {category.subcategories.map((subcategory) => (
                                <div key={subcategory.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                  <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                      subcategory.color || 'bg-gray-200'
                            }`}>
                                      <Tag className={`h-4 w-4 ${
                                        subcategory.color === 'bg-blue-200' ? 'text-blue-600' :
                                        subcategory.color === 'bg-purple-200' ? 'text-purple-600' :
                                        'text-gray-600'
                                      }`} />
                                    </div>
                                    <div>
                                      <div className="flex items-center gap-2">
                                        <span className="font-medium text-sm">{subcategory.name}</span>
                                        <Badge variant={subcategory.isActive ? "default" : "secondary"} className="text-xs">
                                          {subcategory.isActive ? "Active" : "Inactive"}
                                        </Badge>
                                      </div>
                                      <p className="text-xs text-gray-600">{subcategory.description}</p>
                                      <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                                        <span>Slug: {subcategory.slug}</span>
                                        <span>Order: {subcategory.sortOrder}</span>
                                        {subcategory.subCategoryStats && (
                                          <span>{subcategory.subCategoryStats.courseCount} courses</span>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Button variant="ghost" size="sm">
                                      <Edit className="h-3 w-3" />
                                    </Button>
                                    <Button variant="ghost" size="sm">
                                      <Trash2 className="h-3 w-3" />
                                    </Button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="discussions">
            <Card>
              <CardHeader>
                <CardTitle>Discussion Management</CardTitle>
                <CardDescription>
                  Moderate community discussions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {discussions.map((discussion) => (
                    <div key={discussion.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          {discussion.isPinned && (
                            <Pin className="h-4 w-4 text-orange-500" />
                          )}
                          <h3 className="font-medium">{discussion.title}</h3>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>By: {discussion.user.name}</span>
                          <span>Replies: {discussion._count.replies}</span>
                          <span>Created: {formatDate(discussion.createdAt)}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={discussion.isActive ? "default" : "secondary"}>
                          {discussion.isActive ? "Active" : "Inactive"}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>User Growth</CardTitle>
                  <CardDescription>
                    Monthly user registration trends
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-gray-500">
                    <BarChart3 className="h-16 w-16" />
                    <span className="ml-2">Analytics Chart Placeholder</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Revenue Overview</CardTitle>
                  <CardDescription>
                    Monthly revenue trends
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-gray-500">
                    <Activity className="h-16 w-16" />
                    <span className="ml-2">Revenue Chart Placeholder</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Course Performance</CardTitle>
                  <CardDescription>
                    Most popular courses by enrollment
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span>Introduction to Programming</span>
                      <span className="text-sm text-gray-600">45 students</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Advanced JavaScript</span>
                      <span className="text-sm text-gray-600">23 students</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Web Development Basics</span>
                      <span className="text-sm text-gray-600">12 students</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>System Health</CardTitle>
                  <CardDescription>
                    Platform performance metrics
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span>Server Status</span>
                      <Badge variant="default">Online</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Database</span>
                      <Badge variant="default">Connected</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>API Response Time</span>
                      <span className="text-sm text-gray-600">125ms</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Active Sessions</span>
                      <span className="text-sm text-gray-600">89</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
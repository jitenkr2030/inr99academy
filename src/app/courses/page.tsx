"use client"

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { CourseGrid, CourseCard } from "@/components/course-card"
import { LearningPathGrid, LearningPathCard } from "@/components/learning-path-card"
import { Search, Filter, BookOpen, Target, Clock } from "lucide-react"

interface Course {
  id: string
  title: string
  description: string
  thumbnail?: string
  difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'
  duration: number
  instructor: {
    id: string
    name: string
    avatar?: string
    expertise?: string
  }
  learningPath?: {
    id: string
    title: string
    color: string
    icon?: string
  }
  lessonCount: number
  assessmentCount: number
}

interface LearningPath {
  id: string
  title: string
  description: string
  icon?: string
  color: string
  courseCount: number
  previewCourses: Array<{
    id: string
    title: string
    difficulty: string
    duration: number
    thumbnail?: string
  }>
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>([])
  const [stats, setStats] = useState<{
    courses: number
    learningPaths: number
    lessons: number
  } | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('')
  const [selectedPath, setSelectedPath] = useState<string>('')
  const [activeTab, setActiveTab] = useState<'courses' | 'paths'>('courses')

  useEffect(() => {
    fetchCourses()
    fetchLearningPaths()
    fetchStats()
  }, [])

  useEffect(() => {
    fetchCourses()
  }, [selectedDifficulty, selectedPath])

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/stats')
      const data = await response.json()

      if (data.success) {
        setStats({
          courses: data.stats.courses,
          learningPaths: data.stats.learningPaths,
          lessons: data.stats.lessons
        })
      }
    } catch (error) {
      console.error('Fetch stats error:', error)
    }
  }

  const fetchCourses = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (selectedDifficulty) params.append('difficulty', selectedDifficulty)
      if (selectedPath) params.append('learningPathId', selectedPath)

      const response = await fetch(`/api/courses?${params}`)
      const data = await response.json()

      if (data.success) {
        setCourses(data.courses)
      }
    } catch (error) {
      console.error('Fetch courses error:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchLearningPaths = async () => {
    try {
      const response = await fetch('/api/learning-paths')
      const data = await response.json()

      if (data.success) {
        setLearningPaths(data.learningPaths)
      }
    } catch (error) {
      console.error('Fetch learning paths error:', error)
    }
  }

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.instructor.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredPaths = learningPaths.filter(path =>
    path.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    path.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const clearFilters = () => {
    setSelectedDifficulty('')
    setSelectedPath('')
    setSearchTerm('')
  }

  const hasActiveFilters = selectedDifficulty || selectedPath || searchTerm

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Explore Our Course Library
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover courses designed for Indian learners with practical skills and real-world applications.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Search courses, instructors, or topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-3 text-lg"
              />
            </div>
          </div>

          {/* Tabs */}
          <div className="flex justify-center mb-6">
            <div className="bg-gray-100 p-1 rounded-lg">
              <Button
                variant={activeTab === 'courses' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('courses')}
                className="px-6 py-2"
              >
                <BookOpen className="h-4 w-4 mr-2" />
                All Courses
              </Button>
              <Button
                variant={activeTab === 'paths' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('paths')}
                className="px-6 py-2"
              >
                <Target className="h-4 w-4 mr-2" />
                Learning Paths
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>
          
          <Select value={selectedDifficulty || "all"} onValueChange={(value) => setSelectedDifficulty(value === "all" ? "" : value)}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="BEGINNER">Beginner</SelectItem>
              <SelectItem value="INTERMEDIATE">Intermediate</SelectItem>
              <SelectItem value="ADVANCED">Advanced</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedPath || "all"} onValueChange={(value) => setSelectedPath(value === "all" ? "" : value)}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Learning Path" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Paths</SelectItem>
              {learningPaths.map((path) => (
                <SelectItem key={path.id} value={path.id}>
                  {path.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {hasActiveFilters && (
            <Button variant="outline" size="sm" onClick={clearFilters}>
              Clear Filters
            </Button>
          )}

          <div className="ml-auto text-sm text-gray-600">
            {activeTab === 'courses' 
              ? `${filteredCourses.length} courses found`
              : `${filteredPaths.length} learning paths found`
            }
          </div>
        </div>

        {/* Content */}
        {activeTab === 'courses' ? (
          <CourseGrid courses={filteredCourses} loading={loading} />
        ) : (
          <LearningPathGrid paths={filteredPaths} loading={loading} />
        )}
      </div>

      {/* Quick Stats */}
      <div className="bg-white border-t mt-12">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-orange-500 mb-2">
                {stats ? `${stats.courses}+` : '50+'}
              </div>
              <div className="text-gray-600">Expert Courses</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-500 mb-2">
                {stats ? stats.learningPaths : '4'}
              </div>
              <div className="text-gray-600">Learning Paths</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-500 mb-2">
                {stats ? `${stats.lessons}+` : '500+'}
              </div>
              <div className="text-gray-600">Video Lessons</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
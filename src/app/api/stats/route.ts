import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    // Get course count
    const courseCount = await db.course.count({
      where: {
        isActive: true
      }
    })

    // Get learning path count
    const learningPathCount = await db.learningPath.count({
      where: {
        isActive: true
      }
    })

    // Get lesson count
    const lessonCount = await db.lesson.count({
      where: {
        isActive: true
      }
    })

    // Get instructor count
    const instructorCount = await db.instructor.count({
      where: {
        isActive: true
      }
    })

    // Get user count
    const userCount = await db.user.count({
      where: {
        isActive: true
      }
    })

    // Get total duration of all courses in minutes
    const coursesWithDuration = await db.course.findMany({
      where: {
        isActive: true
      },
      select: {
        duration: true
      }
    })

    const totalDurationMinutes = coursesWithDuration.reduce((sum, course) => sum + course.duration, 0)
    const totalDurationHours = Math.round(totalDurationMinutes / 60)

    return NextResponse.json({
      success: true,
      stats: {
        courses: courseCount,
        learningPaths: learningPathCount,
        lessons: lessonCount,
        instructors: instructorCount,
        users: userCount,
        totalDurationHours,
        totalDurationMinutes
      }
    })

  } catch (error) {
    console.error('Get stats error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}
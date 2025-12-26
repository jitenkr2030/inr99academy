import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    // Get all active learning paths with course counts
    const learningPaths = await db.learningPath.findMany({
      where: {
        isActive: true
      },
      include: {
        _count: {
          select: {
            courses: true
          }
        },
        courses: {
          select: {
            id: true,
            title: true,
            difficulty: true,
            duration: true,
            thumbnail: true
          },
          take: 3, // Show first 3 courses as preview
          orderBy: {
            createdAt: 'asc'
          }
        }
      },
      orderBy: {
        sortOrder: 'asc'
      }
    })

    return NextResponse.json({
      success: true,
      learningPaths: learningPaths.map(path => ({
        id: path.id,
        title: path.title,
        description: path.description,
        icon: path.icon,
        color: path.color,
        courseCount: path._count.courses,
        previewCourses: path.courses
      }))
    })

  } catch (error) {
    console.error('Get learning paths error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}
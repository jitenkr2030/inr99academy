import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const courseId = params.id

    // Get course details with full information
    const course = await db.course.findUnique({
      where: {
        id: courseId,
        isActive: true
      },
      include: {
        instructor: {
          select: {
            id: true,
            name: true,
            bio: true,
            avatar: true,
            expertise: true
          }
        },
        learningPath: {
          select: {
            id: true,
            title: true,
            description: true,
            color: true,
            icon: true
          }
        },
        lessons: {
          where: {
            isActive: true
          },
          orderBy: {
            order: 'asc'
          },
          select: {
            id: true,
            title: true,
            duration: true,
            order: true,
            videoUrl: true,
            audioUrl: true,
            pdfUrl: true
          }
        },
        assessments: {
          where: {
            isActive: true
          },
          select: {
            id: true,
            title: true,
            type: true,
            lessonId: true
          }
        },
        _count: {
          select: {
            lessons: true,
            assessments: true
          }
        }
      }
    })

    if (!course) {
      return NextResponse.json(
        { success: false, message: 'Course not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      course: {
        id: course.id,
        title: course.title,
        description: course.description,
        thumbnail: course.thumbnail,
        difficulty: course.difficulty,
        duration: course.duration,
        instructor: course.instructor,
        learningPath: course.learningPath,
        lessons: course.lessons,
        assessments: course.assessments,
        totalLessons: course._count.lessons,
        totalAssessments: course._count.assessments,
        createdAt: course.createdAt
      }
    })

  } catch (error) {
    console.error('Get course error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}
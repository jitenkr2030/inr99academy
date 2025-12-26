import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const lessonId = params.id

    // Get lesson details with course information
    const lesson = await db.lesson.findUnique({
      where: {
        id: lessonId,
        isActive: true
      },
      include: {
        course: {
          select: {
            id: true,
            title: true,
            instructor: {
              select: {
                id: true,
                name: true,
                avatar: true
              }
            }
          }
        },
        assessments: {
          where: {
            isActive: true
          },
          select: {
            id: true,
            title: true,
            type: true
          }
        }
      }
    })

    if (!lesson) {
      return NextResponse.json(
        { success: false, message: 'Lesson not found' },
        { status: 404 }
      )
    }

    // Get previous and next lessons for navigation
    const allLessons = await db.lesson.findMany({
      where: {
        courseId: lesson.courseId,
        isActive: true
      },
      orderBy: {
        order: 'asc'
      },
      select: {
        id: true,
        title: true,
        order: true
      }
    })

    const currentIndex = allLessons.findIndex(l => l.id === lessonId)
    const previousLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null
    const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null

    return NextResponse.json({
      success: true,
      lesson: {
        id: lesson.id,
        title: lesson.title,
        content: lesson.content,
        videoUrl: lesson.videoUrl,
        audioUrl: lesson.audioUrl,
        pdfUrl: lesson.pdfUrl,
        duration: lesson.duration,
        order: lesson.order,
        course: lesson.course,
        assessments: lesson.assessments,
        navigation: {
          previous: previousLesson,
          next: nextLesson,
          currentIndex: currentIndex + 1,
          totalLessons: allLessons.length
        }
      }
    })

  } catch (error) {
    console.error('Get lesson error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}
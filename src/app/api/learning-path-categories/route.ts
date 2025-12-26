import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    // Get all learning path categories with their learning paths
    const learningPathCategories = await db.learningPathCategory.findMany({
      where: {
        isActive: true
      },
      include: {
        learningPaths: {
          where: {
            isActive: true
          },
          include: {
            _count: {
              select: {
                courses: true
              }
            }
          },
          orderBy: {
            sortOrder: 'asc'
          }
        }
      },
      orderBy: {
        sortOrder: 'asc'
      }
    })

    return NextResponse.json({
      success: true,
      learningPathCategories: learningPathCategories.map(category => ({
        id: category.id,
        name: category.name,
        slug: category.slug,
        description: category.description,
        icon: category.icon,
        color: category.color,
        sortOrder: category.sortOrder,
        isFeatured: category.isFeatured,
        learningPaths: category.learningPaths.map(path => ({
          id: path.id,
          title: path.title,
          description: path.description,
          icon: path.icon,
          color: path.color,
          courseCount: path._count.courses
        }))
      }))
    })

  } catch (error) {
    console.error('Get learning path categories error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}
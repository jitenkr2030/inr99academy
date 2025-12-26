import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const featured = searchParams.get('featured') === 'true'
    const includeStats = searchParams.get('includeStats') === 'true'
    const includeSubcategories = searchParams.get('includeSubcategories') !== 'false'

    const whereClause = featured ? { isFeatured: true, isActive: true } : { isActive: true }

    const categories = await db.category.findMany({
      where: whereClause,
      include: {
        subcategories: includeSubcategories ? {
          where: { isActive: true },
          orderBy: { sortOrder: 'asc' },
          select: {
            id: true,
            name: true,
            slug: true,
            icon: true,
            color: true,
            description: true
          }
        } : false,
        courses: {
          where: { isActive: true },
          select: { id: true }
        },
        categoryStats: includeStats
      },
      orderBy: [
        { isFeatured: 'desc' },
        { sortOrder: 'asc' },
        { name: 'asc' }
      ]
    })

    return NextResponse.json(categories)
  } catch (error) {
    console.error('Error fetching categories:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
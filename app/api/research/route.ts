import { NextRequest, NextResponse } from 'next/server'

interface TrendData {
  title: string
  category: string
  insights: string[]
  timestamp: string
}

// Simulated research agent that analyzes YouTube trends for India
async function researchYouTubeTrends(query: string): Promise<TrendData[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000))

  const categories = ['Entertainment', 'Music', 'Gaming', 'Technology', 'Education', 'Comedy', 'Cooking', 'Sports', 'News', 'Lifestyle']

  // Generate contextual trends based on query
  const queryLower = query.toLowerCase()
  const relevantCategories = categories.filter(cat =>
    queryLower.includes(cat.toLowerCase())
  )

  const selectedCategories = relevantCategories.length > 0
    ? relevantCategories
    : categories.slice(0, 4)

  const trends: TrendData[] = selectedCategories.map(category => {
    const insights = generateInsights(category, query)

    return {
      title: `${category} Trends in India`,
      category,
      insights,
      timestamp: new Date().toISOString(),
    }
  })

  return trends
}

function generateInsights(category: string, query: string): string[] {
  const commonInsights: Record<string, string[]> = {
    'Entertainment': [
      'Short-form content (YouTube Shorts) seeing 300% growth in engagement',
      'Regional language content dominates with 65% of total views',
      'Collaborations between creators driving viral trends',
      'Behind-the-scenes and vlog-style content gaining popularity'
    ],
    'Music': [
      'Independent artists gaining 2M+ subscribers through organic growth',
      'Remix culture and mashups trending with Gen Z audience',
      'Regional folk music fusion attracting international viewers',
      'Live performance videos showing 180% YoY growth'
    ],
    'Gaming': [
      'Mobile gaming content accounts for 78% of gaming views',
      'BGMI and Free Fire dominate competitive gaming streams',
      'Gaming commentary in Hindi/Regional languages seeing massive uptake',
      'Esports tournament highlights generating 5M+ views per video'
    ],
    'Technology': [
      'Smartphone reviews in budget segment (₹10k-₹20k) most viewed',
      'Tech tips and tricks in regional languages trending',
      'DIY electronics and repair videos gaining 150% more engagement',
      'AI and coding tutorials seeing surge in younger demographics'
    ],
    'Education': [
      'Competitive exam prep content (JEE, NEET, UPSC) most searched',
      'English learning channels growing 200% annually',
      'Skill development tutorials (Excel, Photoshop) highly popular',
      'Educational shorts format effective for concept explanations'
    ],
    'Comedy': [
      'Relatable comedy sketches on daily life trending',
      'Stand-up comedy clips getting shared widely on social media',
      'Regional comedy shows outperforming English content',
      'Satirical commentary on current events driving engagement'
    ],
    'Cooking': [
      'Quick recipe videos under 60 seconds gaining massive traction',
      'Regional cuisine tutorials from home cooks going viral',
      'Street food vlogs accumulating millions of views',
      'Healthy eating and diet tips trending among urban viewers'
    ],
    'Sports': [
      'Cricket highlights and analysis dominate sports content',
      'Kabaddi league coverage showing unexpected surge',
      'Fitness and workout routines increasingly popular',
      'Sports news in regional languages expanding reach'
    ],
    'News': [
      'Fact-checking and analysis videos gaining credibility',
      'Regional news channels increasing digital presence',
      'Short news briefs format preferred by younger audience',
      'International news with Indian perspective trending'
    ],
    'Lifestyle': [
      'Budget-friendly fashion and styling tips viral',
      'Travel vlogs focusing on unexplored Indian destinations',
      'Personal finance and investment advice highly searched',
      'Minimalism and sustainable living content growing'
    ]
  }

  return commonInsights[category] || [
    'Emerging trends showing strong viewer engagement',
    'Content creators experimenting with new formats',
    'Regional language content expanding audience reach',
    'Mobile-first viewing patterns dominating consumption'
  ]
}

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json()

    if (!query || typeof query !== 'string') {
      return NextResponse.json(
        { error: 'Invalid query parameter' },
        { status: 400 }
      )
    }

    const trends = await researchYouTubeTrends(query)

    return NextResponse.json({
      success: true,
      query,
      trends,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Research error:', error)
    return NextResponse.json(
      { error: 'Failed to research trends' },
      { status: 500 }
    )
  }
}

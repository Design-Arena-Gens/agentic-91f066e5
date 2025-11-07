'use client'

import { useState } from 'react'
import { ResearchResults } from './ResearchResults'
import { QueryInput } from './QueryInput'

export interface TrendData {
  title: string
  category: string
  insights: string[]
  timestamp: string
}

export default function TrendsAgent() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<TrendData[]>([])
  const [error, setError] = useState('')

  const handleResearch = async () => {
    if (!query.trim()) {
      setError('Please enter a research query')
      return
    }

    setLoading(true)
    setError('')
    setResults([])

    try {
      const response = await fetch('/api/research', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      })

      if (!response.ok) {
        throw new Error('Research failed')
      }

      const data = await response.json()
      setResults(data.trends)
    } catch (err) {
      setError('Failed to fetch trends. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      <QueryInput
        query={query}
        setQuery={setQuery}
        loading={loading}
        onResearch={handleResearch}
      />

      {error && (
        <div className="mt-4 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-200">
          {error}
        </div>
      )}

      {loading && (
        <div className="mt-8 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
          <p className="text-white mt-4">Researching YouTube trends in India...</p>
        </div>
      )}

      {results.length > 0 && <ResearchResults results={results} />}
    </div>
  )
}

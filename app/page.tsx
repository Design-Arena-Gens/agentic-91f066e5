'use client'

import { useState } from 'react'
import TrendsAgent from './components/TrendsAgent'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-4">
            🇮🇳 YouTube Trends India
          </h1>
          <p className="text-xl text-gray-300">
            AI-Powered Research Agent for Discovering India's Trending Content
          </p>
        </div>
        <TrendsAgent />
      </div>
    </main>
  )
}

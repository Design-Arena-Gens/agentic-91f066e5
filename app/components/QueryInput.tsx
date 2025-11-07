interface QueryInputProps {
  query: string
  setQuery: (query: string) => void
  loading: boolean
  onResearch: () => void
}

export function QueryInput({ query, setQuery, loading, onResearch }: QueryInputProps) {
  const suggestions = [
    'What are the top gaming trends?',
    'Popular music genres in India',
    'Trending tech reviews',
    'Most viewed cooking channels',
    'Popular vlogging topics',
  ]

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl">
      <div className="mb-4">
        <label className="block text-white text-sm font-semibold mb-2">
          What would you like to research?
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !loading && onResearch()}
            placeholder="e.g., trending comedy content in India"
            className="flex-1 px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            disabled={loading}
          />
          <button
            onClick={onResearch}
            disabled={loading}
            className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {loading ? 'Researching...' : 'Research'}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="text-gray-300 text-sm">Quick searches:</span>
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => setQuery(suggestion)}
            disabled={loading}
            className="text-xs px-3 py-1 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-gray-200 transition-all disabled:opacity-50"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  )
}

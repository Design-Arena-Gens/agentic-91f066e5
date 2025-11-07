import { TrendData } from './TrendsAgent'
import { format } from 'date-fns'

interface ResearchResultsProps {
  results: TrendData[]
}

export function ResearchResults({ results }: ResearchResultsProps) {
  return (
    <div className="mt-8 space-y-4">
      <h2 className="text-3xl font-bold text-white mb-6">Research Results</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {results.map((trend, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-xl hover:bg-white/15 transition-all border border-white/20"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-xl font-bold text-white flex-1">{trend.title}</h3>
              <span className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-semibold rounded-full">
                {trend.category}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              {trend.insights.map((insight, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <p className="text-gray-200 text-sm">{insight}</p>
                </div>
              ))}
            </div>

            <div className="text-xs text-gray-400 border-t border-white/10 pt-3">
              Analyzed: {format(new Date(trend.timestamp), 'MMM dd, yyyy HH:mm')}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


import React, { useState, useEffect } from 'react';
import { fetchTrendingDesignInsights } from '../services/geminiService';
import { TrendingInsight } from '../types';

const TrendingInsightsView: React.FC = () => {
  const [insight, setInsight] = useState<TrendingInsight | null>(null);
  const [loading, setLoading] = useState(true);
  const [topic, setTopic] = useState('UI/UX Design Trends');

  const loadInsights = async () => {
    setLoading(true);
    try {
      const data = await fetchTrendingDesignInsights(topic);
      setInsight(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInsights();
  }, [topic]);

  return (
    <section id="trends" className="py-16 bg-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Marketplace Trends</h2>
            <p className="text-slate-600 mt-2">Real-time design insights powered by Google Search grounding.</p>
          </div>
          <div className="flex gap-2">
            {['UI/UX Design', '3D Modeling', 'Packaging Design'].map((t) => (
              <button
                key={t}
                onClick={() => setTopic(t)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  topic === t ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl p-12 flex flex-col items-center justify-center animate-pulse border border-slate-200">
            <div className="w-16 h-16 bg-slate-200 rounded-full mb-4"></div>
            <div className="h-4 w-48 bg-slate-200 rounded mb-2"></div>
            <div className="h-4 w-32 bg-slate-200 rounded"></div>
          </div>
        ) : insight ? (
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">AI Insight</span>
              <h3 className="text-xl font-bold text-slate-900">{insight.title}</h3>
            </div>
            
            <div className="prose prose-indigo max-w-none text-slate-700 mb-8 leading-relaxed">
              {insight.summary}
            </div>

            {insight.sources.length > 0 && (
              <div className="border-t border-slate-100 pt-6">
                <h4 className="text-sm font-semibold text-slate-900 mb-3">Grounding Sources:</h4>
                <div className="flex flex-wrap gap-4">
                  {insight.sources.map((source, idx) => (
                    <a
                      key={idx}
                      href={source.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs bg-slate-50 border border-slate-200 text-indigo-600 hover:text-indigo-800 hover:border-indigo-300 px-3 py-1.5 rounded-lg transition-all"
                    >
                      {source.title}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12 text-slate-500">Failed to load insights.</div>
        )}
      </div>
    </section>
  );
};

export default TrendingInsightsView;

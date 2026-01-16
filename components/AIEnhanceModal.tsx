
import React, { useState } from 'react';
import { editImageWithAI } from '../services/geminiService';

interface AIEnhanceModalProps {
  originalImage: string;
  isOpen: boolean;
  onClose: () => void;
}

const AIEnhanceModal: React.FC<AIEnhanceModalProps> = ({ originalImage, isOpen, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  if (!isOpen) return null;

  const handleEdit = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setStatus('Gemini is processing your request...');
    try {
      const result = await editImageWithAI(originalImage, prompt);
      setResultImage(result.imageUrl);
      setStatus('');
    } catch (error) {
      console.error(error);
      setStatus('Failed to edit image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResultImage(null);
    setPrompt('');
    setStatus('');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.628.288a2 2 0 01-1.645 0l-.628-.288a6 6 0 00-3.86-.517l-2.387.477a2 2 0 00-1.022.547l-.34.34a2 2 0 000 2.828l1.245 1.245a2 2 0 002.828 0l.34-.34a2 2 0 00.547-1.022l.477-2.387a6 6 0 00-.517-3.86l-.288-.628a2 2 0 010-1.645l.288-.628a6 6 0 00.517-3.86l-.477-2.387a2 2 0 00-.547-1.022l-.34-.34a2 2 0 00-2.828 0L6.428 6.428a2 2 0 000 2.828l.34.34a2 2 0 001.022.547l2.387.477a6 6 0 003.86-.517l.628-.288a2 2 0 011.645 0l.628.288a6 6 0 003.86.517l2.387-.477a2 2 0 001.022-.547l.34-.34a2 2 0 000-2.828l-1.245-1.245a2 2 0 00-2.828 0l-.34.34z" />
              </svg>
              AI Magic Editor
            </h2>
            <p className="text-slate-500 text-sm">Powered by Gemini 2.5 Flash Image</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-grow p-8 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <p className="font-semibold text-slate-900">Original / Preview</p>
              <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-100 border-2 border-slate-200">
                <img 
                  src={resultImage || originalImage} 
                  className={`w-full h-full object-cover transition-opacity duration-500 ${loading ? 'opacity-40' : 'opacity-100'}`}
                  alt="Asset Preview"
                />
                {loading && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">Edit Prompt</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., 'Add a warm retro filter', 'Make it look like a futuristic workspace', 'Remove the background and replace with a sleek gradient'"
                  className="w-full h-32 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm resize-none"
                />
              </div>

              <div className="flex flex-col gap-3">
                <button
                  onClick={handleEdit}
                  disabled={loading || !prompt.trim()}
                  className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-200"
                >
                  {loading ? 'Processing...' : 'Apply AI Edit'}
                </button>
                {resultImage && (
                  <button
                    onClick={handleReset}
                    className="w-full bg-slate-100 text-slate-600 py-3 rounded-xl font-bold hover:bg-slate-200 transition-all"
                  >
                    Reset to Original
                  </button>
                )}
              </div>

              {status && <p className={`text-sm text-center ${status.includes('Failed') ? 'text-red-500' : 'text-indigo-600'}`}>{status}</p>}
            </div>
          </div>

          <div className="mt-8 bg-slate-50 rounded-xl p-4 border border-slate-100">
            <h4 className="text-sm font-semibold text-slate-900 mb-2 flex items-center gap-2">
              <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              Quick Tips
            </h4>
            <ul className="text-xs text-slate-500 space-y-1">
              <li>• Use specific artistic styles like "Cyberpunk", "Minimalist Blue", or "Film Noir".</li>
              <li>• Ask to add or remove objects for composite generation.</li>
              <li>• Change lighting, time of day, or atmospheric effects easily.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIEnhanceModal;

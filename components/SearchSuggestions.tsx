
import React from 'react';
import { SEARCH_SUGGESTIONS, UPGRADE_SERVICES } from '../constants';

const SearchSuggestions: React.FC = () => {
  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Gợi ý chủ đề tìm kiếm</h2>
        </div>

        {/* Categories Grid - Adjusted to handle 8 items better */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 mb-12">
          {SEARCH_SUGGESTIONS.map((item) => (
            <div key={item.id} className="flex flex-col items-center group cursor-pointer">
              {/* Fix: Apply the border class from data as a ring color if available, fallback to ring-slate-50 */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-3xl shadow-sm group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300 ring-1 ${item.border ? item.border.replace('border-', 'ring-') : 'ring-slate-50'}`}>
                {item.icon}
              </div>
              <span className="mt-3 text-[11px] font-bold text-slate-700 text-center leading-tight px-1 group-hover:text-indigo-600 transition-colors uppercase tracking-tighter">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <div className="h-px bg-slate-100 w-full mb-12"></div>

        <div className="text-center mb-10">
          <h2 className="text-xl font-bold text-slate-800 tracking-tight">Dịch vụ nâng cấp tài khoản</h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-6">
          {UPGRADE_SERVICES.map((item) => (
            <div key={item.id} className="flex flex-col items-center group cursor-pointer">
              {/* Fix: Apply the border class from data as a ring color if available, fallback to ring-slate-100 */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-2xl shadow-sm group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300 ring-1 ${item.border ? item.border.replace('border-', 'ring-') : 'ring-slate-100'}`}>
                {item.icon}
              </div>
              <span className="mt-3 text-[10px] font-semibold text-slate-500 text-center leading-tight px-1 group-hover:text-indigo-600 transition-colors">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchSuggestions;


import React from 'react';
import { Resource } from '../types';

interface ResourceCardProps {
  resource: Resource;
  onSelect: (id: string) => void;
  showStartingPrice?: boolean;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ resource, onSelect, showStartingPrice = true }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount).replace('₫', 'đ');
  };

  const discount = resource.originalPrice
    ? Math.round(((resource.originalPrice - resource.price) / resource.originalPrice) * 100)
    : 0;

  return (
    <div
      onClick={() => onSelect(resource.id)}
      className="group relative rounded-3xl overflow-hidden border-2 border-white/60 hover:border-[#9B87F5]/40 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-3 hover:scale-[1.03]"
      style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.85) 100%)',
        backdropFilter: 'blur(24px) saturate(200%)',
        WebkitBackdropFilter: 'blur(24px) saturate(200%)',
        boxShadow: '0 8px 32px rgba(155, 135, 245, 0.1), 0 0 0 1px rgba(155, 135, 245, 0.05) inset'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 12px 48px rgba(155, 135, 245, 0.2), 0 0 40px rgba(155, 135, 245, 0.3), 0 0 0 1px rgba(155, 135, 245, 0.1) inset';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(155, 135, 245, 0.1), 0 0 0 1px rgba(155, 135, 245, 0.05) inset';
      }}
    >
      {/* Gradient Overlay on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#9B87F5]/0 to-[#6EE7B7]/0 group-hover:from-[#9B87F5]/5 group-hover:to-[#6EE7B7]/5 transition-all duration-500 pointer-events-none z-10"></div>

      {/* Product Image */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <img
          src={resource.thumbnail}
          alt={resource.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />

        {/* Shimmer Effect on Hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

        {/* Duration Badge - Top Left */}
        {resource.duration && (
          <div className="absolute top-3 left-3 text-white text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-tight backdrop-blur-sm" style={{
            background: 'linear-gradient(135deg, #FCD34D 0%, #F59E0B 100%)',
            boxShadow: '0 4px 12px rgba(252, 211, 77, 0.3), 0 0 20px rgba(252, 211, 77, 0.2)'
          }}>
            {resource.duration}
          </div>
        )}

        {/* Discount Badge - Top Right */}
        {discount > 0 && (
          <div className="absolute top-3 right-3 text-white text-sm font-black px-3 py-1.5 rounded-full animate-pulse" style={{
            background: 'linear-gradient(135deg, #9B87F5 0%, #7C3AED 100%)',
            boxShadow: '0 4px 12px rgba(155, 135, 245, 0.4), 0 0 20px rgba(155, 135, 245, 0.3)'
          }}>
            -{discount}%
          </div>
        )}

        {/* Product Badge - Bottom Center */}
        {resource.badge && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#6EE7B7] to-[#10B981] text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-tight shadow-lg backdrop-blur-sm">
            {resource.badge}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="relative z-20 p-5">
        {/* Category Tag */}
        {resource.categoryTag && (
          <span className="inline-block text-xs font-bold uppercase tracking-wide text-[#6EE7B7] mb-2 bg-[#6EE7B7]/10 px-2 py-1 rounded-md">
            {resource.categoryTag}
          </span>
        )}

        {/* Title */}
        <h3 className="text-gray-900 font-bold text-lg mb-3 line-clamp-2 group-hover:text-[#9B87F5] transition-colors leading-tight min-h-[3.5rem]" style={{ fontFamily: 'Outfit, sans-serif' }}>
          {resource.title}
        </h3>

        {/* Price Section */}
        <div className="flex items-end justify-between mb-3">
          <div className="flex flex-col">
            {resource.originalPrice && (
              <span className="text-sm text-gray-400 line-through font-medium">
                {formatCurrency(resource.originalPrice)}
              </span>
            )}
            <span className="text-2xl font-black bg-gradient-to-r from-[#9B87F5] to-[#7C3AED] bg-clip-text text-transparent" style={{ fontFamily: 'Outfit, sans-serif' }}>
              {formatCurrency(resource.price)}
            </span>
          </div>

          {/* Quick Buy Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect(resource.id);
            }}
            className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:shadow-emerald-500/50 transition-all duration-300 transform hover:scale-110 hover:rotate-12 group/btn"
            aria-label="Mua ngay"
          >
            <svg className="w-5 h-5 group-hover/btn:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </button>
        </div>

        {/* Sold Count */}
        {resource.soldCount && (
          <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 px-3 py-2 rounded-lg">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="font-semibold">{resource.soldCount.toLocaleString('vi-VN')}</span>
            <span>đã bán</span>
          </div>
        )}

        {/* Rating Stars */}
        <div className="flex items-center gap-1 mt-3">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className={`w-4 h-4 ${i < Math.floor(resource.rating) ? 'text-amber-400' : 'text-gray-300'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-sm text-gray-600 ml-1 font-medium">({resource.rating.toFixed(1)})</span>
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ boxShadow: '0 0 30px rgba(255, 107, 107, 0.3)' }}></div>
    </div>
  );
};

export default ResourceCard;

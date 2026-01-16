
import React from 'react';
import { ProductGroup } from '../constants';
import { Resource } from '../types';

interface CategorySectionProps {
  group: ProductGroup;
  onSelectProduct: (id: string) => void;
}

const CategorySection: React.FC<CategorySectionProps> = ({ group, onSelectProduct }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount).replace('₫', 'đ');
  };

  return (
    <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden mb-16 flex flex-col md:flex-row min-h-[580px]">
      {/* Sidebar - Branding & Checklist Description Board */}
      <div className="md:w-1/4 bg-[#f8fafc] p-10 border-r border-slate-100 flex flex-col items-start transition-colors hover:bg-[#f1f5f9]">
        <div className="w-24 h-24 bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 flex items-center justify-center text-5xl mb-10 group">
          <span className="group-hover:scale-110 transition-transform duration-300">{group.icon}</span>
        </div>
        
        <h3 className="text-2xl font-black text-slate-900 mb-8 tracking-tighter leading-tight uppercase">
          {group.name}
        </h3>
        
        <div className="w-full space-y-6">
          <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-200 pb-2">Tính năng nổi bật</p>
          <ul className="space-y-4 w-full">
            {group.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-4 text-[14px] text-slate-600 font-semibold leading-relaxed group/item">
                <span className="text-[#059669] flex-none mt-1 group-hover/item:scale-125 transition-transform">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="group-hover/item:text-slate-900 transition-colors">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="mt-auto pt-10 w-full">
           <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm text-center">
             <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">Trạng thái</p>
             <p className="text-xs font-bold text-slate-900">Sẵn sàng nâng cấp</p>
           </div>
        </div>
      </div>

      {/* Grid - Product Variants (1m, 1y, etc.) */}
      <div className="md:w-3/4 p-12 bg-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 content-start">
        {group.products.map((product) => {
          const discount = product.originalPrice 
            ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
            : 0;

          return (
            <div 
              key={product.id}
              onClick={() => onSelectProduct(product.id)}
              className="group flex flex-col h-full bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden hover:border-[#d32f2f] hover:shadow-2xl transition-all duration-500 cursor-pointer"
            >
              <div className="relative aspect-[16/11] bg-slate-900 overflow-hidden">
                <img 
                  src={product.thumbnail} 
                  alt={product.title} 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-80 transition-all duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-60"></div>
                
                <div className="absolute bottom-6 left-6 right-6">
                   <div className="flex items-center gap-2 mb-2">
                     <span className="bg-[#d32f2f] text-white text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md">
                       {product.sku}
                     </span>
                     {discount > 0 && (
                        <span className="bg-emerald-500 text-white text-[9px] font-black px-2 py-0.5 rounded-md">
                          -{discount}%
                        </span>
                     )}
                   </div>
                   <div className="text-white font-black text-sm line-clamp-2 leading-tight drop-shadow-lg">
                     {product.title}
                   </div>
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h4 className="text-slate-800 font-bold text-[15px] leading-snug mb-6 line-clamp-2 flex-grow">
                  {product.title}
                </h4>
                
                <div className="mt-auto pt-6 border-t border-slate-50 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Giá thanh toán</p>
                    <p className="text-[#d32f2f] font-black text-2xl tracking-tighter leading-none">{formatCurrency(product.price)}</p>
                  </div>
                  <div className="w-12 h-12 bg-slate-50 rounded-[1.25rem] flex items-center justify-center text-slate-400 group-hover:bg-[#d32f2f] group-hover:text-white group-hover:shadow-lg group-hover:shadow-red-200 transition-all duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategorySection;

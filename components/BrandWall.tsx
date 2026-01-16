
import React from 'react';

export interface Brand {
  name: string;
  logo: string;
}

interface BrandWallProps {
  brands: Brand[];
  onBrandClick?: (brandName: string) => void;
}

const BrandWall: React.FC<BrandWallProps> = ({ brands, onBrandClick }) => {
  return (
    <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm mb-12">
      <div className="flex flex-wrap justify-center gap-6 md:gap-10 opacity-70 hover:opacity-100 transition-opacity duration-500">
        {brands.map((brand) => (
          <div 
            key={brand.name} 
            onClick={() => onBrandClick?.(brand.name)}
            className="flex items-center gap-3 bg-slate-50 px-6 py-4 rounded-2xl hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all border border-transparent hover:border-slate-100 group cursor-pointer"
          >
            <div className="w-8 h-8 flex items-center justify-center overflow-hidden">
               <img 
                src={brand.logo} 
                alt={brand.name} 
                className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 transition-all"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${brand.name}&background=f1f5f9&color=64748b`;
                }}
              />
            </div>
            <span className="text-[13px] font-bold text-slate-500 group-hover:text-slate-900 transition-colors uppercase tracking-tight">{brand.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BrandWall;

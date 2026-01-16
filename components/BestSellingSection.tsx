
import React from 'react';
import { Resource } from '../types';

interface BestSellingProductCardProps {
    resource: Resource;
    onSelect: (id: string) => void;
}

const BestSellingProductCard: React.FC<BestSellingProductCardProps> = ({ resource, onSelect }) => {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount).replace('₫', 'đ');
    };

    const discount = resource.originalPrice
        ? Math.round(((resource.originalPrice - resource.price) / resource.originalPrice) * 100)
        : 0;

    return (
        <div
            onClick={() => onSelect(resource.id)}
            className="flex-none w-64 bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-red-400 hover:shadow-lg transition-all duration-300 cursor-pointer group"
        >
            {/* Product Image */}
            <div className="relative h-40 bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden">
                <img
                    src={resource.thumbnail}
                    alt={resource.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Duration Label - Top Left */}
                {resource.duration && (
                    <div className="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-black px-3 py-1.5 rounded-lg shadow-lg uppercase tracking-tight">
                        {resource.duration}
                    </div>
                )}

                {/* Discount Badge - Top Right */}
                {discount > 0 && (
                    <div className="absolute top-3 right-3 bg-gradient-to-r from-red-500 to-rose-600 text-white text-xs font-black px-3 py-1.5 rounded-lg shadow-lg">
                        -{discount}%
                    </div>
                )}

                {/* Badge - Bottom Center */}
                {resource.badge && (
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-black px-3 py-1.5 rounded-lg shadow-lg uppercase tracking-tight">
                        {resource.badge}
                    </div>
                )}
            </div>

            {/* Product Info */}
            <div className="p-4">
                {/* Category Tag */}
                {resource.categoryTag && (
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wide text-gray-500 mb-2 bg-gray-100 px-2 py-1 rounded">
                        {resource.categoryTag}
                    </span>
                )}

                {/* Title */}
                <h3 className="text-gray-900 font-bold text-sm mb-3 line-clamp-2 group-hover:text-red-600 transition-colors leading-tight min-h-[40px]">
                    {resource.title}
                </h3>

                {/* Price Section */}
                <div className="flex flex-col gap-1 mb-3">
                    <div className="flex items-baseline gap-2">
                        <span className="text-xs text-gray-500">Từ</span>
                        <span className="text-red-600 font-black text-xl">
                            {formatCurrency(resource.price)}
                        </span>
                    </div>
                    {resource.originalPrice && (
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-400 line-through">
                                {formatCurrency(resource.originalPrice)}
                            </span>
                            <span className="text-xs font-bold text-red-500">
                                -{discount}%
                            </span>
                        </div>
                    )}
                </div>

                {/* Buy Button */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onSelect(resource.id);
                    }}
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-2.5 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg text-sm"
                >
                    Mua ngay
                </button>
            </div>
        </div>
    );
};

interface BestSellingSectionProps {
    products: Resource[];
    onSelectProduct: (id: string) => void;
}

const BestSellingSection: React.FC<BestSellingSectionProps> = ({ products, onSelectProduct }) => {
    return (
        <section className="py-12 bg-gradient-to-br from-red-50 via-white to-orange-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mb-8">
                    <h2 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tight">
                        Sản phẩm bán chạy
                    </h2>
                    <p className="text-sm text-gray-600 font-medium">
                        Những sản phẩm giải trí đang được khách hàng quan tâm.
                    </p>
                </div>

                {/* Horizontal Scroll Container */}
                <div className="relative">
                    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
                        {products.map((product) => (
                            <BestSellingProductCard
                                key={product.id}
                                resource={product}
                                onSelect={onSelectProduct}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BestSellingSection;

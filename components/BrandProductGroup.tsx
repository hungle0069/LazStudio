
import React from 'react';
import { Resource } from '../types';

interface BrandProductCardProps {
    resource: Resource;
    onSelect: (id: string) => void;
}

const BrandProductCard: React.FC<BrandProductCardProps> = ({ resource, onSelect }) => {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount).replace('₫', 'đ');
    };

    const discount = resource.originalPrice
        ? Math.round(((resource.originalPrice - resource.price) / resource.originalPrice) * 100)
        : 0;

    // Determine product type badge
    const getProductTypeBadge = () => {
        if (resource.title.toLowerCase().includes('nâng cấp') || resource.title.toLowerCase().includes('gia hạn')) {
            return 'gia hạn';
        }
        return 'Tài khoản';
    };

    return (
        <div
            onClick={() => onSelect(resource.id)}
            className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:border-red-400 hover:shadow-md transition-all duration-200 cursor-pointer group"
        >
            {/* Product Image */}
            <div className="relative h-32 bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden">
                <img
                    src={resource.thumbnail}
                    alt={resource.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Duration Label - Top Left */}
                {resource.duration && (
                    <div className="absolute top-2 left-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[9px] font-black px-2 py-1 rounded uppercase tracking-tight">
                        {resource.duration}
                    </div>
                )}

                {/* Discount Badge - Top Right */}
                {discount > 0 && (
                    <div className="absolute top-2 right-2 bg-gradient-to-r from-red-500 to-rose-600 text-white text-[9px] font-black px-2 py-1 rounded">
                        -{discount}%
                    </div>
                )}

                {/* Badge - Bottom Center */}
                {resource.badge && (
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-[8px] font-black px-2 py-1 rounded uppercase tracking-tight">
                        {resource.badge}
                    </div>
                )}
            </div>

            <div className="p-4">
                {/* Product Type Badge */}
                <span className="inline-block text-[10px] font-bold uppercase tracking-wide text-blue-600 bg-blue-50 px-2 py-1 rounded mb-2">
                    {getProductTypeBadge()}
                </span>

                {/* Product Title */}
                <h3 className="text-gray-900 font-bold text-sm mb-3 line-clamp-2 group-hover:text-red-600 transition-colors leading-tight min-h-[40px]">
                    {resource.title}
                </h3>

                {/* Price Section */}
                <div className="flex items-end justify-between mb-3">
                    <div className="flex flex-col">
                        <span className="text-red-600 font-black text-xl">
                            {formatCurrency(resource.price)}
                        </span>
                        {resource.originalPrice && (
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded">
                                    -{discount}%
                                </span>
                                <span className="text-xs text-gray-400 line-through">
                                    {formatCurrency(resource.originalPrice)}
                                </span>
                            </div>
                        )}
                    </div>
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

interface BrandProductGroupProps {
    brandName: string;
    logoUrl?: string;
    features: string[];
    products: Resource[];
    onSelectProduct: (id: string) => void;
}

const BrandProductGroup: React.FC<BrandProductGroupProps> = ({
    brandName,
    logoUrl,
    features,
    products,
    onSelectProduct
}) => {
    return (
        <section className="py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Brand Header */}
                <div className="mb-6">
                    <div className="flex items-center gap-3 mb-4">
                        {logoUrl && (
                            <img src={logoUrl} alt={brandName} className="w-10 h-10 object-contain" />
                        )}
                        <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">
                            {brandName}
                        </h2>
                    </div>

                    {/* Features List */}
                    {features && features.length > 0 && (
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-6">
                            {features.map((feature, index) => (
                                <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                                    <svg className="w-5 h-5 text-green-500 flex-none mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Products Grid - 3 columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {products.map((product) => (
                        <BrandProductCard
                            key={product.id}
                            resource={product}
                            onSelect={onSelectProduct}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BrandProductGroup;

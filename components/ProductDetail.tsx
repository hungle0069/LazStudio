
import React, { useState } from 'react';
import { Resource } from '../types';

interface ProductDetailProps {
  product: Resource;
  onBack: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack }) => {
  // Use first package as default or a dummy if none
  const defaultPackage = product.packages?.[0]?.label || 'Gói mặc định';
  const [selectedPackage, setSelectedPackage] = useState(defaultPackage);
  const [quantity, setQuantity] = useState(1);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount).replace('₫', 'đ');
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Breadcrumbs */}
      <div className="bg-slate-50 py-3 border-b border-slate-100 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center text-[13px] font-medium text-slate-500">
            <button onClick={onBack} className="hover:text-[#d32f2f]">Trang chủ</button>
            <span className="mx-2 text-slate-300">/</span>
            <span className="hover:text-[#d32f2f] cursor-pointer">{product.category}</span>
            <span className="mx-2 text-slate-300">/</span>
            <span className="text-slate-900 font-semibold truncate">{product.title}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Left: Gallery (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="aspect-square bg-white border border-slate-100 rounded-2xl overflow-hidden p-4 shadow-sm">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-full object-contain"
              />
            </div>
            {/* Thumbnails */}
            <div className="flex gap-2">
              <div className="w-20 h-20 border-2 border-[#d32f2f] rounded-lg p-1 cursor-pointer">
                <img src={product.thumbnail} alt="thumb" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>

          {/* Center: Info (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 leading-snug mb-2">
                {product.title}
              </h1>
              <div className="space-y-1 text-sm text-slate-500">
                <p>Sku: <span className="text-slate-800 font-medium">{product.sku || 'Đang cập nhật'}</span></p>
                <p>Tình trạng: <span className="text-emerald-600 font-bold">{product.status || 'Còn hàng'}</span></p>
              </div>
            </div>

            <div className="py-4 border-y border-slate-100 flex items-baseline gap-3">
              <span className="text-2xl font-bold text-[#d32f2f]">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-slate-400 line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
            </div>

            {/* Package Selection */}
            <div className="space-y-3">
              <p className="text-sm font-bold text-slate-800">Gói đăng ký:</p>
              <div className="flex flex-wrap gap-2">
                {product.packages?.map((pkg) => (
                  <button
                    key={pkg.label}
                    onClick={() => setSelectedPackage(pkg.label)}
                    className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all ${selectedPackage === pkg.label
                        ? 'bg-[#d32f2f] text-white border-[#d32f2f] shadow-md'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-[#d32f2f]'
                      }`}
                  >
                    {pkg.label} ({formatCurrency(pkg.price)})
                  </button>
                )) || (
                    <span className="text-xs text-slate-400 italic">Chưa có gói đăng ký</span>
                  )}
              </div>
            </div>

            {/* Checklist */}
            <ul className="space-y-2 pt-2">
              <li className="flex items-start gap-2 text-sm text-slate-700">
                <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                <span>Nâng cấp trên <strong className="text-[#d32f2f]">tài khoản chính chủ</strong></span>
              </li>
              <li className="flex items-start gap-2 text-sm text-slate-700">
                <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                <span>Nâng cấp trước, <strong className="text-[#d32f2f]">thanh toán sau</strong></span>
              </li>
              <li className="flex items-start gap-2 text-sm text-slate-700">
                <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                <span><strong className="text-[#d32f2f]">Bảo hành</strong> trong toàn bộ thời gian của gói</span>
              </li>
            </ul>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold text-slate-800">Số lượng:</span>
              <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 hover:bg-slate-200 font-bold border-r border-slate-200"
                >-</button>
                <div className="px-5 py-1.5 text-sm font-bold">{quantity}</div>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 hover:bg-slate-200 font-bold border-l border-slate-200"
                >+</button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="flex-1 bg-[#111111] text-white rounded-xl py-4 flex flex-col items-center justify-center hover:bg-black transition-all">
                <span className="font-bold uppercase tracking-wide">MUA NGAY</span>
                <span className="text-[10px] opacity-70">Thời gian hoàn tất từ 1-10 phút</span>
              </button>
              <button className="flex-1 bg-white border-2 border-[#d32f2f] text-[#d32f2f] rounded-xl py-4 font-bold flex items-center justify-center gap-2 hover:bg-red-50 transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Thêm vào giỏ
              </button>
            </div>
          </div>

          {/* Right: Sidebars (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-6">
            {/* Promo Box */}
            <div className="border border-[#d32f2f] rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-[#d32f2f] text-white px-5 py-3 flex items-center gap-2 font-bold text-sm">
                <span>🎁</span> Khuyến mãi đặc biệt
              </div>
              <div className="p-5 bg-white space-y-3 text-[13px] text-slate-600 leading-relaxed">
                <p>- Giảm <strong className="text-[#d32f2f]">10%</strong> khi mua từ 2 sản phẩm trở lên.</p>
                <p>- Giảm trực tiếp 10%, tối đa <strong className="text-[#d32f2f]">200.000 VNĐ</strong> khi thanh toán.</p>
                <p>- <strong className="text-[#d32f2f]">Bảo hành 1-1:</strong> Trong vòng 1 năm.</p>
                <p>- Tặng canva pro với hóa đơn trên 1.000.000 đ.</p>
              </div>
            </div>

            {/* Policy Box */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-[#111111] text-white px-5 py-3 flex items-center gap-2 font-bold text-sm">
                <span className="text-emerald-400">✓</span> Chính sách Shop Tài Khoản
              </div>
              <div className="p-5 bg-white space-y-6">
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center flex-none">🆓</div>
                  <div>
                    <h5 className="text-[13px] font-bold text-slate-800">Miễn phí</h5>
                    <p className="text-[11px] text-slate-500">Trải nghiệm một số sản phẩm</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center flex-none">🎁</div>
                  <div>
                    <h5 className="text-[13px] font-bold text-slate-800">Quà tặng</h5>
                    <p className="text-[11px] text-slate-500">Với hóa đơn trên 1 triệu</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center flex-none">🛡️</div>
                  <div>
                    <h5 className="text-[13px] font-bold text-slate-800">Bảo hành</h5>
                    <p className="text-[11px] text-slate-500">Toàn bộ thời gian của gói đăng ký</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center flex-none">📞</div>
                  <div>
                    <h5 className="text-[13px] font-bold text-slate-800">Hotline: 0387.022.876</h5>
                    <p className="text-[11px] text-slate-500">Hỗ trợ 24/7</p>
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 p-2 text-center text-[10px] text-slate-400 border-t border-slate-100">
                Click để xem
              </div>
            </div>
          </div>


        </div>
      </div>

      {/* Product Description & Policies Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pb-12 space-y-8">

        {/* Product Description */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="bg-gradient-to-r from-[#d32f2f] to-[#b71c1c] text-white px-6 py-4">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <span>📝</span> Mô Tả Sản Phẩm
            </h2>
          </div>
          <div className="p-6 space-y-6">
            {/* Description */}
            <div>
              <p className="text-slate-700 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <span className="text-[#d32f2f]">✨</span> Đặc Điểm Nổi Bật
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3 bg-slate-50 rounded-lg p-3 border border-slate-100">
                      <span className="text-emerald-600 font-bold text-lg mt-0.5 flex-none">✓</span>
                      <span className="text-sm text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Warranty */}
            {product.warranty && (
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4">
                <h3 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <span className="text-amber-600">🛡️</span> Chính Sách Bảo Hành
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {product.warranty}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Policies Section */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="bg-gradient-to-r from-[#111111] to-[#333333] text-white px-6 py-4">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <span>📋</span> Chính Sách Mua Hàng
            </h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Return Policy */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-none">
                    <span className="text-2xl">🔄</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Chính Sách Đổi Trả</h3>
                    <p className="text-xs text-slate-500">Đảm bảo quyền lợi khách hàng</p>
                  </div>
                </div>
                <div className="pl-15 space-y-2 text-sm text-slate-600">
                  <p>• Đổi trả trong <strong className="text-[#d32f2f]">7 ngày</strong> nếu sản phẩm bị lỗi</p>
                  <p>• Hoàn tiền <strong className="text-[#d32f2f]">100%</strong> nếu không nâng cấp được</p>
                  <p>• Hỗ trợ đổi sang sản phẩm khác cùng giá trị</p>
                </div>
              </div>

              {/* Warranty Policy */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-none">
                    <span className="text-2xl">🛡️</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Chính Sách Bảo Hành</h3>
                    <p className="text-xs text-slate-500">Cam kết chất lượng dịch vụ</p>
                  </div>
                </div>
                <div className="pl-15 space-y-2 text-sm text-slate-600">
                  <p>• Bảo hành <strong className="text-[#d32f2f]">toàn bộ thời gian</strong> của gói đăng ký</p>
                  <p>• Hỗ trợ kỹ thuật <strong className="text-[#d32f2f]">24/7</strong> miễn phí</p>
                  <p>• Đổi mới ngay nếu có sự cố trong thời gian bảo hành</p>
                </div>
              </div>

              {/* Payment Policy */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-none">
                    <span className="text-2xl">💳</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Chính Sách Thanh Toán</h3>
                    <p className="text-xs text-slate-500">An toàn và tiện lợi</p>
                  </div>
                </div>
                <div className="pl-15 space-y-2 text-sm text-slate-600">
                  <p>• <strong className="text-[#d32f2f]">Nâng cấp trước, thanh toán sau</strong> khi thành công</p>
                  <p>• Hỗ trợ thanh toán qua Momo, Banking, Thẻ</p>
                  <p>• Xuất hóa đơn VAT theo yêu cầu</p>
                </div>
              </div>

              {/* Delivery Policy */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-none">
                    <span className="text-2xl">🚀</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Chính Sách Giao Hàng</h3>
                    <p className="text-xs text-slate-500">Nhanh chóng và chính xác</p>
                  </div>
                </div>
                <div className="pl-15 space-y-2 text-sm text-slate-600">
                  <p>• Giao hàng ngay sau khi thanh toán thành công</p>
                  <p>• Thời gian xử lý: <strong className="text-[#d32f2f]">1-10 phút</strong></p>
                  <p>• Nhận thông báo qua Email/Zalo/SMS</p>
                </div>
              </div>

              {/* Customer Support */}
              <div className="space-y-3 md:col-span-2">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-none">
                    <span className="text-2xl">📞</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Hỗ Trợ Khách Hàng</h3>
                    <p className="text-xs text-slate-500">Luôn sẵn sàng phục vụ bạn</p>
                  </div>
                </div>
                <div className="pl-15 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <span className="text-[#d32f2f] font-bold">📱</span>
                    <div>
                      <p className="font-semibold text-slate-900">Hotline</p>
                      <p className="text-[#d32f2f] font-bold">0387.022.876</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#d32f2f] font-bold">💬</span>
                    <div>
                      <p className="font-semibold text-slate-900">Zalo</p>
                      <p>Chat trực tiếp 24/7</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#d32f2f] font-bold">📘</span>
                    <div>
                      <p className="font-semibold text-slate-900">Facebook</p>
                      <p>Inbox hỗ trợ nhanh</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;

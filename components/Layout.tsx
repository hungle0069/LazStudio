
import React, { ReactNode, useState } from 'react';
import { MEGA_MENU_DATA } from '../constants';
import AuthModal from './AuthModal';

interface LayoutProps {
  children: ReactNode;
  onSearch?: (query: string) => void;
  onCategorySelect?: (category: string) => void;
  onLoyaltyClick?: () => void;
  activeTab?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, onSearch, onCategorySelect, onLoyaltyClick, activeTab }) => {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const handleCategoryClick = (category: string) => {
    onCategorySelect?.(category);
    setIsMegaMenuOpen(false);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
    onSearch?.(e.target.value);
  };

  return (
    <div className="min-h-screen flex flex-col font-['Inter']">
      {/* Promotional Top Banner */}
      <div className="bg-gradient-to-r from-[#9B87F5] via-[#7C3AED] to-[#6EE7B7] text-white py-2.5 text-center text-xs font-semibold no-print backdrop-blur-sm">
        <p className="flex items-center justify-center gap-2">
          <span className="text-base">🎉</span>
          <span>Khuyến mãi đặc biệt: Giảm 20% cho đơn hàng đầu tiên - Mã:</span>
          <span className="font-black bg-white/25 px-3 py-1 rounded-full backdrop-blur-sm">LAZSTUDIO20</span>
        </p>
      </div>


      {/* Top Bar - Glassmorphism */}
      <div className="glass-nav py-4 sticky top-0 z-[70]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity group" onClick={() => handleCategoryClick('')}>
            <div className="w-11 h-11 bg-gradient-to-br from-[#9B87F5] to-[#7C3AED] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-[#9B87F5]/30 group-hover:shadow-xl group-hover:shadow-[#9B87F5]/40 transition-all group-hover:scale-105" style={{ fontFamily: 'Outfit, sans-serif' }}>
              L
            </div>
            <div>
              <span className="text-2xl font-black bg-gradient-to-r from-[#9B87F5] to-[#6EE7B7] bg-clip-text text-transparent block leading-none" style={{ fontFamily: 'Outfit, sans-serif' }}>
                LazStudio
              </span>
              <span className="text-[10px] text-[#6EE7B7] font-bold uppercase tracking-wider">Premium Marketplace</span>
            </div>
          </div>

          {/* Search Bar - Glass Effect */}
          <div className="flex items-center gap-4 flex-grow max-w-2xl mx-6">
            <div className="relative w-full group">
              <input
                type="text"
                placeholder="Tìm ChatGPT, Adobe, Netflix, VPN..."
                value={searchValue}
                onChange={handleSearchChange}
                className="w-full pl-5 pr-12 py-3 bg-white/80 backdrop-blur-md border-2 border-white/50 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9B87F5]/30 focus:border-[#9B87F5] transition-all font-medium hover:border-[#9B87F5]/30 hover:bg-white/90 shadow-md"
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-[#9B87F5] transition-colors">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => { setAuthMode('login'); setIsAuthModalOpen(true); }}
              className="text-gray-700 font-bold text-xs uppercase tracking-tight hover:text-[#9B87F5] transition-colors px-4 py-2 rounded-xl hover:bg-[#9B87F5]/5"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Đăng nhập
            </button>
            <button
              onClick={() => { setAuthMode('register'); setIsAuthModalOpen(true); }}
              className="bg-gradient-to-r from-[#9B87F5] to-[#7C3AED] text-white px-6 py-2.5 rounded-full text-xs font-black shadow-lg shadow-[#9B87F5]/30 uppercase tracking-tight hover:shadow-xl hover:shadow-[#9B87F5]/40 hover:scale-105 transition-all"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Đăng ký
            </button>
          </div>
        </div>
      </div>


      {/* Main Nav */}
      <nav className="bg-gradient-to-r from-[#9B87F5] to-[#6EE7B7] text-white sticky top-[69px] z-[60] shadow-xl shadow-[#9B87F5]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-[48px]">
            <button
              onClick={() => handleCategoryClick('')}
              className={`px-5 h-full flex items-center text-xs font-black hover:bg-white/15 transition-all uppercase tracking-tight ${activeTab === 'home' ? 'bg-white/25' : ''}`}
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              TRANG CHỦ
            </button>

            <div
              className="h-full"
              onMouseEnter={() => setIsMegaMenuOpen(true)}
              onMouseLeave={() => setIsMegaMenuOpen(false)}
            >
              <button className={`px-5 h-full flex items-center gap-2 text-xs font-black transition-all uppercase tracking-tight ${isMegaMenuOpen ? 'bg-white text-[#9B87F5]' : 'hover:bg-white/15'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
                SẢN PHẨM
                <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${isMegaMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Mega Menu Content */}
              <div className={`fixed left-0 w-full bg-white/95 backdrop-blur-xl text-gray-900 shadow-2xl border-b border-gray-100 transition-all duration-300 origin-top overflow-hidden ${isMegaMenuOpen ? 'opacity-100 translate-y-0 h-auto py-12' : 'opacity-0 -translate-y-4 h-0 py-0 pointer-events-none'}`}>
                <div className="max-w-7xl mx-auto px-8 grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-12">
                  {MEGA_MENU_DATA.map((section, idx) => (
                    <div key={idx} className="group/section">
                      <button
                        onClick={() => handleCategoryClick(section.title)}
                        className="text-xs font-black text-gray-900 mb-4 uppercase tracking-tight flex items-center gap-2 hover:text-[#9B87F5] text-left transition-colors"
                        style={{ fontFamily: 'Outfit, sans-serif' }}
                      >
                        <span className="w-1 h-5 bg-gradient-to-b from-[#9B87F5] to-[#6EE7B7] rounded-full"></span>
                        {section.title}
                      </button>
                      <ul className="space-y-3.5">
                        {section.items.map((item, itemIdx) => (
                          <li key={itemIdx}>
                            <button
                              onClick={() => handleCategoryClick(item)}
                              className="text-xs text-gray-600 font-medium hover:text-[#9B87F5] hover:translate-x-1 transition-all inline-block text-left"
                            >
                              {item}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={onLoyaltyClick}
              className={`px-5 h-full flex items-center text-xs font-black hover:bg-white/15 transition-all uppercase tracking-tight ${activeTab === 'loyalty' ? 'bg-white/25' : ''}`}
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              NÂNG HẠNG
            </button>
            <a href="#blog" className="px-5 h-full flex items-center text-xs font-black hover:bg-white/15 uppercase tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>TIN TỨC</a>
            <a href="#support" className="px-5 h-full flex items-center text-xs font-black hover:bg-white/15 uppercase tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>HỖ TRỢ</a>
          </div>
        </div>
      </nav>

      <main className="flex-grow">{children}</main>

      {/* Enhanced Footer */}
      <footer className="bg-gray-900 text-gray-400 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-800 pb-16">
            {/* Brand Column */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#9B87F5] to-[#7C3AED] rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md" style={{ fontFamily: 'Outfit, sans-serif' }}>L</div>
                <span className="text-xl font-black text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>LazStudio</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                Hệ thống cung cấp tài khoản premium uy tín hàng đầu Việt Nam. Cam kết chất lượng, bảo hành chính hãng, hỗ trợ 24/7.
              </p>
              <div className="flex gap-4">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#9B87F5] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                </a>
                <a href="https://zalo.me" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 4.975 0 11.111c0 3.497 1.745 6.616 4.472 8.652V24l4.086-2.242c1.09.301 2.246.464 3.442.464 6.627 0 12-4.974 12-11.111C24 4.975 18.627 0 12 0z" /></svg>
                </a>
                <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" /></svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Liên kết nhanh</h4>
              <ul className="space-y-3 text-sm">
                <li><button onClick={() => handleCategoryClick('Chat GPT - Open AI')} className="hover:text-white transition-colors hover:translate-x-1 inline-block">ChatGPT Plus</button></li>
                <li><button onClick={() => handleCategoryClick('Adobe')} className="hover:text-white transition-colors hover:translate-x-1 inline-block">Adobe Creative Cloud</button></li>
                <li><button onClick={() => handleCategoryClick('Netflix')} className="hover:text-white transition-colors hover:translate-x-1 inline-block">Netflix Premium</button></li>
                <li><button onClick={() => handleCategoryClick('Spotify Premium')} className="hover:text-white transition-colors hover:translate-x-1 inline-block">Spotify Premium</button></li>
                <li><button onClick={onLoyaltyClick} className="hover:text-white transition-colors hover:translate-x-1 inline-block">Chương trình Loyalty</button></li>
              </ul>
            </div>

            {/* Contact & Support */}
            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Liên hệ & Hỗ trợ</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <span>📞</span>
                  <a href="tel:0387022876" className="hover:text-white transition-colors">0387.022.876</a>
                </li>
                <li className="flex items-center gap-2">
                  <span>✉️</span>
                  <a href="mailto:support@lazstudio.vn" className="hover:text-white transition-colors">support@lazstudio.vn</a>
                </li>
                <li className="flex items-center gap-2">
                  <span>💬</span>
                  <span>Zalo: 0387.022.876</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>🕐</span>
                  <span>Hỗ trợ 24/7</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-500">© 2024 LazStudio. Bảo hành toàn vẹn gói đăng ký. Mọi quyền được bảo lưu.</p>
            <div className="flex gap-6 text-xs">
              <a href="#terms" className="hover:text-white transition-colors">Điều khoản dịch vụ</a>
              <a href="#privacy" className="hover:text-white transition-colors">Chính sách bảo mật</a>
              <a href="#refund" className="hover:text-white transition-colors">Chính sách hoàn tiền</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Support Button */}
      <div className="fixed bottom-6 right-6 z-50 no-print">
        <a
          href="https://zalo.me/0387022876"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 bg-gradient-to-br from-[#9B87F5] to-[#7C3AED] rounded-full flex items-center justify-center text-white shadow-xl shadow-[#9B87F5]/40 hover:scale-110 hover:shadow-2xl hover:shadow-[#9B87F5]/50 transition-all animate-pulse"
        >
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.373 0 0 4.975 0 11.111c0 3.497 1.745 6.616 4.472 8.652V24l4.086-2.242c1.09.301 2.246.464 3.442.464 6.627 0 12-4.974 12-11.111C24 4.975 18.627 0 12 0z" />
          </svg>
        </a>
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authMode}
      />
    </div>
  );
};

export default Layout;
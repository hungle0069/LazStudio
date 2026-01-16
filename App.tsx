
import React, { useState, useMemo, useEffect } from 'react';
import Layout from './components/Layout';
import ResourceCard from './components/ResourceCard';
import ProductDetail from './components/ProductDetail';
import LoyaltyView from './components/LoyaltyView';
import CategorySection from './components/CategorySection';
import TrendingInsightsView from './components/TrendingInsightsView';
import SearchSuggestions from './components/SearchSuggestions';
import BrandWall, { Brand } from './components/BrandWall';
import CategoryOverview from './components/CategoryOverview';
import CategoryProductPage from './components/CategoryProductPage';
import { MOCK_RESOURCES, PRODUCT_GROUPS, MEGA_MENU_DATA } from './constants';
import { Resource } from './types';

const BRANDS_MAP: Record<string, Brand[]> = {
  'HỌC TẬP, KHÓA HỌC': [
    { name: 'Duolingo', logo: 'https://img.icons8.com/color/48/duolingo.png' },
    { name: 'Grammarly', logo: 'https://img.icons8.com/color/48/grammarly.png' },
    { name: 'Coursera', logo: 'https://img.icons8.com/color/48/coursera.png' },
    { name: 'Quizlet', logo: 'https://img.icons8.com/color/48/quizlet.png' },
    { name: 'Datacamp', logo: 'https://img.icons8.com/color/48/data-configuration.png' },
    { name: 'QuillBot', logo: 'https://img.icons8.com/color/48/quill-with-ink.png' }
  ],
  'PHẦN MỀM, CÔNG CỤ AI': [
    { name: 'OpenAI', logo: 'https://img.icons8.com/color/48/openai.png' },
    { name: 'Midjourney', logo: 'https://img.icons8.com/color/48/midjourney.png' },
    { name: 'Claude', logo: 'https://anthropic.com/favicon.ico' },
    { name: 'Perplexity', logo: 'https://www.perplexity.ai/favicon.ico' }
  ],
  'DỊCH VỤ TĂNG TƯƠNG TÁC': [
    { name: 'Facebook', logo: 'https://img.icons8.com/color/48/facebook-new.png' },
    { name: 'TikTok', logo: 'https://img.icons8.com/color/48/tiktok--v1.png' },
    { name: 'Google Maps', logo: 'https://img.icons8.com/color/48/google-maps-new.png' },
    { name: 'Instagram', logo: 'https://img.icons8.com/color/48/instagram-new.png' }
  ],
  'BẢO MẬT, VPN': [
    { name: 'NordVPN', logo: 'https://img.icons8.com/color/48/nordvpn.png' },
    { name: 'ExpressVPN', logo: 'https://img.icons8.com/color/48/expressvpn.png' },
    { name: 'Surfshark', logo: 'https://img.icons8.com/color/48/surfshark.png' }
  ],
  'CÔNG VIỆC VĂN PHÒNG': [
    { name: 'Windows 11', logo: 'https://img.icons8.com/color/48/windows-11.png' },
    { name: 'Office 365', logo: 'https://img.icons8.com/color/48/microsoft-office-2019.png' },
    { name: 'Copilot', logo: 'https://img.icons8.com/color/48/microsoft-copilot.png' },
    { name: 'Google Drive', logo: 'https://img.icons8.com/color/48/google-drive--v1.png' }
  ],
  'ĐỒ HỌA, EDIT VIDEO': [
    { name: 'Adobe', logo: 'https://img.icons8.com/color/48/adobe-creative-cloud.png' },
    { name: 'Canva', logo: 'https://img.icons8.com/color/48/canva.png' },
    { name: 'Capcut', logo: 'https://img.icons8.com/color/48/capcut.png' }
  ]
};

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isLoyaltyView, setIsLoyaltyView] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedProductId, selectedCategory, isLoyaltyView]);

  // Global error listener for Quota issues
  useEffect(() => {
    const handleError = (event: ErrorEvent | PromiseRejectionEvent) => {
      const msg = (event instanceof PromiseRejectionEvent ? event.reason?.message : event.message) || '';
      if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
        setQuotaExceeded(true);
      }
    };
    window.addEventListener('error', handleError);
    window.addEventListener('unhandledrejection', handleError);
    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleError);
    };
  }, []);

  const handleSelectApiKey = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setQuotaExceeded(false);
      window.location.reload();
    }
  };

  const parentCategory = useMemo(() => {
    if (!selectedCategory) return null;
    const found = MEGA_MENU_DATA.find(menu =>
      menu.title === selectedCategory || menu.items.includes(selectedCategory)
    );
    return found ? found.title : null;
  }, [selectedCategory]);

  const filteredResources = useMemo(() => {
    return MOCK_RESOURCES.filter(r => {
      const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.description.toLowerCase().includes(searchQuery.toLowerCase());

      const categoryMatch = !selectedCategory ||
        r.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        r.title.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        PRODUCT_GROUPS.some(g => g.parentCategory === selectedCategory && r.id.includes(g.id)) ||
        (selectedCategory === 'DỊCH VỤ TĂNG TƯƠNG TÁC' && r.category === 'Engagement Services');

      return matchesSearch && categoryMatch;
    });
  }, [searchQuery, selectedCategory]);

  const activeGroups = useMemo(() => {
    if (!selectedCategory) return [];
    return PRODUCT_GROUPS.filter(group =>
      group.parentCategory === selectedCategory || group.subCategory === selectedCategory
    );
  }, [selectedCategory]);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category || null);
    setSelectedProductId(null);
    setIsLoyaltyView(false);
    setSearchQuery('');
  };

  const selectedProduct = useMemo(() =>
    MOCK_RESOURCES.find(p => p.id === selectedProductId),
    [selectedProductId]);

  const handleBrandClick = (brandName: string) => {
    // Tìm kiếm sản phẩm liên quan đến thương hiệu vừa click
    setSearchQuery(brandName);
    setSelectedProductId(null);
    setIsLoyaltyView(false);
  };

  return (
    <Layout
      onSearch={setSearchQuery}
      onCategorySelect={handleCategorySelect}
      onLoyaltyClick={() => { setIsLoyaltyView(true); setSelectedCategory(null); setSelectedProductId(null); }}
      activeTab={isLoyaltyView ? 'loyalty' : (!selectedCategory && !selectedProductId ? 'home' : '')}
    >
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 py-3 px-4 text-center sticky top-[52px] z-[55]">
          <p className="text-amber-800 text-sm font-medium">
            ⚠️ Hệ thống đang quá tải.
            <button onClick={handleSelectApiKey} className="ml-3 underline font-black hover:text-amber-900 transition-colors">
              Sử dụng API Key cá nhân
            </button>
          </p>
        </div>
      )}

      {isLoyaltyView ? (
        <LoyaltyView />
      ) : selectedProduct ? (
        <ProductDetail product={selectedProduct} onBack={() => setSelectedProductId(null)} />
      ) : (selectedCategory === 'GIẢI TRÍ, NGHE NHẠC' || selectedCategory === 'HỌC TẬP, KHÓA HỌC') && !searchQuery ? (
        <CategoryProductPage
          category={selectedCategory}
          allProducts={filteredResources}
          onSelectProduct={setSelectedProductId}
        />
      ) : (
        <div className="animate-in fade-in duration-700">
          {!selectedCategory && !searchQuery && (
            <section className="relative pt-20 pb-24 overflow-hidden bg-gradient-to-br from-[#FFF5F5] via-white to-[#F3F0FF] border-b border-gray-100">
              {/* Floating Orbs Background */}
              <div className="absolute top-20 right-20 w-72 h-72 bg-[#9B87F5]/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float"></div>
              <div className="absolute bottom-20 left-20 w-72 h-72 bg-[#6EE7B7]/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float" style={{ animationDelay: '2s' }}></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#10B981]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float" style={{ animationDelay: '4s' }}></div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-12">
                <div className="lg:w-3/5">
                  {/* Badge */}
                  <div className="inline-block mb-6">
                    <span className="bg-gradient-to-r from-[#FCD34D] via-[#F59E0B] to-[#9B87F5] text-white px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wide shadow-lg backdrop-blur-sm" style={{ fontFamily: 'Outfit, sans-serif', boxShadow: '0 4px 20px rgba(252, 211, 77, 0.4), 0 0 40px rgba(252, 211, 77, 0.3)' }}>
                      🎯 Uy tín #1 Việt Nam
                    </span>
                  </div>

                  {/* Title */}
                  <h1 className="text-7xl md:text-8xl font-black text-gray-900 tracking-tight mb-6 leading-[1.02]" style={{ fontFamily: 'Outfit, sans-serif', letterSpacing: '-0.03em' }}>
                    LazStudio <br />
                    <span className="relative inline-block">
                      <span className="bg-gradient-to-r from-[#9B87F5] via-[#7C3AED] to-[#6EE7B7] bg-clip-text text-transparent" style={{ filter: 'drop-shadow(0 0 40px rgba(155, 135, 245, 0.4))' }}>Premium Apps</span>
                    </span>
                  </h1>

                  {/* Description */}
                  <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-xl font-medium leading-relaxed">
                    Hệ thống cung cấp tài khoản AI, VPN, Adobe, Office 365, Netflix và các dịch vụ premium uy tín hàng đầu Việt Nam.
                  </p>

                  {/* CTAs */}
                  <div className="flex gap-4 flex-wrap">
                    <button
                      onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })}
                      className="group relative bg-gradient-to-r from-[#9B87F5] to-[#7C3AED] text-white px-10 py-4 rounded-2xl font-black uppercase tracking-tight transition-all hover:-translate-y-1 hover:scale-105 text-sm overflow-hidden"
                      style={{
                        fontFamily: 'Outfit, sans-serif',
                        boxShadow: '0 10px 30px rgba(155, 135, 245, 0.3), 0 0 40px rgba(155, 135, 245, 0.2)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = '0 20px 40px rgba(155, 135, 245, 0.4), 0 0 60px rgba(155, 135, 245, 0.5)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = '0 10px 30px rgba(155, 135, 245, 0.3), 0 0 40px rgba(155, 135, 245, 0.2)';
                      }}
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        Khám phá ngay
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    </button>
                    <button
                      onClick={() => { setIsLoyaltyView(true); setSelectedCategory(null); setSelectedProductId(null); }}
                      className="bg-white/90 backdrop-blur-md text-[#9B87F5] px-10 py-4 rounded-2xl font-black shadow-lg border-2 border-[#9B87F5]/20 uppercase tracking-tight transition-all hover:bg-white hover:shadow-xl hover:-translate-y-1 hover:border-[#9B87F5]/40 text-sm"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                      ⭐ Ưu đãi VIP
                    </button>
                  </div>

                  {/* Trust Indicators */}
                  <div className="flex gap-6 mt-12">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#9B87F5]/10 to-[#9B87F5]/20 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 text-[#9B87F5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Outfit, sans-serif' }}>50K+</div>
                        <div className="text-xs text-gray-500 font-medium">Khách hàng</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#6EE7B7]/10 to-[#6EE7B7]/20 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 text-[#6EE7B7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Outfit, sans-serif' }}>99%</div>
                        <div className="text-xs text-gray-500 font-medium">Hài lòng</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hero Image */}
                <div className="lg:w-2/5 rounded-3xl overflow-hidden shadow-2xl border-4 border-white group relative">
                  <img
                    src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800"
                    className="w-full h-[480px] object-cover group-hover:scale-110 transition-transform duration-[5s]"
                    alt="Premium Services"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#9B87F5]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {/* Floating Stats Card */}
                  <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-xl rounded-2xl p-4 shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs text-gray-500 font-medium mb-1">Sản phẩm</div>
                        <div className="text-2xl font-black bg-gradient-to-r from-[#9B87F5] to-[#6EE7B7] bg-clip-text text-transparent" style={{ fontFamily: 'Outfit, sans-serif' }}>200+</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 font-medium mb-1">Đánh giá</div>
                        <div className="flex items-center gap-1">
                          <span className="text-2xl font-black text-amber-400" style={{ fontFamily: 'Outfit, sans-serif' }}>4.9</span>
                          <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {!selectedCategory && !searchQuery && <SearchSuggestions />}

          <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-14">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-8 w-1.5 bg-gradient-to-b from-[#9B87F5] to-[#6EE7B7] rounded-full"></div>
                <h2 className="text-4xl font-black text-gray-900 tracking-tight uppercase" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  {selectedCategory ? selectedCategory : (searchQuery ? `Kết quả cho: ${searchQuery}` : 'Sản phẩm nổi bật')}
                </h2>
              </div>
              <p className="text-lg text-gray-600 font-medium ml-5">
                {selectedCategory ? `Khám phá các giải pháp tối ưu cho ${selectedCategory}` : 'Danh sách những tài khoản được cộng đồng tin dùng nhất.'}
              </p>
            </div>

            {/* Category Overview */}
            {selectedCategory && <CategoryOverview category={selectedCategory} />}

            {parentCategory && BRANDS_MAP[parentCategory] && (
              <BrandWall brands={BRANDS_MAP[parentCategory]} onBrandClick={handleBrandClick} />
            )}

            {activeGroups.length > 0 ? (
              <div className="space-y-12">
                {activeGroups.map(group => (
                  <CategorySection key={group.id} group={group} onSelectProduct={setSelectedProductId} />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                {filteredResources.map(resource => (
                  <ResourceCard key={resource.id} resource={resource} onSelect={setSelectedProductId} />
                ))}
              </div>
            )}

            {filteredResources.length === 0 && (
              <div className="text-center py-28 bg-gradient-to-br from-[#FFF5F5] to-[#F3F0FF] rounded-3xl border-2 border-dashed border-[#9B87F5]/20">
                <div className="text-6xl mb-6">🔍</div>
                <h3 className="text-3xl font-black text-gray-900 mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>Không tìm thấy sản phẩm!</h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto text-lg">Thử tìm kiếm với từ khóa khác hoặc quay lại trang chủ để khám phá các sản phẩm nổi bật.</p>
                <button
                  onClick={() => handleCategorySelect('')}
                  className="bg-gradient-to-r from-[#9B87F5] to-[#7C3AED] text-white px-8 py-3 rounded-2xl font-black shadow-lg shadow-[#9B87F5]/30 uppercase tracking-tight hover:shadow-xl hover:scale-105 transition-all text-sm"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  Về trang chủ
                </button>
              </div>
            )}
          </section>

          {!selectedCategory && !searchQuery && <TrendingInsightsView />}
        </div>
      )}
    </Layout>
  );
};

export default App;

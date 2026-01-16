
import { Resource, SuggestionItem } from './types';

export interface ProductGroup {
  id: string;
  name: string;
  logoUrl?: string;
  icon: string;
  description: string;
  parentCategory: string;
  subCategory: string;
  features: string[];
  products: Resource[];
}

export const MEGA_MENU_DATA = [
  {
    title: 'HỌC TẬP, KHÓA HỌC',
    items: ['Học ngoại ngữ', 'Khóa học giá rẻ', 'Học lập trình', 'Công cụ học tập', 'Tài khoản học tập khác']
  },
  {
    title: 'PHẦN MỀM, CÔNG CỤ AI',
    items: ['Chat GPT - Open AI', 'Claude AI', 'Midjourney', 'Perplexity Pro', 'Công cụ AI khác']
  },
  {
    title: 'DỊCH VỤ TĂNG TƯƠNG TÁC',
    items: ['Đánh giá Google 5*', 'Tăng Like, Cmt, View FB', 'Tăng View, Tim TikTok', 'Tài khoản Facebook', 'Tài khoản Google']
  },
  {
    title: 'GIẢI TRÍ, NGHE NHẠC',
    items: ['Youtube Premium', 'Spotify Premium', 'Netflix', 'Vieon, FPT Play', 'Apple Music']
  },
  {
    title: 'ĐỒ HỌA, EDIT VIDEO',
    items: ['Adobe', 'Canva Pro', 'Capcut Pro', 'Freepik, Pngtree, Pikbest']
  },
  {
    title: 'BẢO MẬT, VPN',
    items: ['ExpressVPN', 'NordVPN', 'Surfshark', 'HMA VPN', 'Proton VPN', 'AdGuard']
  }
];

export const SEARCH_SUGGESTIONS: SuggestionItem[] = [
  { id: 's1', label: 'ChatGPT Plus', icon: '🤖', gradient: 'from-emerald-100 to-teal-100' },
  { id: 's2', label: 'HMA VPN', icon: '🛡️', gradient: 'from-amber-100 to-orange-100' },
  { id: 's3', label: 'Adobe All Apps', icon: '🎨', gradient: 'from-red-100 to-orange-100' },
  { id: 's4', label: 'Google Maps 5*', icon: '📍', gradient: 'from-blue-100 to-cyan-100' },
  { id: 's5', label: 'TikTok View', icon: '🎵', gradient: 'from-slate-100 to-slate-200' },
  { id: 's6', label: 'Canva Pro', icon: '🖌️', gradient: 'from-cyan-100 to-blue-100' },
];

export const UPGRADE_SERVICES: SuggestionItem[] = [
  { id: 'u1', label: 'Youtube', icon: '📺', gradient: 'from-red-50 to-rose-100' },
  { id: 'u2', label: 'Spotify', icon: '🎧', gradient: 'from-green-50 to-emerald-100' },
  { id: 'u3', label: 'TikTok', icon: '🎵', gradient: 'from-slate-50 to-slate-200' },
  { id: 'u4', label: 'Facebook', icon: '👥', gradient: 'from-blue-50 to-indigo-100' },
  { id: 'u5', label: 'Google Maps', icon: '📍', border: 'border-blue-100', gradient: 'from-blue-50 to-sky-100' },
];

export const MOCK_RESOURCES: Resource[] = [
  // === HỌC TẬP, KHÓA HỌC ===

  // Duolingo Super
  {
    id: 'duolingo-super-1month',
    title: 'Duolingo Super 1 tháng',
    category: 'Học ngoại ngữ' as any,
    price: 19000,
    originalPrice: 150000,
    thumbnail: '/images/products/duolingo.png',
    description: 'Học ngoại ngữ không giới hạn với Super Duolingo',
    features: ['Không quảng cáo', 'Tiến bộ nhanh hơn', 'Luyện tập không giới hạn', 'Trái tim vô hạn', 'Học ngoại tuyến', 'Theo dõi tiến trình chi tiết'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 1850,
    soldCount: 1850,
    categoryTag: 'HỌC TẬP',
    badge: 'Tài khoản',
    duration: '1 THÁNG',
    packages: [{ label: 'Gói 1 tháng', price: 19000 }]
  },
  {
    id: 'duolingo-super-1year',
    title: 'Duolingo Super 1 năm',
    category: 'Học ngoại ngữ' as any,
    price: 290000,
    originalPrice: 1850000,
    thumbnail: '/images/products/duolingo.png',
    description: 'Học ngoại ngữ không giới hạn với Super Duolingo cả năm',
    features: ['Không quảng cáo', 'Tiến bộ nhanh hơn', 'Luyện tập không giới hạn', 'Trái tim vô hạn', 'Học ngoại tuyến', 'Theo dõi tiến trình chi tiết'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 1420,
    soldCount: 1420,
    categoryTag: 'HỌC TẬP',
    badge: 'gia hạn',
    duration: '1 NĂM',
    packages: [{ label: 'Gói 1 năm', price: 290000 }]
  },

  // Grammarly Premium
  {
    id: 'grammarly-premium-1month-ai',
    title: 'Grammarly Premium (AI) 1 tháng 1 thiết bị',
    category: 'Học ngoại ngữ' as any,
    price: 109000,
    originalPrice: 400000,
    thumbnail: 'https://img.icons8.com/color/240/grammarly.png',
    description: 'Kiểm tra ngữ pháp tiếng Anh chuyên nghiệp với AI',
    features: ['Kiểm tra ngữ pháp nâng cao', 'Tích hợp Grammarly AI', 'Gợi ý từ vựng phong phú', 'Kiểm tra phong cách viết', 'Kiểm tra đạo văn', 'Gợi ý cấu trúc câu', 'Tích hợp đa nền tảng'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 1650,
    soldCount: 1650,
    categoryTag: 'HỌC TẬP',
    badge: 'Tài khoản',
    duration: '1 THÁNG',
    packages: [{ label: 'Gói 1 tháng', price: 109000 }]
  },
  {
    id: 'grammarly-premium-1year',
    title: 'Grammarly Premium 1 năm',
    category: 'Học ngoại ngữ' as any,
    price: 590000,
    originalPrice: 1500000,
    thumbnail: 'https://img.icons8.com/color/240/grammarly.png',
    description: 'Kiểm tra ngữ pháp tiếng Anh chuyên nghiệp cả năm',
    features: ['Kiểm tra ngữ pháp nâng cao', 'Gợi ý từ vựng phong phú', 'Kiểm tra phong cách viết', 'Kiểm tra đạo văn', 'Tích hợp đa nền tảng'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 980,
    soldCount: 980,
    categoryTag: 'HỌC TẬP',
    badge: 'Tài khoản',
    duration: '1 NĂM',
    packages: [{ label: 'Gói 1 năm', price: 590000 }]
  },
  {
    id: 'grammarly-premium-1year-ai',
    title: 'Grammarly Premium (AI) 1 năm',
    category: 'Học ngoại ngữ' as any,
    price: 109000,
    originalPrice: 400000,
    thumbnail: 'https://img.icons8.com/color/240/grammarly.png',
    description: 'Kiểm tra ngữ pháp với AI cả năm',
    features: ['Kiểm tra ngữ pháp nâng cao', 'Tích hợp Grammarly AI', 'Gợi ý từ vựng phong phú', 'Kiểm tra đạo văn', 'Tích hợp đa nền tảng'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 1120,
    categoryTag: 'HỌC TẬP',
    badge: 'Tài khoản',
    duration: '1 NĂM',
    packages: [{ label: 'Gói 1 năm', price: 109000 }]
  },
  {
    id: 'grammarly-premium-3months',
    title: 'Grammarly Premium (AI) 3 tháng',
    category: 'Học ngoại ngữ' as any,
    price: 109000,
    originalPrice: 400000,
    thumbnail: 'https://img.icons8.com/color/240/grammarly.png',
    description: 'Nâng cấp Grammarly Premium với AI',
    features: ['Kiểm tra ngữ pháp nâng cao', 'Tích hợp Grammarly AI', 'Gợi ý từ vựng phong phú', 'Tích hợp đa nền tảng'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 850,
    categoryTag: 'HỌC TẬP',
    badge: 'Nâng cấp',
    duration: '3 THÁNG',
    packages: [{ label: 'Gói 3 tháng', price: 109000 }]
  },

  // Quizlet
  {
    id: 'quizlet-plus-1year',
    title: 'Quizlet Plus 1 năm',
    category: 'Công cụ học tập' as any,
    price: 399000,
    originalPrice: 990000,
    thumbnail: 'https://img.icons8.com/color/240/quizlet.png',
    description: 'Học tập hiệu quả với flashcard thông minh',
    features: ['Học ngoại tuyến', 'Tạo Flashcard không giới hạn', 'Hình ảnh và âm thanh nâng cao', 'Tự tối ưu hóa việc học', 'Chế độ học tập tùy chỉnh', 'Theo dõi tiến độ chi tiết'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 1280,
    soldCount: 1280,
    categoryTag: 'HỌC TẬP',
    badge: 'Nâng cấp',
    duration: '1 NĂM',
    packages: [{ label: 'Gói 1 năm', price: 399000 }]
  },
  {
    id: 'quizlet-teacher-1year',
    title: 'Quizlet Teacher 1 năm',
    category: 'Công cụ học tập' as any,
    price: 450000,
    originalPrice: 1190000,
    thumbnail: 'https://img.icons8.com/color/240/quizlet.png',
    description: 'Công cụ dạy học chuyên nghiệp cho giáo viên',
    features: ['Tạo bài tập và theo dõi tiến độ học sinh', 'Phòng họp nhóm (Breakout Room)', 'Flashcard không giới hạn', 'Theo dõi tiến độ chi tiết'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 920,
    categoryTag: 'HỌC TẬP',
    badge: 'Nâng cấp',
    duration: '1 NĂM',
    packages: [{ label: 'Gói 1 năm', price: 450000 }]
  },

  // Datacamp Premium
  {
    id: 'datacamp-premium-3months-account',
    title: 'Datacamp Premium 3 tháng',
    category: 'Học lập trình' as any,
    price: 199000,
    originalPrice: 750000,
    thumbnail: 'https://img.icons8.com/color/240/data-configuration.png',
    description: 'Học khoa học dữ liệu và lập trình chuyên nghiệp',
    features: ['Khóa học tương tác về khoa học dữ liệu', 'Chứng chỉ hoàn thành', 'Học tập dựa trên dự án', 'Đánh giá kỹ năng', 'Hướng dẫn từ chuyên gia', 'Học trực tuyến linh hoạt'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 1150,
    soldCount: 1150,
    categoryTag: 'HỌC TẬP',
    badge: 'Tài khoản',
    duration: '3 THÁNG',
    packages: [{ label: 'Gói 3 tháng', price: 199000 }]
  },
  {
    id: 'datacamp-premium-3months-upgrade',
    title: 'Datacamp Premium 3 tháng',
    category: 'Học lập trình' as any,
    price: 199000,
    originalPrice: 750000,
    thumbnail: 'https://img.icons8.com/color/240/data-configuration.png',
    description: 'Nâng cấp Datacamp Premium',
    features: ['Khóa học tương tác về khoa học dữ liệu', 'Chứng chỉ hoàn thành', 'Học tập dựa trên dự án', 'Hướng dẫn từ chuyên gia'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 890,
    categoryTag: 'HỌC TẬP',
    badge: 'Nâng cấp',
    duration: '3 THÁNG',
    packages: [{ label: 'Gói 3 tháng', price: 199000 }]
  },
  {
    id: 'datacamp-premium-6months',
    title: 'Datacamp Premium 6 tháng',
    category: 'Học lập trình' as any,
    price: 349000,
    originalPrice: 1500000,
    thumbnail: 'https://img.icons8.com/color/240/data-configuration.png',
    description: 'Nâng cấp Datacamp Premium 6 tháng',
    features: ['Khóa học tương tác về khoa học dữ liệu', 'Chứng chỉ hoàn thành', 'Học tập dựa trên dự án', 'Hướng dẫn từ chuyên gia'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 720,
    categoryTag: 'HỌC TẬP',
    badge: 'Nâng cấp',
    duration: '6 THÁNG',
    packages: [{ label: 'Gói 6 tháng', price: 349000 }]
  },

  // QuillBot Premium
  {
    id: 'quillbot-premium-1month',
    title: 'QuillBot Premium 1 tháng 2 thiết bị',
    category: 'Công cụ học tập' as any,
    price: 99000,
    originalPrice: 250000,
    thumbnail: 'https://img.icons8.com/color/240/quill-with-ink.png',
    description: 'Công cụ paraphrase và viết lại văn bản thông minh',
    features: ['Chế độ Paraphrasing nâng cao', 'Kiểm tra ngữ pháp và chính tả', 'Đề xuất từ vựng thay thế', 'Tích hợp với các công cụ viết', 'Chế độ tóm tắt văn bản', 'Số lượng từ không giới hạn'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 1340,
    soldCount: 1340,
    categoryTag: 'HỌC TẬP',
    badge: 'Tài khoản',
    duration: '1 THÁNG',
    packages: [{ label: 'Gói 1 tháng', price: 99000 }]
  },

  // Mate Translate
  {
    id: 'mate-translate-lifetime',
    title: 'Mate Translate vĩnh viễn',
    category: 'Học ngoại ngữ' as any,
    price: 99000,
    originalPrice: 1500000,
    thumbnail: 'https://img.icons8.com/color/240/google-translate.png',
    description: 'Công cụ dịch thuật đa năng vĩnh viễn',
    features: ['Dịch cụm từ, tra từ điển', 'Chuyển văn bản thành lời nói', 'Dịch nội dung trang Web', 'Phiên âm chuẩn quốc tế cho tiếng Trung', 'Lưu trữ nội dung đã dịch Offline'],
    warranty: 'Bảo hành vĩnh viễn',
    status: 'Còn hàng',
    rating: 4.7,
    downloads: 980,
    soldCount: 980,
    categoryTag: 'HỌC TẬP',
    badge: 'Tài khoản',
    packages: [{ label: 'Vĩnh viễn', price: 99000 }]
  },

  // Hello Chinese
  {
    id: 'hello-chinese-premium-1year',
    title: 'Hello Chinese Premium 1 năm',
    category: 'Học ngoại ngữ' as any,
    price: 550000,
    originalPrice: 1280000,
    thumbnail: 'https://img.icons8.com/color/240/china.png',
    description: 'Học tiếng Trung từ cơ bản đến nâng cao',
    features: ['Thiết kế cho người mới bắt đầu', '2.000 Video từ người Trung Quốc bản địa', 'Toàn bộ kiến thức đến HSK4', 'Chức năng viết chữ Hán bằng tay', 'Học trên đa thiết bị'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 760,
    categoryTag: 'HỌC TẬP',
    badge: 'Tài khoản',
    duration: '1 NĂM',
    packages: [{ label: 'Gói 1 năm', price: 550000 }]
  },
  {
    id: 'hello-chinese-premium-plus-1year',
    title: 'Hello Chinese Premium Plus 1 năm',
    category: 'Học ngoại ngữ' as any,
    price: 550000,
    originalPrice: 1280000,
    thumbnail: 'https://img.icons8.com/color/240/china.png',
    description: 'Học tiếng Trung nâng cao với AI',
    features: ['Thiết kế cho người mới bắt đầu', '2.000 Video từ người bản địa', 'Toàn bộ kiến thức đến HSK4', 'Viết chữ Hán bằng tay', 'Hỗ trợ AI', 'Mở nội dung phụ'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 650,
    categoryTag: 'HỌC TẬP',
    badge: 'Tài khoản',
    duration: '1 NĂM',
    packages: [{ label: 'Gói 1 năm', price: 550000 }]
  },

  // Busuu
  {
    id: 'busuu-premium-plus-1year',
    title: 'Busuu Premium Plus 1 năm',
    category: 'Học ngoại ngữ' as any,
    price: 490000,
    originalPrice: 2190000,
    thumbnail: 'https://img.icons8.com/color/240/language.png',
    description: 'Học 14 ngôn ngữ với phương pháp hiện đại',
    features: ['Các khóa học chuyên ngành', 'Lặp lại ngắt quãng', 'Ôn tập ngữ pháp', 'Phản hồi ưu tiên', 'Bỏ qua bài học', 'Không quảng cáo', 'Nhận chứng chỉ Busuu'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 840,
    categoryTag: 'HỌC TẬP',
    badge: 'Nâng cấp',
    duration: '1 NĂM',
    packages: [{ label: 'Gói 1 năm', price: 490000 }]
  },
  {
    id: 'busuu-premium-1year',
    title: 'Busuu Premium 1 năm',
    category: 'Học ngoại ngữ' as any,
    price: 490000,
    originalPrice: 2190000,
    thumbnail: 'https://img.icons8.com/color/240/language.png',
    description: 'Học ngôn ngữ hiệu quả với Busuu',
    features: ['Các khóa học chuyên ngành', 'Lặp lại ngắt quãng', 'Ôn tập ngữ pháp', 'Không quảng cáo', 'Nhận chứng chỉ Busuu'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 720,
    categoryTag: 'HỌC TẬP',
    badge: 'Nâng cấp',
    duration: '1 NĂM',
    packages: [{ label: 'Gói 1 năm', price: 490000 }]
  },

  // Coursera
  {
    id: 'coursera-course',
    title: 'Khóa học Coursera',
    category: 'Khóa học giá rẻ' as any,
    price: 150000,
    thumbnail: '/images/products/coursera.png',
    description: 'Kích hoạt khóa học Coursera bất kỳ',
    features: ['Học mọi lúc mọi nơi', 'Khóa học từ trường đại học uy tín', 'Giảng viên chất lượng cao', 'Cấp chứng chỉ sau khi hoàn thành', 'Truy cập diễn đàn học tập'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 1450,
    soldCount: 1450,
    categoryTag: 'HỌC TẬP',
    badge: 'kích hoạt',
    packages: [{ label: 'Kích hoạt khóa học', price: 150000 }]
  },
  {
    id: 'coursera-plus-7days',
    title: 'Coursera Plus - 7 ngày',
    category: 'Khóa học giá rẻ' as any,
    price: 150000,
    originalPrice: 1500000,
    thumbnail: '/images/products/coursera.png',
    description: 'Truy cập không giới hạn khóa học Coursera trong 7 ngày',
    features: ['Học mọi lúc mọi nơi', 'Khóa học từ trường đại học uy tín', 'Cấp chứng chỉ', 'Truy cập diễn đàn học tập'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 1280,
    categoryTag: 'HỌC TẬP',
    badge: 'Tài khoản',
    duration: '7 NGÀY',
    packages: [{ label: 'Gói 7 ngày', price: 150000 }]
  },
  {
    id: 'coursera-business-3months',
    title: 'Coursera Business 3 tháng',
    category: 'Khóa học giá rẻ' as any,
    price: 150000,
    originalPrice: 1500000,
    thumbnail: '/images/products/coursera.png',
    description: 'Nâng cấp Coursera Business cho doanh nghiệp',
    features: ['Học mọi lúc mọi nơi', 'Khóa học từ trường đại học uy tín', 'Cấp chứng chỉ', 'Quản lý nhóm học tập'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 890,
    categoryTag: 'HỌC TẬP',
    badge: 'Nâng cấp',
    duration: '3 THÁNG',
    packages: [{ label: 'Gói 3 tháng', price: 150000 }]
  },
  {
    id: 'coursera-business-6months',
    title: 'Coursera Business 6 tháng',
    category: 'Khóa học giá rẻ' as any,
    price: 150000,
    originalPrice: 1500000,
    thumbnail: '/images/products/coursera.png',
    description: 'Nâng cấp Coursera Business 6 tháng',
    features: ['Học mọi lúc mọi nơi', 'Khóa học từ trường đại học uy tín', 'Cấp chứng chỉ', 'Quản lý nhóm học tập'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 760,
    categoryTag: 'HỌC TẬP',
    badge: 'Nâng cấp',
    duration: '6 THÁNG',
    packages: [{ label: 'Gói 6 tháng', price: 150000 }]
  },

  // Turnitin
  {
    id: 'turnitin-1month',
    title: 'Turnitin 1 tháng',
    category: 'Công cụ học tập' as any,
    price: 249000,
    originalPrice: 399000,
    thumbnail: 'https://img.icons8.com/color/240/plagiarism.png',
    description: 'Kiểm tra đạo văn chuyên nghiệp',
    features: ['Kiểm tra đạo văn chính xác', 'Trích xuất nguồn từ bài viết đạo văn', 'Hỗ trợ đa ngôn ngữ', 'Lưu trữ cơ sở dữ liệu', 'Tích hợp lớp học'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 1120,
    categoryTag: 'HỌC TẬP',
    badge: 'Nâng cấp',
    duration: '1 THÁNG',
    packages: [{ label: 'Gói 1 tháng', price: 249000 }]
  },
  {
    id: 'turnitin-3months',
    title: 'Turnitin 3 tháng',
    category: 'Công cụ học tập' as any,
    price: 419000,
    originalPrice: 599000,
    thumbnail: 'https://img.icons8.com/color/240/plagiarism.png',
    description: 'Kiểm tra đạo văn chuyên nghiệp 3 tháng',
    features: ['Kiểm tra đạo văn chính xác', 'Trích xuất nguồn', 'Hỗ trợ đa ngôn ngữ', 'Tích hợp lớp học'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 890,
    categoryTag: 'HỌC TẬP',
    badge: 'Nâng cấp',
    duration: '3 THÁNG',
    packages: [{ label: 'Gói 3 tháng', price: 419000 }]
  },
  {
    id: 'turnitin-6months',
    title: 'Turnitin 6 tháng',
    category: 'Công cụ học tập' as any,
    price: 629000,
    originalPrice: 839000,
    thumbnail: 'https://img.icons8.com/color/240/plagiarism.png',
    description: 'Kiểm tra đạo văn chuyên nghiệp 6 tháng',
    features: ['Kiểm tra đạo văn chính xác', 'Trích xuất nguồn', 'Hỗ trợ đa ngôn ngữ', 'Tích hợp lớp học'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 720,
    categoryTag: 'HỌC TẬP',
    badge: 'Nâng cấp',
    duration: '6 THÁNG',
    packages: [{ label: 'Gói 6 tháng', price: 629000 }]
  },
  {
    id: 'turnitin-12months',
    title: 'Turnitin 12 tháng',
    category: 'Công cụ học tập' as any,
    price: 799000,
    originalPrice: 1190000,
    thumbnail: 'https://img.icons8.com/color/240/plagiarism.png',
    description: 'Kiểm tra đạo văn chuyên nghiệp cả năm',
    features: ['Kiểm tra đạo văn chính xác', 'Trích xuất nguồn', 'Hỗ trợ đa ngôn ngữ', 'Tích hợp lớp học'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 950,
    categoryTag: 'HỌC TẬP',
    badge: 'Nâng cấp',
    duration: '12 THÁNG',
    packages: [{ label: 'Gói 12 tháng', price: 799000 }]
  },

  // Mathway Premium
  {
    id: 'mathway-premium-1year',
    title: 'Mathway Premium 1 năm',
    category: 'Công cụ học tập' as any,
    price: 390000,
    originalPrice: 2880000,
    thumbnail: 'https://img.icons8.com/color/240/math.png',
    description: 'Giải toán thông minh với AI',
    features: ['Giải toán nhanh chóng', 'Nhiều cách giải chi tiết', 'Học toán theo từng bước', 'Hỗ trợ đại số, lượng giác, thống kê, hóa học, vật lý', 'Công cụ tính toán đa dạng', 'Giải toán bằng giọng nói', 'Lưu trữ và giải toán ngoại tuyến'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 1340,
    soldCount: 1340,
    categoryTag: 'HỌC TẬP',
    badge: 'Tài khoản',
    duration: '1 NĂM',
    packages: [{ label: 'Gói 1 năm', price: 390000 }]
  },

  // LinkedIn Learning (Lynda)
  {
    id: 'lynda-premium-lifetime',
    title: 'Lynda Premium vĩnh viễn',
    category: 'Khóa học giá rẻ' as any,
    price: 290000,
    originalPrice: 1500000,
    thumbnail: 'https://img.icons8.com/color/240/linkedin-learning.png',
    description: 'Học không giới hạn với LinkedIn Learning',
    features: ['Không giới hạn khóa học', 'Xem Video trên nhiều thiết bị', 'Thực hành khi học lý thuyết', 'Transcript cho phép copy nội dung Text', 'Tải khóa học về học Offline'],
    warranty: 'Bảo hành vĩnh viễn',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 980,
    categoryTag: 'HỌC TẬP',
    badge: 'Tài khoản',
    packages: [{ label: 'Vĩnh viễn', price: 290000 }]
  },

  // JetBrains All Products Pack
  {
    id: 'jetbrains-all-products-1year',
    title: 'JetBrains All Products Pack 1 năm',
    category: 'Học lập trình' as any,
    price: 490000,
    originalPrice: 6900000,
    thumbnail: 'https://img.icons8.com/color/240/jetbrains.png',
    description: 'Bộ công cụ lập trình chuyên nghiệp',
    features: ['Truy cập đầy đủ các IDE của JetBrains', 'Tính năng hỗ trợ lập trình tiên tiến', 'Tích hợp đa dạng công cụ hỗ trợ', 'Cập nhật thường xuyên', 'Hỗ trợ đa nền tảng'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 1560,
    soldCount: 1560,
    categoryTag: 'HỌC TẬP',
    badge: 'Nâng cấp',
    duration: '1 NĂM',
    packages: [{ label: 'Gói 1 năm', price: 490000 }]
  },

  // Ginger Premium
  {
    id: 'ginger-premium-1month',
    title: 'Ginger Premium 1 tháng',
    category: 'Công cụ học tập' as any,
    price: 59000,
    originalPrice: 600000,
    thumbnail: 'https://img.icons8.com/color/240/grammar.png',
    description: 'Kiểm tra ngữ pháp và viết lại văn bản thông minh',
    features: ['Tích hợp AI', 'Kiểm tra đạo văn, ngữ pháp và chính tả', 'Cải thiện phong cách viết', 'Dịch thuật đa ngôn ngữ', 'Soạn thảo văn bản chuyên nghiệp', 'Tích hợp với nhiều công cụ soạn thảo'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.7,
    downloads: 890,
    categoryTag: 'HỌC TẬP',
    badge: 'Tài khoản',
    duration: '1 THÁNG',
    packages: [{ label: 'Gói 1 tháng', price: 59000 }]
  },


  // === PHẦN MỀM, CÔNG CỤ AI ===

  // ChatGPT Plus
  {
    id: 'chatgpt-plus',
    title: 'Nâng Cấp ChatGPT Plus Chính Chủ Giá Rẻ',
    category: 'Chat GPT - Open AI' as any,
    price: 99000,
    originalPrice: 150000,
    thumbnail: 'https://img.icons8.com/color/240/chatgpt.png',
    description: 'AI mạnh mẽ nhất từ OpenAI với GPT-4o',
    features: ['GPT-4o không giới hạn', 'Phản hồi nhanh hơn', 'Ưu tiên truy cập', 'Tính năng mới nhất'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 2150,
    soldCount: 2150,
    categoryTag: 'CÔNG CỤ AI',
    packages: [{ label: 'Gói 1 tháng', price: 99000 }]
  },

  // Claude AI
  {
    id: 'claude-pro',
    title: 'Mua Claude AI Pro Giá Rẻ',
    category: 'Claude AI' as any,
    price: 149000,
    originalPrice: 250000,
    thumbnail: 'https://img.icons8.com/fluency/240/chatbot.png',
    description: 'AI suy luận vượt trội từ Anthropic',
    features: ['Claude 3 Opus', 'Xử lý văn bản dài', 'Phân tích chuyên sâu', 'An toàn và đáng tin cậy'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 980,
    packages: [{ label: 'Gói 1 tháng', price: 149000 }]
  },

  // Midjourney
  {
    id: 'midjourney-pro',
    title: 'Tài Khoản Midjourney Pro Giá Rẻ',
    category: 'Midjourney' as any,
    price: 250000,
    originalPrice: 450000,
    thumbnail: 'https://img.icons8.com/fluency/240/artificial-intelligence.png',
    description: 'Tạo ảnh nghệ thuật AI chuyên nghiệp',
    features: ['Tạo ảnh không giới hạn', 'Chất lượng cao nhất', 'Fast mode', 'Stealth mode'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 1120,
    packages: [{ label: 'Gói 1 tháng', price: 250000 }]
  },

  // Perplexity Pro
  {
    id: 'perplexity-pro',
    title: 'Nâng Cấp Perplexity Pro Giá Rẻ',
    category: 'Perplexity Pro' as any,
    price: 129000,
    originalPrice: 200000,
    thumbnail: 'https://img.icons8.com/fluency/240/search.png',
    description: 'Công cụ tìm kiếm AI thông minh nhất',
    features: ['Tìm kiếm AI', 'Trích dẫn nguồn', 'Không giới hạn', 'GPT-4 và Claude'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 670,
    packages: [{ label: 'Gói 1 tháng', price: 129000 }]
  },

  // Cursor AI
  {
    id: 'cursor-ai-pro',
    title: 'Mua Tài Khoản Cursor AI Pro 1 Tháng Giá Rẻ',
    category: 'Công cụ AI khác' as any,
    price: 89000,
    originalPrice: 150000,
    thumbnail: 'https://img.icons8.com/fluency/240/code.png',
    description: 'Trình soạn thảo code với AI tích hợp',
    features: ['AI code completion', 'Chat với codebase', 'Refactor tự động', 'Hỗ trợ mọi ngôn ngữ'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 540,
    packages: [{ label: 'Gói 1 tháng', price: 89000 }]
  },

  // === DỊCH VỤ TĂNG TƯƠNG TÁC ===

  // Google Maps
  {
    id: 'google-maps-review',
    title: 'Đánh Giá Google Maps 5 Sao',
    category: 'Engagement Services' as any,
    price: 15000,
    originalPrice: 25000,
    thumbnail: 'https://img.icons8.com/color/240/google-maps-new.png',
    description: 'Tăng uy tín địa điểm kinh doanh với đánh giá 5 sao',
    features: ['Đánh giá thật', 'Kèm nhận xét', 'An toàn 100%', 'Bảo hành rớt'],
    warranty: 'Bảo hành rớt đánh giá trong 30 ngày',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 3200,
    packages: [{ label: '1 đánh giá', price: 15000 }]
  },

  // Facebook Follow
  {
    id: 'facebook-follow',
    title: 'Tăng Follow Facebook',
    category: 'Engagement Services' as any,
    price: 50000,
    originalPrice: 80000,
    thumbnail: 'https://img.icons8.com/color/240/facebook-new.png',
    description: 'Tăng lượt theo dõi cho Profile hoặc Fanpage',
    features: ['Follow thật', 'Tăng dần tự nhiên', 'Bảo hành rớt', 'An toàn tài khoản'],
    warranty: 'Bảo hành rớt trong 60 ngày',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 2800,
    packages: [{ label: '1000 follow', price: 50000 }]
  },

  // TikTok
  {
    id: 'tiktok-view-like',
    title: 'Tăng Tim & View TikTok',
    category: 'Engagement Services' as any,
    price: 35000,
    originalPrice: 60000,
    thumbnail: 'https://img.icons8.com/color/240/tiktok--v1.png',
    description: 'Đưa video lên xu hướng với tim và view ổn định',
    features: ['View thật', 'Tim tự nhiên', 'Tăng dần', 'Bảo hành rớt'],
    warranty: 'Bảo hành rớt trong 30 ngày',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 4100,
    packages: [{ label: '10000 view', price: 35000 }]
  },

  // === GIẢI TRÍ, NGHE NHẠC ===

  // Netflix - 1 Month
  {
    id: 'netflix-premium-1month',
    title: 'Netflix Premium 1 tháng - Tài khoản',
    category: 'Netflix' as any,
    price: 99000,
    originalPrice: 260000,
    thumbnail: 'https://cdn.divineshop.vn/image/catalog/Anh-SP/Kh%C3%A1c/NETFLIX-1thang-88147.png',
    description: 'Xem phim chất lượng 4K HDR không giới hạn',
    features: ['4K Ultra HD', '4 màn hình cùng lúc', 'Tải về xem offline', 'Không quảng cáo'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 5200,
    soldCount: 5200,
    categoryTag: 'GIẢI TRÍ',
    badge: 'PREMIUM',
    duration: '1 THÁNG',
    packages: [{ label: 'Gói 1 tháng', price: 99000 }]
  },

  // Netflix - 1 Day
  {
    id: 'netflix-premium-1day',
    title: 'Netflix Premium 1 ngày - Tài khoản',
    category: 'Netflix' as any,
    price: 19000,
    originalPrice: 260000,
    thumbnail: 'https://cdn.divineshop.vn/image/catalog/Anh-SP/Netflix/NETFLIX-1ngay%20(1)-49447.png',
    description: 'Trải nghiệm Netflix Premium chất lượng 4K trong 1 ngày',
    features: ['4K Ultra HD', '4 màn hình cùng lúc', 'Tải về xem offline', 'Không quảng cáo'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 3800,
    soldCount: 3800,
    categoryTag: 'GIẢI TRÍ',
    badge: 'PREMIUM',
    duration: '1 NGÀY',
    packages: [{ label: 'Gói 1 ngày', price: 19000 }]
  },

  // Netflix - 1 Week
  {
    id: 'netflix-premium-1week',
    title: 'Netflix Premium 1 tuần - Tài khoản',
    category: 'Netflix' as any,
    price: 39000,
    originalPrice: 260000,
    thumbnail: 'https://cdn.divineshop.vn/image/catalog/Anh-SP/Netflix/NETFLIX-1tuan%20(1)-76597.png',
    description: 'Xem Netflix Premium trong 1 tuần với giá ưu đãi',
    features: ['4K Ultra HD', '4 màn hình cùng lúc', 'Tải về xem offline', 'Không quảng cáo'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 4200,
    soldCount: 4200,
    categoryTag: 'GIẢI TRÍ',
    badge: 'PREMIUM',
    duration: '1 TUẦN',
    packages: [{ label: 'Gói 1 tuần', price: 39000 }]
  },


  // Spotify
  {
    id: 'spotify-premium',
    title: 'Spotify Premium Nâng Cấp Chính Chủ',
    category: 'Spotify Premium' as any,
    price: 25000,
    originalPrice: 65000,
    thumbnail: 'https://img.icons8.com/color/240/spotify.png',
    description: 'Nghe nhạc chất lượng cao không quảng cáo',
    features: ['Không quảng cáo', 'Chất lượng cao', 'Tải về', 'Nghe offline'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 4800,
    soldCount: 4800,
    categoryTag: 'GIẢI TRÍ',
    packages: [{ label: 'Gói 1 tháng', price: 25000 }]
  },

  // Youtube Premium - 1 Year
  {
    id: 'youtube-premium-1year',
    title: 'YouTube Premium + Music 1 năm (Gia hạn)',
    category: 'Youtube Premium' as any,
    price: 720000,
    originalPrice: 6720000,
    thumbnail: 'https://cdn.divineshop.vn/image/catalog/Anh-SP/Youtube/YouTube%20Premium%20Music-1nam-65910.png',
    description: 'Xem Youtube không quảng cáo, nghe nhạc tắt màn hình',
    features: ['Không quảng cáo', 'Phát nền', 'Tải video', 'Youtube Music'],
    warranty: 'Nâng cấp trên email của bạn, bảo hành trọn đời',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 6100,
    soldCount: 6100,
    categoryTag: 'GIẢI TRÍ',
    badge: 'PREMIUM',
    duration: '1 NĂM',
    packages: [{ label: 'Gói 12 tháng', price: 720000 }]
  },

  // Youtube Premium - 6 Months
  {
    id: 'youtube-premium-6months',
    title: 'YouTube Premium + Music 6 tháng (Gia hạn)',
    category: 'Youtube Premium' as any,
    price: 360000,
    originalPrice: 3360000,
    thumbnail: 'https://cdn.divineshop.vn/image/catalog/Anh-SP/Youtube/YouTube%20Premium%20Music-6thang-48726.png',
    description: 'Xem Youtube không quảng cáo, nghe nhạc tắt màn hình trong 6 tháng',
    features: ['Không quảng cáo', 'Phát nền', 'Tải video', 'Youtube Music'],
    warranty: 'Nâng cấp trên email của bạn, bảo hành trọn đời',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 4500,
    soldCount: 4500,
    categoryTag: 'GIẢI TRÍ',
    badge: 'PREMIUM',
    duration: '6 THÁNG',
    packages: [{ label: 'Gói 6 tháng', price: 360000 }]
  },


  // FPT Play
  {
    id: 'fpt-play-vip',
    title: 'Nâng Cấp Tài Khoản FPT Play SMAX',
    category: 'Vieon, FPT Play' as any,
    price: 149000,
    originalPrice: 520000,
    thumbnail: 'https://img.icons8.com/color/240/play-button-circled.png',
    description: 'Xem phim, thể thao trực tiếp chất lượng cao',
    features: ['Phim bản quyền', 'Thể thao trực tiếp', 'Kênh truyền hình', 'Xem không giới hạn'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 1200,
    packages: [{ label: 'Gói 1 năm', price: 149000 }]
  },

  // VieON
  {
    id: 'vieon-vip',
    title: 'Mua Tài Khoản VieON Giá Rẻ Chỉ Từ 39K',
    category: 'Vieon, FPT Play' as any,
    price: 30000,
    originalPrice: 69000,
    thumbnail: 'https://img.icons8.com/color/240/video.png',
    description: 'Giảm trực tiếp 10%, tối đa 200.000 VNĐ khi thanh toán từ 1 triệu đồng',
    features: ['Phim Việt độc quyền', 'Thể thao trực tiếp', 'Kênh truyền hình', 'Xem mọi thiết bị'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.7,
    downloads: 980,
    packages: [{ label: 'Gói 1 tháng', price: 30000 }]
  },

  // === ĐỒ HỌA, EDIT VIDEO ===

  // Adobe
  {
    id: 'adobe-all-apps',
    title: 'Mua Adobe Bản Quyền Chính Hãng Giá Rẻ',
    category: 'Adobe' as any,
    price: 99000,
    originalPrice: 740000,
    thumbnail: 'https://img.icons8.com/color/240/adobe-creative-cloud.png',
    description: 'Trọn bộ 20+ ứng dụng đồ họa chuyên nghiệp',
    features: ['Adobe Full App giá rẻ', '20+ ứng dụng', 'Cập nhật mới nhất', 'Cloud storage'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 3400,
    soldCount: 3400,
    categoryTag: 'ĐỒ HỌA',
    packages: [{ label: 'Gói 1 tháng', price: 99000 }]
  },

  // Canva Pro
  {
    id: 'canva-pro',
    title: 'Nâng Cấp Canva Pro',
    category: 'Canva Pro' as any,
    price: 25000,
    originalPrice: 59000,
    thumbnail: 'https://img.icons8.com/color/240/canva.png',
    description: 'Thiết kế dễ dàng cho tất cả mọi người',
    features: ['100M+ ảnh premium', 'Xóa phông', 'Resize magic', 'Brand kit'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 5600,
    soldCount: 5600,
    categoryTag: 'ĐỒ HỌA',
    packages: [{ label: 'Gói 1 tháng', price: 25000 }]
  },

  // Capcut Pro
  {
    id: 'capcut-pro',
    title: 'Nâng Cấp Capcut Pro',
    category: 'Capcut Pro' as any,
    price: 35000,
    originalPrice: 69000,
    thumbnail: 'https://img.icons8.com/color/240/video-editing.png',
    description: 'Edit video chuyên nghiệp trên mọi thiết bị',
    features: ['Hiệu ứng premium', 'Xóa phông AI', 'Xuất 4K', 'Không watermark'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 4200,
    packages: [{ label: 'Gói 1 tháng', price: 35000 }]
  },

  // Freepik
  {
    id: 'freepik-premium',
    title: 'Tài Khoản Freepik Premium',
    category: 'Freepik, Pngtree, Pikbest' as any,
    price: 79000,
    originalPrice: 150000,
    thumbnail: 'https://img.icons8.com/color/240/image.png',
    description: 'Tải hàng triệu tài nguyên đồ họa premium',
    features: ['Tải không giới hạn', 'Không cần credit', 'Chất lượng cao', 'Cập nhật hàng ngày'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 2100,
    packages: [{ label: 'Gói 1 tháng', price: 79000 }]
  },

  // === BẢO MẬT, VPN ===

  // ExpressVPN
  {
    id: 'expressvpn',
    title: 'Tài Khoản Express VPN 1 Tháng 25K',
    category: 'ExpressVPN' as any,
    price: 25000,
    originalPrice: 938000,
    thumbnail: '/images/products/expressvpn.png',
    description: 'Giá rẻ nhất trên thị trường, bảo hành toàn bộ thời gian của gói đăng ký',
    features: ['Tốc độ cao nhất', '94 quốc gia', 'Không log', 'Kill switch'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 1800,
    packages: [{ label: 'Gói 1 tháng', price: 25000 }]
  },

  // NordVPN
  {
    id: 'nordvpn-premium',
    title: 'Tài Khoản NordVPN Premium 1 Năm Giá Rẻ',
    category: 'NordVPN' as any,
    price: 69000,
    originalPrice: 9000,
    thumbnail: '/images/products/nordvpn.png',
    description: '69000 299000 NordVPN- Giảm trực tiếp 5%, tối đa',
    features: ['5500+ servers', 'Double VPN', 'CyberSec', 'P2P support'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 1650,
    packages: [{ label: 'Gói 1 năm', price: 69000 }]
  },

  // HMA VPN
  {
    id: 'hma-vpn',
    title: 'HMA VPN Giá Rẻ Nhất, Dùng Được Cho 5 Thiết Bị',
    category: 'HMA VPN' as any,
    price: 79000,
    originalPrice: 290000,
    thumbnail: '/images/products/hma-vpn.png',
    description: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    features: ['1100+ servers', '5 thiết bị', 'Streaming tốc độ cao', 'Kill switch'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.7,
    downloads: 920,
    packages: [{ label: 'Gói 1 năm', price: 79000 }]
  },

  // Surfshark
  {
    id: 'surfshark-vpn',
    title: 'Surfshark VPN Premium',
    category: 'Surfshark' as any,
    price: 59000,
    originalPrice: 120000,
    thumbnail: 'https://img.icons8.com/color/240/shark.png',
    description: 'VPN không giới hạn thiết bị',
    features: ['Không giới hạn thiết bị', '3200+ servers', 'CleanWeb', 'MultiHop'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 1100,
    packages: [{ label: 'Gói 1 tháng', price: 59000 }]
  },

  // AdGuard
  {
    id: 'adguard-premium',
    title: 'AdGuard Premium',
    category: 'AdGuard' as any,
    price: 45000,
    originalPrice: 89000,
    thumbnail: 'https://img.icons8.com/color/240/shield.png',
    description: 'Chặn quảng cáo toàn diện',
    features: ['Chặn quảng cáo', 'Bảo vệ quyền riêng tư', 'Parental control', 'Mọi thiết bị'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.7,
    downloads: 780,
    packages: [{ label: 'Gói 1 năm', price: 45000 }]
  },

  // === CÔNG VIỆC VĂN PHÒNG ===

  // Office 365
  {
    id: 'office-365',
    title: 'Microsoft Office 365 Bản Quyền Nâng Cấp Giá Rẻ',
    category: 'Microsoft Office 365' as any,
    price: 59000,
    originalPrice: 2900000,
    thumbnail: 'https://img.icons8.com/color/240/microsoft-office-2019.png',
    description: 'Nâng cấp chính chủ, bảo hành 1 năm',
    features: ['Word, Excel, PowerPoint', '1TB OneDrive', '5 thiết bị', 'Cập nhật liên tục'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 4200,
    packages: [{ label: 'Gói 1 năm', price: 59000 }]
  },

  // Windows 11
  {
    id: 'windows-11-pro',
    title: 'Mua Key Win 10, Win 11 Pro Giá Rẻ 80%',
    category: 'Windows 10/11 Pro' as any,
    price: 199000,
    originalPrice: 3900000,
    thumbnail: 'https://img.icons8.com/color/240/windows-11.png',
    description: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    features: ['Bản quyền vĩnh viễn', 'Kích hoạt online', 'Hỗ trợ cài đặt', 'Cập nhật Windows Update'],
    warranty: 'Bảo hành vĩnh viễn theo máy',
    status: 'Còn hàng',
    rating: 4.9,
    downloads: 3800,
    packages: [{ label: 'Key vĩnh viễn', price: 199000 }]
  },

  // Copilot Pro
  {
    id: 'copilot-pro',
    title: 'Microsoft Copilot Pro',
    category: 'Microsoft Copilot Pro' as any,
    price: 159000,
    originalPrice: 299000,
    thumbnail: 'https://img.icons8.com/color/240/microsoft.png',
    description: 'AI trợ lý thông minh tích hợp Office',
    features: ['GPT-4 Turbo', 'Tích hợp Office', 'DALL-E 3', 'Ưu tiên xử lý'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 1200,
    packages: [{ label: 'Gói 1 tháng', price: 159000 }]
  },

  // Google One
  {
    id: 'google-one-2tb',
    title: 'Google One 2TB',
    category: 'Google One' as any,
    price: 59000,
    originalPrice: 120000,
    thumbnail: 'https://img.icons8.com/color/240/google-drive.png',
    description: 'Mở rộng lưu trữ cho Gmail, Drive và Photo',
    features: ['2TB cloud storage', 'Chia sẻ gia đình', 'Hỗ trợ chuyên gia', 'VPN miễn phí'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.8,
    downloads: 2100,
    packages: [{ label: 'Gói 1 tháng', price: 59000 }]
  },

  // Zoom Pro
  {
    id: 'zoom-pro',
    title: 'Nâng Cấp Zoom Pro Giá Rẻ Chính Chủ',
    category: 'Zoom' as any,
    price: 69000,
    originalPrice: 222000,
    thumbnail: 'https://img.icons8.com/color/240/zoom.png',
    description: 'Nâng cấp chính chủ, bảo hành trong toàn bộ thời gian',
    features: ['Họp không giới hạn', '100 người tham gia', 'Cloud recording', 'Hỗ trợ 24/7'],
    warranty: 'Bảo hành trong toàn bộ thời gian của gói đăng ký',
    status: 'Còn hàng',
    rating: 4.7,
    downloads: 1450,
    packages: [{ label: 'Gói 1 tháng', price: 69000 }]
  },
];

export const PRODUCT_GROUPS: ProductGroup[] = [
  {
    id: 'engagement-group',
    name: 'Dịch vụ Tương tác',
    icon: '🚀',
    description: 'Bùng nổ tương tác đa nền tảng.',
    parentCategory: 'DỊCH VỤ TĂNG TƯƠNG TÁC',
    subCategory: 'Tăng Like, Cmt, View FB',
    features: ['An toàn cho tài khoản', 'Bảo hành rớt lượt', 'Tương tác từ người dùng thật'],
    products: MOCK_RESOURCES.filter(r => r.category === 'Engagement Services')
  },
  {
    id: 'windows-group',
    name: 'Hệ điều hành Windows',
    icon: '🪟',
    description: 'Bản quyền Windows vĩnh viễn.',
    parentCategory: 'CÔNG VIỆC VĂN PHÒNG',
    subCategory: 'Windows 10/11 Pro',
    features: ['Vĩnh viễn theo máy', 'Windows Update chính chủ', 'Hỗ trợ BitLocker'],
    products: MOCK_RESOURCES.filter(r => r.title.includes('Windows'))
  },
  {
    id: 'office-group',
    name: 'Microsoft Office 365',
    icon: '📄',
    description: 'Bộ công cụ văn phòng tối ưu.',
    parentCategory: 'CÔNG VIỆC VĂN PHÒNG',
    subCategory: 'Microsoft Office 365',
    features: ['1TB OneDrive', 'Sử dụng 5 thiết bị', 'Cập nhật tính năng mới'],
    products: MOCK_RESOURCES.filter(r => r.title.includes('Office'))
  },
  {
    id: 'copilot-group',
    name: 'AI Copilot Pro',
    icon: '⚡',
    description: 'AI đồng hành của Microsoft.',
    parentCategory: 'CÔNG VIỆC VĂN PHÒNG',
    subCategory: 'Microsoft Copilot Pro',
    features: ['GPT-4 Turbo', 'Tích hợp Office', 'DALL-E 3 tạo ảnh'],
    products: MOCK_RESOURCES.filter(r => r.title.includes('Copilot'))
  }
];

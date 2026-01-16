
import React, { useMemo } from 'react';
import { Resource } from '../types';
import BestSellingSection from './BestSellingSection';
import BrandProductGroup from './BrandProductGroup';

interface BrandGroup {
    name: string;
    logoUrl?: string;
    features: string[];
    products: Resource[];
}

interface CategoryProductPageProps {
    category: string;
    allProducts: Resource[];
    onSelectProduct: (id: string) => void;
}

// Define brand groupings for entertainment category
const ENTERTAINMENT_BRANDS: Record<string, { name: string; logoUrl?: string; features: string[] }> = {
    'Netflix': {
        name: 'Netflix Premium',
        logoUrl: 'https://img.icons8.com/color/48/netflix.png',
        features: [
            'Thư viện phim và chương trình truyền hình phong phú.',
            'Nội dung gốc (Originals) do Netflix sản xuất và phát hành.',
            'Xem trên TV, máy tính, điện thoại thông minh, máy tính bảng và nhiều thiết bị khác.',
            'Tải xuống xem ngoại tuyến.',
            'Chất lượng Video 4K Ultra HD và HDR.',
            'Phụ đề và lồng tiếng Việt.',
            'Không có quảng cáo.'
        ]
    },
    'Youtube Premium': {
        name: 'YouTube Premium',
        logoUrl: 'https://img.icons8.com/color/48/youtube-play.png',
        features: [
            'Xem Video không có quảng cáo.',
            'Phát nhạc trong nền khi màn hình tắt hoặc khi dùng ứng dụng khác.',
            'Tải xuống để xem ngoại tuyến.',
            'Trải nghiệm sớm các tính năng mới của YouTube.'
        ]
    },
    'Spotify Premium': {
        name: 'Spotify Premium',
        logoUrl: 'https://img.icons8.com/color/48/spotify.png',
        features: [
            'Nghe nhạc không quảng cáo.',
            'Chất lượng âm thanh cao cấp.',
            'Cho phép tải về nghe ngoại tuyến.',
            'Chuyển bài không giới hạn.',
            'Phát nhạc theo yêu cầu và dễ dàng kết nối các thiết bị khác.',
            'Chế độ Shuffle - phát các Album và Playlist theo thứ tự.',
            'Chế độ nghe nhạc riêng tư, ẩn lịch sử và hoạt động không hồ sơ.'
        ]
    },
    'Vieon, FPT Play': {
        name: 'VieON & FPT Play',
        logoUrl: 'https://img.icons8.com/color/48/video.png',
        features: [
            'Xem không quảng cáo.',
            'Nội dung chương trình độc quyền.',
            'Cho phép xem ngoại tuyến.',
            'Phụ đề đa ngôn ngữ.',
            'Âm thanh nâng cao.',
            'Đa nền tảng thiết bị.'
        ]
    }
};

// Define brand groupings for educational category
const EDUCATIONAL_BRANDS: Record<string, { name: string; logoUrl?: string; features: string[] }> = {
    'Học ngoại ngữ': {
        name: 'Duolingo Super',
        logoUrl: 'https://img.icons8.com/color/48/duolingo.png',
        features: [
            'Không quảng cáo.',
            'Tiến bộ nhanh hơn với bài tập thêm và thử thách hằng ngày.',
            'Luyện tập không giới hạn.',
            'Trái tim vô hạn.',
            'Học ngoại tuyến.',
            'Theo dõi tiến trình chi tiết.'
        ]
    },
    'Grammarly Premium': {
        name: 'Grammarly Premium',
        logoUrl: 'https://img.icons8.com/color/48/grammarly.png',
        features: [
            'Kiểm tra ngữ pháp nâng cao.',
            'Tích hợp tính năng Grammarly AI.',
            'Gợi ý từ vựng phong phú.',
            'Kiểm tra phong cách viết.',
            'Kiểm tra đạo văn.',
            'Gợi ý cấu trúc câu.',
            'Tích hợp đa nền tảng như trình duyệt Web, Microsoft Office, ứng dụng di động.'
        ]
    },
    'Công cụ học tập': {
        name: 'Quizlet',
        logoUrl: 'https://img.icons8.com/color/48/quizlet.png',
        features: [
            'Cho phép học ngoại tuyến.',
            'Tạo Flashcard không giới hạn.',
            'Hình ảnh và âm thanh nâng cao.',
            'Tự tối ưu hóa việc học tập và ghi nhớ.',
            'Chế độ học tập tùy chỉnh.',
            'Theo dõi tiến độ chi tiết.',
            'Phòng họp nhóm (Breakout Room).',
            'Tạo bài tập và theo dõi tiến độ của học sinh ở bản Quizlet Teacher.'
        ]
    },
    'Học lập trình': {
        name: 'Datacamp',
        logoUrl: 'https://img.icons8.com/color/48/data-configuration.png',
        features: [
            'Cung cấp các khóa học tương tác về khoa học dữ liệu, lập trình và phân tích dữ liệu.',
            'Chứng chỉ hoàn thành khóa học.',
            'Học tập dựa trên dự án.',
            'Đánh giá kỹ năng.',
            'Hướng dẫn từ chuyên gia.',
            'Học tập trực tuyến linh hoạt.'
        ]
    },
    'QuillBot Premium': {
        name: 'QuillBot Premium',
        logoUrl: 'https://img.icons8.com/color/48/quill-with-ink.png',
        features: [
            'Chế độ Paraphrasing nâng cao.',
            'Kiểm tra ngữ pháp và chính tả.',
            'Đề xuất từ vựng thay thế và cải thiện, giúp nâng cao chất lượng văn bản.',
            'Tích hợp với các công cụ viết.',
            'Chế độ tóm tắt văn bản.',
            'Số lượng từ không giới hạn.'
        ]
    },
    'Mate Translate': {
        name: 'Mate Translate',
        logoUrl: 'https://img.icons8.com/color/48/google-translate.png',
        features: [
            'Dịch cụm từ, tra từ điển, dịch văn bản.',
            'Chuyển văn bản thành lời nói.',
            'Dịch nội dung trang Web.',
            'Phiên âm chuẩn quốc tế cho ký tự tiếng Trung.',
            'Lưu trữ nội dung đã dịch ở chế độ Offline.'
        ]
    },
    'Hello Chinese': {
        name: 'Hello Chinese',
        logoUrl: 'https://img.icons8.com/color/48/china.png',
        features: [
            'Thiết kế đặc biệt cho người mới bắt đầu.',
            '2.000 Video từ người Trung Quốc bản địa.',
            'Bao gồm toàn bộ kiến thức đến HSK4.',
            'Chức năng viết chữ Hán bằng tay.',
            'Hỗ trợ AI (bản Premium Plus).',
            'Mở nội dung phụ (Premium Plus).',
            'Học trên đa thiết bị.'
        ]
    },
    'Busuu': {
        name: 'Busuu',
        logoUrl: 'https://img.icons8.com/color/48/language.png',
        features: [
            'Các khóa học chuyên ngành.',
            'Lặp lại ngắt quãng.',
            'Ôn tập ngữ pháp.',
            'Phản hồi ưu tiên.',
            'Bỏ qua bài học.',
            'Không có quảng cáo.',
            'Nhận chứng chỉ Busuu.'
        ]
    },
    'Khóa học giá rẻ': {
        name: 'Khóa học Coursera',
        logoUrl: 'https://img.icons8.com/color/48/coursera.png',
        features: [
            'Học tập mọi lúc mọi nơi.',
            'Đa dạng khóa học từ nhiều trường đại học và tổ chức uy tín trên thế giới.',
            'Giảng viên chất lượng cao.',
            'Cấp chứng chỉ sau khi hoàn thành khóa học.',
            'Truy cập vào các diễn đàn, hội nhóm học tập trên Coursera.'
        ]
    },
    'Turnitin': {
        name: 'Turnitin',
        logoUrl: 'https://img.icons8.com/color/48/plagiarism.png',
        features: [
            'Kiểm tra đạo văn và sao chép đưa ra kết quả chính xác về phần trăm.',
            'Trích xuất nguồn từ các bài viết đạo văn.',
            'Hỗ trợ đa ngôn ngữ.',
            'Lưu trữ cơ sở dữ liệu.',
            'Tích hợp lớp học.'
        ]
    },
    'Mathway Premium': {
        name: 'Mathway Premium',
        logoUrl: 'https://img.icons8.com/color/48/math.png',
        features: [
            'Giải toán nhanh chóng.',
            'Cung cấp nhiều cách giải chi tiết.',
            'Học toán theo từng bước.',
            'Hỗ trợ nhiều môn học như đại số, lượng giác, thống kê, hóa học, vật lý…',
            'Công cụ tính toán đa dạng.',
            'Giải toán bằng giọng nói.',
            'Lưu trữ và giải toán ngoại tuyến.'
        ]
    },
    'LinkedIn Learning': {
        name: 'LinkedIn Learning',
        logoUrl: 'https://img.icons8.com/color/48/linkedin-learning.png',
        features: [
            'Không giới hạn khóa học.',
            'Xem Video trên nhiều thiết bị.',
            'Thực hành khi học lý thuyết.',
            'Transcript cho phép bạn copy tất cả nội dung Text trong Video.',
            'Tải khóa học về học Offline.'
        ]
    },
    'JetBrains All Products Pack': {
        name: 'JetBrains All Products Pack',
        logoUrl: 'https://img.icons8.com/color/48/jetbrains.png',
        features: [
            'Truy cập đầy đủ các IDE của JetBrains.',
            'Tính năng hỗ trợ lập trình tiên tiến.',
            'Tích hợp đa dạng công cụ hỗ trợ.',
            'Cập nhật thường xuyên.',
            'Hỗ trợ đa nền tảng.'
        ]
    },
    'Ginger Premium': {
        name: 'Ginger Premium',
        logoUrl: 'https://img.icons8.com/color/48/grammar.png',
        features: [
            'Tích hợp AI.',
            'Kiểm tra đạo văn, ngữ pháp và chính tả.',
            'Cải thiện phong cách viết.',
            'Dịch thuật đa ngôn ngữ.',
            'Soạn thảo văn bản chuyên nghiệp.',
            'Tích hợp được với nhiều công cụ soạn thảo văn bản.'
        ]
    }
};


const CategoryProductPage: React.FC<CategoryProductPageProps> = ({
    category,
    allProducts,
    onSelectProduct
}) => {
    // Get best selling products (products with soldCount)
    const bestSellingProducts = useMemo(() => {
        return allProducts
            .filter(p => p.soldCount && p.soldCount > 0)
            .sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0))
            .slice(0, 6);
    }, [allProducts]);

    // Group products by brand/category
    const brandGroups = useMemo(() => {
        const groups: BrandGroup[] = [];
        const groupedByCategory = new Map<string, Resource[]>();

        // Group products by their category
        allProducts.forEach(product => {
            const cat = product.category;
            if (!groupedByCategory.has(cat)) {
                groupedByCategory.set(cat, []);
            }
            groupedByCategory.get(cat)!.push(product);
        });

        // Convert to BrandGroup format
        groupedByCategory.forEach((products, categoryName) => {
            // Check both entertainment and educational brand configs
            const brandConfig = ENTERTAINMENT_BRANDS[categoryName] || EDUCATIONAL_BRANDS[categoryName];
            if (brandConfig) {
                groups.push({
                    name: brandConfig.name,
                    logoUrl: brandConfig.logoUrl,
                    features: brandConfig.features,
                    products: products
                });
            } else {
                // Fallback for categories not in either brand map
                groups.push({
                    name: categoryName,
                    features: [],
                    products: products
                });
            }
        });

        return groups;
    }, [allProducts]);


    return (
        <div className="animate-in fade-in duration-700">
            {/* Best Selling Section */}
            {bestSellingProducts.length > 0 && (
                <BestSellingSection
                    products={bestSellingProducts}
                    onSelectProduct={onSelectProduct}
                />
            )}

            {/* Category Title */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-4">
                <h1 className="text-3xl font-black text-gray-900 mb-2 uppercase tracking-tight">
                    Danh mục sản phẩm
                </h1>
                <p className="text-sm text-gray-600 font-medium">
                    Sản phẩm theo thương hiệu và các tính năng nổi bật.
                </p>
            </div>

            {/* Brand Groups */}
            <div className="divide-y divide-gray-100">
                {brandGroups.map((group, index) => (
                    <BrandProductGroup
                        key={index}
                        brandName={group.name}
                        logoUrl={group.logoUrl}
                        features={group.features}
                        products={group.products}
                        onSelectProduct={onSelectProduct}
                    />
                ))}
            </div>
        </div>
    );
};

export default CategoryProductPage;

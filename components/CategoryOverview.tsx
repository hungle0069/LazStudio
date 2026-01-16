
import React from 'react';

interface CategoryOverviewProps {
    category: string;
}

// Category information with product highlights
const CATEGORY_INFO: Record<string, {
    title: string;
    subtitle: string;
    highlights: string[];
    icon: string;
}> = {
    'Netflix': {
        title: 'Netflix Premium',
        subtitle: 'Thư viện phim và chương trình truyền hình phong phú.',
        icon: '🎬',
        highlights: [
            'Thư viện phim và chương trình truyền hình phong phú.',
            'Nội dung gốc (Originals) do Netflix sản xuất và phát hành.',
            'Xem trên TV, máy tính, điện thoại thông minh, máy tính bảng và nhiều thiết bị khác.',
            'Tải xuống xem ngoại tuyến.',
            'Chất lượng Video 4K Ultra HD và HDR.',
            'Phụ đề và lồng tiếng Việt.',
            'Không có quảng cáo.'
        ]
    },
    'Youtube': {
        title: 'YouTube Premium',
        subtitle: 'Xem Video không có quảng cáo.',
        icon: '▶️',
        highlights: [
            'Xem Video không có quảng cáo.',
            'Phát nhạc trong nền khi màn hình tắt hoặc khi dùng ứng dụng khác.',
            'Tải xuống để xem ngoại tuyến.',
            'Trải nghiệm sớm các tính năng mới của YouTube.',
            'YouTube Music Premium miễn phí.',
            'Hỗ trợ phát nền trên thiết bị di động.'
        ]
    },
    'Spotify': {
        title: 'Spotify Premium',
        subtitle: 'Nghe nhạc chất lượng cao không quảng cáo.',
        icon: '🎵',
        highlights: [
            'Nghe nhạc không quảng cáo.',
            'Tải nhạc về để nghe offline.',
            'Chất lượng âm thanh cao nhất.',
            'Bỏ qua không giới hạn.',
            'Nghe theo thứ tự bất kỳ.',
            'Hàng triệu bài hát và podcast.'
        ]
    },
    'ChatGPT': {
        title: 'ChatGPT Plus',
        subtitle: 'AI mạnh mẽ nhất từ OpenAI.',
        icon: '🤖',
        highlights: [
            'Truy cập GPT-4o không giới hạn.',
            'Phản hồi nhanh hơn ngay cả khi cao điểm.',
            'Ưu tiên truy cập các tính năng mới.',
            'Tạo hình ảnh với DALL-E 3.',
            'Phân tích dữ liệu và code.',
            'Tìm kiếm web thời gian thực.'
        ]
    },
    'Claude': {
        title: 'Claude AI Pro',
        subtitle: 'AI suy luận vượt trội từ Anthropic.',
        icon: '🧠',
        highlights: [
            'Claude 3 Opus - model mạnh nhất.',
            'Xử lý văn bản dài lên đến 200K tokens.',
            'Phân tích chuyên sâu và logic.',
            'An toàn và đáng tin cậy.',
            'Hỗ trợ nhiều ngôn ngữ.',
            'Ưu tiên truy cập trong giờ cao điểm.'
        ]
    },
    'Midjourney': {
        title: 'Midjourney Pro',
        subtitle: 'Tạo ảnh nghệ thuật AI chuyên nghiệp.',
        icon: '🎨',
        highlights: [
            'Tạo ảnh không giới hạn.',
            'Chất lượng cao nhất 4K+.',
            'Fast mode - tạo nhanh hơn.',
            'Stealth mode - riêng tư.',
            'Thương mại hóa được.',
            'Cộng đồng sáng tạo lớn.'
        ]
    },
    'Office': {
        title: 'Microsoft Office 365',
        subtitle: 'Bộ công cụ văn phòng chuyên nghiệp.',
        icon: '📊',
        highlights: [
            'Word, Excel, PowerPoint, Outlook.',
            '1TB OneDrive cloud storage.',
            'Sử dụng trên 5 thiết bị.',
            'Cập nhật tính năng mới liên tục.',
            'Hỗ trợ làm việc nhóm.',
            'Truy cập mọi lúc mọi nơi.'
        ]
    },
    'Adobe': {
        title: 'Adobe Creative Cloud',
        subtitle: 'Bộ công cụ đồ họa chuyên nghiệp.',
        icon: '🎨',
        highlights: [
            '20+ ứng dụng chuyên nghiệp.',
            'Photoshop, Illustrator, Premiere Pro.',
            'Cloud storage 100GB.',
            'Adobe Fonts không giới hạn.',
            'Cập nhật mới nhất.',
            'Tích hợp AI Firefly.'
        ]
    },
    'Canva': {
        title: 'Canva Pro',
        subtitle: 'Thiết kế dễ dàng cho mọi người.',
        icon: '✨',
        highlights: [
            '100M+ ảnh, video, đồ họa premium.',
            'Background Remover - xóa phông nền.',
            'Magic Resize - thay đổi kích thước tự động.',
            'Brand Kit - bộ nhận diện thương hiệu.',
            'Lưu trữ không giới hạn.',
            'Làm việc nhóm hiệu quả.'
        ]
    },
    'Duolingo': {
        title: 'Duolingo Super',
        subtitle: 'Học ngoại ngữ hiệu quả.',
        icon: '🦉',
        highlights: [
            'Học không giới hạn.',
            'Không có quảng cáo.',
            'Luyện tập offline.',
            'Ôn tập cá nhân hóa.',
            'Kiểm tra tiến độ không giới hạn.',
            'Huy hiệu và thành tích đặc biệt.'
        ]
    },
    'Grammarly': {
        title: 'Grammarly Premium',
        subtitle: 'Kiểm tra ngữ pháp tiếng Anh chuyên nghiệp.',
        icon: '✍️',
        highlights: [
            'Sửa lỗi ngữ pháp tự động.',
            'Gợi ý từ vựng phù hợp.',
            'Kiểm tra đạo văn.',
            'Tích hợp mọi nền tảng.',
            'Tone detector - phát hiện giọng điệu.',
            'Clarity suggestions - gợi ý rõ ràng hơn.'
        ]
    },
    'Coursera': {
        title: 'Coursera Plus',
        subtitle: 'Học từ các trường đại học hàng đầu.',
        icon: '🎓',
        highlights: [
            '7000+ khóa học chất lượng cao.',
            'Chứng chỉ chuyên nghiệp.',
            'Học không giới hạn.',
            'Từ Stanford, Yale, Google...',
            'Học theo tiến độ riêng.',
            'Hỗ trợ phụ đề đa ngôn ngữ.'
        ]
    },
    'VPN': {
        title: 'VPN Premium',
        subtitle: 'Bảo mật và riêng tư tuyệt đối.',
        icon: '🔒',
        highlights: [
            'Tốc độ cao, không giới hạn băng thông.',
            'Hàng trăm server toàn cầu.',
            'Không lưu log hoạt động.',
            'Kill Switch tự động.',
            'Mã hóa AES-256 bit.',
            'Hỗ trợ đa thiết bị.'
        ]
    },
    'ExpressVPN': {
        title: 'ExpressVPN',
        subtitle: 'VPN nhanh và bảo mật nhất.',
        icon: '🔒',
        highlights: [
            'Tốc độ cao nhất trên thị trường.',
            '94 quốc gia, 160 địa điểm.',
            'Không lưu log hoạt động.',
            'Kill Switch tự động.',
            'Mã hóa AES-256.',
            'Hỗ trợ 24/7.'
        ]
    },
    'Windows': {
        title: 'Windows 11 Pro',
        subtitle: 'Hệ điều hành hiện đại nhất.',
        icon: '💻',
        highlights: [
            'Bản quyền vĩnh viễn.',
            'Giao diện hiện đại, mượt mà.',
            'Bảo mật nâng cao.',
            'Tích hợp AI Copilot.',
            'Hỗ trợ DirectX 12.',
            'Cập nhật Windows Update miễn phí.'
        ]
    },
    'Capcut': {
        title: 'Capcut Pro',
        subtitle: 'Edit video chuyên nghiệp.',
        icon: '🎬',
        highlights: [
            'Hiệu ứng premium không giới hạn.',
            'Xóa phông nền bằng AI.',
            'Xuất video 4K chất lượng cao.',
            'Không watermark.',
            'Chuyển đổi văn bản thành giọng nói.',
            'Thư viện nhạc bản quyền.'
        ]
    },
    'Zoom': {
        title: 'Zoom Pro',
        subtitle: 'Họp online chuyên nghiệp.',
        icon: '📹',
        highlights: [
            'Họp không giới hạn thời gian.',
            'Lên đến 100 người tham gia.',
            'Cloud recording - ghi hình lên cloud.',
            'Hỗ trợ 24/7.',
            'Chia sẻ màn hình chất lượng cao.',
            'Phòng chờ ảo.'
        ]
    }
};

const CategoryOverview: React.FC<CategoryOverviewProps> = ({ category }) => {
    // Try to find matching category info
    const categoryKey = Object.keys(CATEGORY_INFO).find(key =>
        category.toLowerCase().includes(key.toLowerCase()) ||
        key.toLowerCase().includes(category.toLowerCase())
    );

    const info = categoryKey ? CATEGORY_INFO[categoryKey] : null;

    if (!info) return null;

    return (
        <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-6 mb-8 shadow-sm">
            <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="text-5xl flex-shrink-0">
                    {info.icon}
                </div>

                {/* Content */}
                <div className="flex-1">
                    <h3 className="text-2xl font-black text-gray-900 mb-2">{info.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{info.subtitle}</p>

                    {/* Highlights */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {info.highlights.map((highlight, index) => (
                            <div key={index} className="flex items-start gap-2">
                                <span className="text-green-600 text-sm mt-0.5 flex-shrink-0">✓</span>
                                <span className="text-xs text-gray-700 leading-relaxed">{highlight}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CategoryOverview;

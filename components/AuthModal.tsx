
import React, { useState } from 'react';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialMode?: 'login' | 'register';
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialMode = 'login' }) => {
    const [mode, setMode] = useState<'login' | 'register'>(initialMode);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        name: '',
    });

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle authentication logic here
        console.log('Auth submit:', mode, formData);
        onClose();
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            {/* Modal */}
            <div className="relative w-full max-w-md bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden animate-in zoom-in-95 duration-300">
                {/* Decorative Background Gradient */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#9B87F5]/20 to-[#6EE7B7]/20 rounded-full blur-3xl -z-10"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-[#6EE7B7]/20 to-[#10B981]/20 rounded-full blur-3xl -z-10"></div>

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-gray-100/80 hover:bg-gray-200/80 transition-colors z-10"
                    aria-label="Đóng"
                >
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Content */}
                <div className="relative p-8">
                    {/* Logo */}
                    <div className="flex items-center justify-center gap-3 mb-8">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#9B87F5] to-[#7C3AED] rounded-xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-[#9B87F5]/30" style={{ fontFamily: 'Outfit, sans-serif' }}>
                            L
                        </div>
                        <div>
                            <span className="text-2xl font-black bg-gradient-to-r from-[#9B87F5] to-[#6EE7B7] bg-clip-text text-transparent block leading-none" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                LazStudio
                            </span>
                        </div>
                    </div>

                    {/* Mode Toggle */}
                    <div className="flex gap-2 mb-8 bg-gray-100/80 backdrop-blur-sm p-1 rounded-2xl">
                        <button
                            onClick={() => setMode('login')}
                            className={`flex-1 py-3 rounded-xl font-bold text-sm uppercase tracking-tight transition-all ${mode === 'login'
                                    ? 'bg-gradient-to-r from-[#9B87F5] to-[#7C3AED] text-white shadow-lg shadow-[#9B87F5]/30'
                                    : 'text-gray-600 hover:text-gray-900'
                                }`}
                            style={{ fontFamily: 'Outfit, sans-serif' }}
                        >
                            Đăng nhập
                        </button>
                        <button
                            onClick={() => setMode('register')}
                            className={`flex-1 py-3 rounded-xl font-bold text-sm uppercase tracking-tight transition-all ${mode === 'register'
                                    ? 'bg-gradient-to-r from-[#9B87F5] to-[#7C3AED] text-white shadow-lg shadow-[#9B87F5]/30'
                                    : 'text-gray-600 hover:text-gray-900'
                                }`}
                            style={{ fontFamily: 'Outfit, sans-serif' }}
                        >
                            Đăng ký
                        </button>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {mode === 'register' && (
                            <div>
                                <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                    Họ và tên
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9B87F5]/30 focus:border-[#9B87F5] transition-all hover:border-gray-300"
                                    placeholder="Nhập họ và tên của bạn"
                                    required
                                />
                            </div>
                        )}

                        <div>
                            <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9B87F5]/30 focus:border-[#9B87F5] transition-all hover:border-gray-300"
                                placeholder="email@example.com"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-bold text-gray-700 mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                Mật khẩu
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9B87F5]/30 focus:border-[#9B87F5] transition-all hover:border-gray-300"
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        {mode === 'register' && (
                            <div>
                                <label htmlFor="confirmPassword" className="block text-sm font-bold text-gray-700 mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                    Xác nhận mật khẩu
                                </label>
                                <input
                                    type="password"
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9B87F5]/30 focus:border-[#9B87F5] transition-all hover:border-gray-300"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        )}

                        {mode === 'login' && (
                            <div className="flex items-center justify-between text-sm">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#9B87F5] focus:ring-[#9B87F5]/30" />
                                    <span className="text-gray-600">Ghi nhớ đăng nhập</span>
                                </label>
                                <button type="button" className="text-[#9B87F5] font-semibold hover:text-[#7C3AED] transition-colors">
                                    Quên mật khẩu?
                                </button>
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-[#9B87F5] to-[#7C3AED] text-white py-4 rounded-2xl font-black shadow-xl shadow-[#9B87F5]/30 uppercase tracking-tight hover:shadow-2xl hover:shadow-[#9B87F5]/40 hover:scale-105 transition-all text-sm relative overflow-hidden group"
                            style={{ fontFamily: 'Outfit, sans-serif' }}
                        >
                            <span className="relative z-10">{mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        </button>
                    </form>

                    {/* Social Login */}
                    <div className="mt-8">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-300"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-4 bg-white/80 backdrop-blur-sm text-gray-500 font-medium">Hoặc tiếp tục với</span>
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-3">
                            <button className="flex items-center justify-center gap-2 px-4 py-3 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-white transition-all group">
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                </svg>
                                <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900">Google</span>
                            </button>
                            <button className="flex items-center justify-center gap-2 px-4 py-3 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-white transition-all group">
                                <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                                <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900">Facebook</span>
                            </button>
                        </div>
                    </div>

                    {/* Terms */}
                    {mode === 'register' && (
                        <p className="mt-6 text-xs text-center text-gray-500">
                            Bằng cách đăng ký, bạn đồng ý với{' '}
                            <a href="#" className="text-[#9B87F5] font-semibold hover:text-[#7C3AED]">Điều khoản dịch vụ</a>
                            {' '}và{' '}
                            <a href="#" className="text-[#9B87F5] font-semibold hover:text-[#7C3AED]">Chính sách bảo mật</a>
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AuthModal;

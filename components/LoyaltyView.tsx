
import React from 'react';
import { LoyaltyTier, PointHistory } from '../types';

const TIERS: LoyaltyTier[] = [
  { name: 'Thành viên Đồng', minPoints: 0, discount: 0, color: 'from-[#CD7F32] to-[#A0522D]', benefits: ['Tích điểm 1% hóa đơn', 'Hỗ trợ cộng đồng'] },
  { name: 'Thành viên Bạc', minPoints: 1000, discount: 2, color: 'from-[#C0C0C0] to-[#708090]', benefits: ['Tích điểm 2% hóa đơn', 'Giảm 2% đơn hàng', 'Ưu tiên hỗ trợ'] },
  { name: 'Thành viên Vàng', minPoints: 5000, discount: 5, color: 'from-[#FFD700] to-[#DAA520]', benefits: ['Tích điểm 3% hóa đơn', 'Giảm 5% đơn hàng', 'Quà tặng sinh nhật'] },
  { name: 'Thành viên Kim Cương', minPoints: 20000, discount: 10, color: 'from-[#B9F2FF] to-[#00CED1]', benefits: ['Tích điểm 5% hóa đơn', 'Giảm 10% đơn hàng', 'Hỗ trợ VIP 24/7'] },
];

const HISTORY: PointHistory[] = [
  { id: '1', action: 'Mua ChatGPT Plus 1 tháng', points: 99, date: '2024-03-20' },
  { id: '2', action: 'Đánh giá sản phẩm Canva Pro', points: 20, date: '2024-03-18' },
  { id: '3', action: 'Nâng cấp Adobe All Apps', points: 1990, date: '2024-03-15' },
];

const LoyaltyView: React.FC = () => {
  const currentPoints = 1250;
  const currentTier = TIERS[1]; 
  const nextTier = TIERS[2]; 
  const progress = ((currentPoints - currentTier.minPoints) / (nextTier.minPoints - currentTier.minPoints)) * 100;

  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <header className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="bg-[#d32f2f]/10 text-[#d32f2f] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] inline-block">Thành viên LazStudio</span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Tích điểm & Nâng hạng</h1>
          <p className="text-slate-500 font-medium text-lg">Hệ thống khách hàng thân thiết với những ưu đãi đặc quyền dành riêng cho bạn.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Card & Stats */}
          <div className="lg:col-span-4 space-y-10">
            <div className={`bg-gradient-to-br ${currentTier.color} rounded-[2.5rem] p-10 text-white shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] relative overflow-hidden group`}>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 blur-[100px] -mr-20 -mt-20 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-16">
                   <div>
                    <h2 className="text-2xl font-black uppercase tracking-tighter">{currentTier.name}</h2>
                    <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest mt-1">Verified Member</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-xl w-14 h-14 rounded-2xl flex items-center justify-center border border-white/20 shadow-inner">💎</div>
                </div>
                
                <div className="mb-12">
                  <p className="text-white/60 text-xs font-black uppercase tracking-widest mb-2">Số dư điểm thưởng</p>
                  <p className="text-5xl font-black tracking-tighter leading-none">{currentPoints.toLocaleString()}</p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between text-[11px] font-black uppercase tracking-widest">
                    <span>Hạng tiếp theo: {nextTier.name}</span>
                    <span className="opacity-60">{Math.round(progress)}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-black/10 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.5)]" style={{ width: `${progress}%` }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
              <h3 className="text-lg font-black text-slate-900 mb-8 flex items-center gap-2">Cách nhận thêm điểm</h3>
              <div className="space-y-8">
                {[
                  { icon: '🛍️', title: 'Mua sắm', desc: '1.000đ = 1 điểm' },
                  { icon: '💬', title: 'Đánh giá', desc: '+20 điểm/lượt' },
                  { icon: '✨', title: 'Mời bạn', desc: '+500 điểm/đơn' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-5 group cursor-default">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 group-hover:bg-red-50 group-hover:text-[#d32f2f] flex items-center justify-center text-xl transition-all border border-slate-100">{item.icon}</div>
                    <div>
                      <h4 className="text-[14px] font-bold text-slate-900">{item.title}</h4>
                      <p className="text-xs text-slate-400 font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="lg:col-span-8 space-y-12">
             <div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {TIERS.map((tier) => (
                  <div key={tier.name} className={`bg-white rounded-[2rem] p-8 border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${tier.name === currentTier.name ? 'border-[#d32f2f] shadow-xl shadow-red-50' : 'border-slate-100'}`}>
                    <div className="flex justify-between items-center mb-8">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tier.color} flex items-center justify-center text-xl shadow-lg`}>🎖️</div>
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${tier.name === currentTier.name ? 'bg-[#d32f2f] text-white' : 'bg-slate-100 text-slate-400'}`}>
                        {tier.discount > 0 ? `Giảm ${tier.discount}%` : 'Cơ bản'}
                      </span>
                    </div>
                    <h4 className="text-xl font-black text-slate-900 mb-6">{tier.name}</h4>
                    <ul className="space-y-4">
                      {tier.benefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                          <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center text-[10px] font-bold">✓</div>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-10 py-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                <h3 className="text-lg font-black text-slate-900">Lịch sử tích lũy</h3>
                <button className="text-[#d32f2f] font-black text-[10px] uppercase tracking-widest hover:underline">Xuất báo cáo</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <tbody>
                    {HISTORY.map((item) => (
                      <tr key={item.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors last:border-none">
                        <td className="px-10 py-6">
                          <div className="font-bold text-slate-900 text-sm">{item.action}</div>
                          <div className="text-[11px] text-slate-400 font-bold uppercase mt-1">{item.date}</div>
                        </td>
                        <td className="px-10 py-6 text-right">
                          <span className="text-[#d32f2f] font-black text-lg">+{item.points}</span>
                          <span className="text-[10px] font-bold text-slate-400 uppercase ml-2 tracking-tighter">Points</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default LoyaltyView;
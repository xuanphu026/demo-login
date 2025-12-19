
import React from 'react';
import { Button } from './Button';
import { LogOut, LayoutDashboard, Users, Settings, Activity, User, Bell } from 'lucide-react';

interface DashboardProps {
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  return (
    <div className="flex flex-col h-screen bg-gray-50 w-full animate-in fade-in duration-700">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg rotate-3 hover:rotate-0 transition-transform">
            G
          </div>
          <div>
            <span className="font-black text-gray-900 text-xl tracking-tight">Admin Console</span>
            <p className="text-[10px] uppercase tracking-widest text-indigo-500 font-bold">Internal System</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <button className="text-gray-400 hover:text-indigo-600 relative">
            <Bell className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full font-bold">3</span>
          </button>
          
          <div className="h-8 w-px bg-gray-200"></div>

          <div className="flex items-center gap-3">
            <div className="text-sm text-right hidden sm:block">
              <p className="font-bold text-gray-900">Administrator</p>
              <p className="text-gray-400 text-xs font-medium">admin@gemini.ai</p>
            </div>
            <Button 
              variant="secondary" 
              onClick={onLogout} 
              className="!w-10 !h-10 !p-0 !rounded-full hover:!bg-red-50 hover:!text-red-600 hover:!border-red-100 transition-all"
              title="Đăng xuất"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-72 bg-white border-r border-gray-100 hidden lg:flex flex-col">
          <nav className="p-6 space-y-2">
            {[
              { icon: <LayoutDashboard className="w-5 h-5" />, label: 'Tổng quan', active: true },
              { icon: <Users className="w-5 h-5" />, label: 'Người dùng', active: false },
              { icon: <Activity className="w-5 h-5" />, label: 'Hoạt động', active: false },
              { icon: <Settings className="w-5 h-5" />, label: 'Cài đặt', active: false },
            ].map((item, idx) => (
              <a
                key={idx}
                href="#"
                className={`flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold transition-all ${
                  item.active 
                    ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-indigo-600'
                }`}
              >
                {item.icon}
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-8 lg:p-12">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
              
              <h1 className="text-4xl font-black mb-4 tracking-tight">Xin chào, Admin! 👋</h1>
              <p className="text-indigo-100 text-lg opacity-90 max-w-xl font-medium">
                Hệ thống đang hoạt động ở trạng thái tối ưu nhất. Bạn có 3 thông báo mới cần xử lý trong ngày hôm nay.
              </p>
              
              <div className="mt-8 flex gap-4">
                <button className="px-6 py-3 bg-white text-indigo-700 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl transition-all">Xem báo cáo</button>
                <button className="px-6 py-3 bg-white/20 text-white rounded-xl font-bold text-sm backdrop-blur-md hover:bg-white/30 transition-all">Cài đặt hệ thống</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { label: 'Người dùng mới', value: '1,234', trend: '+12%', color: 'bg-blue-600', icon: <Users className="w-5 h-5 text-white"/> },
                { label: 'Lượt truy cập', value: '45.2k', trend: '+5.4%', color: 'bg-emerald-600', icon: <Activity className="w-5 h-5 text-white"/> },
                { label: 'Doanh thu', value: '₫ 125M', trend: '+8.2%', color: 'bg-purple-600', icon: <LayoutDashboard className="w-5 h-5 text-white"/> },
              ].map((stat, idx) => (
                <div key={idx} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="flex justify-between items-start mb-6">
                    <div className={`w-12 h-12 rounded-2xl ${stat.color} flex items-center justify-center shadow-lg shadow-current/20`}>
                      {stat.icon}
                    </div>
                    <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
                      {stat.trend}
                    </span>
                  </div>
                  <h3 className="text-gray-400 text-sm font-bold uppercase tracking-wider">{stat.label}</h3>
                  <p className="text-3xl font-black text-gray-900 mt-2 tracking-tight">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-10">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-black text-gray-900 tracking-tight">Hoạt động gần đây</h3>
                <button className="text-sm font-bold text-indigo-600 hover:underline">Xem tất cả</button>
              </div>
              <div className="space-y-6">
                {[1, 2, 3].map((_, i) => (
                  <div key={i} className="flex items-center gap-6 p-4 rounded-2xl hover:bg-gray-50 transition-colors group">
                    <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center group-hover:bg-white group-hover:shadow-md transition-all">
                      <User className="w-6 h-6 text-gray-400 group-hover:text-indigo-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-base font-bold text-gray-900">Người dùng #00{i+1} vừa đăng ký tài khoản</p>
                      <p className="text-sm text-gray-400 font-medium">{i+1} phút trước • TP. Hồ Chí Minh</p>
                    </div>
                    <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

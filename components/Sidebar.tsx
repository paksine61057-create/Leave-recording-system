
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FilePlus, Users, FileText, PieChart, LogOut, UserCircle } from 'lucide-react';
import { Role, User } from '../types';
import { SCHOOL_LOGO_URL } from '../constants';

interface SidebarProps {
  currentUser: User | null;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentUser, onLogout }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  if (!currentUser) return null;

  return (
    <div className="w-64 bg-white h-screen border-r border-gray-200 flex flex-col fixed left-0 top-0 shadow-lg z-10 hidden md:flex">
      <div className="p-6 flex items-center space-x-3 border-b border-gray-100 bg-school-50">
        <div className="w-12 h-12 flex-shrink-0">
          <img 
            src={SCHOOL_LOGO_URL} 
            alt="School Logo" 
            className="w-full h-full object-contain drop-shadow-sm" 
          />
        </div>
        <div>
          <h1 className="font-bold text-gray-800 text-sm leading-tight">ระบบสถิติการลา</h1>
          <p className="text-xs text-school-600">รร.ประจักษ์ศิลปาคม</p>
        </div>
      </div>

      <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">เมนูหลัก</div>
        
        {/* Dashboard accessible by everyone */}
        <Link to="/dashboard" className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive('/dashboard') ? 'bg-school-50 text-school-700 shadow-sm' : 'text-gray-600 hover:bg-gray-50'}`}>
          <LayoutDashboard size={20} />
          <span className="font-medium">ภาพรวม (Dashboard)</span>
        </Link>
        
        {currentUser.role === Role.ADMIN && (
          <>
            <Link to="/record-leave" className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive('/record-leave') ? 'bg-school-50 text-school-700 shadow-sm' : 'text-gray-600 hover:bg-gray-50'}`}>
              <FilePlus size={20} />
              <span className="font-medium">บันทึกการลา</span>
            </Link>
            <Link to="/reports" className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive('/reports') ? 'bg-school-50 text-school-700 shadow-sm' : 'text-gray-600 hover:bg-gray-50'}`}>
              <FileText size={20} />
              <span className="font-medium">ออกรายงานสรุป</span>
            </Link>
            <Link to="/users" className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive('/users') ? 'bg-school-50 text-school-700 shadow-sm' : 'text-gray-600 hover:bg-gray-50'}`}>
              <Users size={20} />
              <span className="font-medium">บุคลากร</span>
            </Link>
          </>
        )}

        {/* Common Menu */}
        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2 mt-6">ข้อมูลส่วนตัว</div>
        
        <Link to="/my-stats" className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive('/my-stats') ? 'bg-school-50 text-school-700 shadow-sm' : 'text-gray-600 hover:bg-gray-50'}`}>
          <PieChart size={20} />
          <span className="font-medium">สถิติและประวัติการลา</span>
        </Link>

      </div>

      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center space-x-3 mb-3">
            <img src={currentUser.avatarUrl || "https://via.placeholder.com/40"} alt="User" className="w-9 h-9 rounded-full border border-gray-300" />
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{currentUser.name}</p>
                <p className="text-xs text-gray-500 truncate">{currentUser.role === Role.ADMIN ? 'ผู้ดูแลระบบ' : 'บุคลากร'}</p>
            </div>
        </div>
        <button 
          onClick={onLogout}
          className="flex items-center justify-center space-x-2 w-full bg-white border border-gray-300 hover:bg-red-50 hover:text-red-600 hover:border-red-200 text-gray-600 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          <LogOut size={16} />
          <span>ออกจากระบบ</span>
        </button>
      </div>
    </div>
  );
};

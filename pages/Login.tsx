
import React, { useState } from 'react';
import { SCHOOL_NAME, SCHOOL_LOGO_URL } from '../constants';
import { User } from '../types';
import { User as UserIcon, Lock, LogIn } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
  users?: User[]; // Optional prop for backward compatibility if needed, but App.tsx will provide it
}

export const Login: React.FC<LoginProps> = ({ onLogin, users = [] }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Use passed users prop, or fallback to empty array (App.tsx ensures users are passed)
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
      onLogin(user);
    } else {
      setError('ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-school-100 via-white to-purple-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-school-100">
        <div className="bg-school-600 p-8 text-center relative overflow-hidden">
           {/* Background decorative circles */}
           <div className="absolute top-0 left-0 w-32 h-32 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
           <div className="absolute bottom-0 right-0 w-48 h-48 bg-white opacity-5 rounded-full translate-x-1/3 translate-y-1/3"></div>

          <div className="relative z-10">
            <div className="w-24 h-24 mx-auto mb-4 bg-white rounded-full p-2 shadow-lg flex items-center justify-center">
              <img 
                src={SCHOOL_LOGO_URL} 
                alt="School Logo" 
                className="w-full h-full object-contain" 
              />
            </div>
            <h1 className="text-2xl font-bold text-white mb-1 drop-shadow-md">{SCHOOL_NAME}</h1>
            <p className="text-school-100 text-sm">ระบบบันทึกสถิติการลา</p>
          </div>
        </div>
        
        <div className="p-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6 text-center">เข้าสู่ระบบ</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">ชื่อผู้ใช้งาน</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <UserIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-school-500 focus:border-school-500 transition-colors"
                  placeholder="กรอกชื่อจริงของท่าน"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">รหัสผ่าน</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-school-500 focus:border-school-500 transition-colors"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm flex items-center justify-center">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full flex justify-center items-center space-x-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-school-600 hover:bg-school-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-school-500 transition-all"
            >
              <LogIn size={18} />
              <span>เข้าสู่ระบบ</span>
            </button>
          </form>

          <div className="mt-6 text-center">
             <div className="inline-block px-4 py-2 bg-gray-50 rounded-lg border border-gray-100">
               <p className="text-xs text-gray-500 font-medium mb-1">ตัวอย่างการใช้งาน</p>
               <p className="text-xs text-gray-400">
                ชื่อ: <span className="font-mono text-school-600">ชัชตะวัน</span> | รหัสผ่าน: <span className="font-mono text-school-600">PJ123</span>
              </p>
             </div>
          </div>
        </div>
        
        <div className="bg-gray-50 px-8 py-4 text-center text-xs text-gray-400 border-t border-gray-100">
          &copy; {new Date().getFullYear()} {SCHOOL_NAME}. All rights reserved.
        </div>
      </div>
    </div>
  );
};

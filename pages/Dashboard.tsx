
import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { StatCard } from '../components/StatCard';
import { Users, FileCheck, AlertCircle, Calendar, Wand2 } from 'lucide-react';
import { MOCK_LEAVE_RECORDS, MOCK_USERS, LEAVE_TYPES } from '../constants';
import { LeaveRecord } from '../types';
import { analyzeLeaveStats } from '../services/geminiService';

export const Dashboard: React.FC = () => {
  const [records] = useState<LeaveRecord[]>(MOCK_LEAVE_RECORDS);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  // Compute Stats
  const totalLeaves = records.reduce((acc, r) => acc + r.totalDays, 0);
  const uniqueLeavers = new Set(records.map(r => r.userId)).size;
  
  const typeStats = LEAVE_TYPES.map(type => {
    const count = records
      .filter(r => r.leaveTypeId === type.id)
      .reduce((acc, r) => acc + r.totalDays, 0);
    return { name: type.name, count, color: type.color };
  }).filter(t => t.count > 0);

  // Helper to count days in a specific month/year
  const getDaysInMonth = (monthStr: string, yearStr: string) => {
    return records
      .filter(r => r.dates[0]?.startsWith(`${yearStr}-${monthStr}`))
      .reduce((a, b) => a + b.totalDays, 0);
  };

  // Define monthly data for Fiscal Year 2569 (Oct 2025 - Sep 2026)
  const monthlyData = [
    { name: 'ต.ค. 68', days: getDaysInMonth('10', '2025') },
    { name: 'พ.ย. 68', days: getDaysInMonth('11', '2025') },
    { name: 'ธ.ค. 68', days: getDaysInMonth('12', '2025') },
    { name: 'ม.ค. 69', days: getDaysInMonth('01', '2026') },
    { name: 'ก.พ. 69', days: getDaysInMonth('02', '2026') },
    { name: 'มี.ค. 69', days: getDaysInMonth('03', '2026') },
    { name: 'เม.ย. 69', days: getDaysInMonth('04', '2026') },
    { name: 'พ.ค. 69', days: getDaysInMonth('05', '2026') },
    { name: 'มิ.ย. 69', days: getDaysInMonth('06', '2026') },
    { name: 'ก.ค. 69', days: getDaysInMonth('07', '2026') },
    { name: 'ส.ค. 69', days: getDaysInMonth('08', '2026') },
    { name: 'ก.ย. 69', days: getDaysInMonth('09', '2026') },
  ];

  const handleAiAnalyze = async () => {
    setAnalyzing(true);
    try {
      const stats = {
        totalLeaves,
        leavesByType: typeStats,
        monthlyStats: monthlyData,
        topLeavers: [] // Simplified for demo
      };
      const result = await analyzeLeaveStats(stats);
      setAiAnalysis(result);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">ภาพรวมสถานศึกษา</h2>
          <p className="text-gray-500 text-sm">สถิติการลา ปีงบประมาณ 2569 (ต.ค. 68 - ก.ย. 69)</p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="วันลารวมทั้งหมด" 
          value={totalLeaves} 
          icon={<FileCheck size={24} />} 
          colorClass="bg-blue-50 text-blue-600" 
        />
        <StatCard 
          title="บุคลากรที่ลา" 
          value={`${uniqueLeavers}/${MOCK_USERS.length - 1}`} // Exclude Admin
          icon={<Users size={24} />} 
          colorClass="bg-purple-50 text-purple-600" 
        />
        <StatCard 
          title="ประเภทที่ลาสูงสุด" 
          value={typeStats.sort((a,b) => b.count - a.count)[0]?.name || "-"} 
          icon={<AlertCircle size={24} />} 
          colorClass="bg-pink-50 text-pink-600" 
        />
         <StatCard 
          title="เดือนที่มีการลาสูงสุด" 
          value={monthlyData.sort((a,b) => b.days - a.days)[0]?.days > 0 ? monthlyData.sort((a,b) => b.days - a.days)[0]?.name : "-"} 
          icon={<Calendar size={24} />} 
          colorClass="bg-orange-50 text-orange-600" 
        />
      </div>

      {/* AI Analysis Section */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white rounded-full shadow-sm">
            <Wand2 className="text-indigo-600 w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-indigo-900 mb-2">AI Executive Summary</h3>
            {aiAnalysis ? (
              <div className="bg-white/60 p-4 rounded-lg text-indigo-800 text-sm leading-relaxed animate-fade-in">
                {aiAnalysis}
              </div>
            ) : (
               <p className="text-indigo-700 text-sm mb-3">ให้ AI ช่วยวิเคราะห์แนวโน้มและสรุปข้อมูลสำหรับผู้บริหาร</p>
            )}
             {!aiAnalysis && (
               <button 
                onClick={handleAiAnalyze}
                disabled={analyzing}
                className="mt-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                {analyzing ? 'กำลังวิเคราะห์...' : 'เริ่มการวิเคราะห์'}
              </button>
             )}
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-700 mb-6">สถิติการลารายเดือน (ปีงบประมาณ 2569)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{fontSize: 12}} />
                <YAxis tick={{fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                />
                <Bar dataKey="days" fill="#c026d3" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-700 mb-6">สัดส่วนประเภทการลา</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={typeStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {typeStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

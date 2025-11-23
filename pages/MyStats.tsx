
import React, { useState } from 'react';
import { User, LeaveRecord, Role } from '../types';
import { LEAVE_TYPES } from '../constants';
import { Download, Filter, Calendar, Trash2, User as UserIcon } from 'lucide-react';

interface MyStatsProps {
  currentUser: User;
  allRecords: LeaveRecord[];
  users: User[]; // Needed for Admin to see names
  onDeleteRecord: (id: string) => void;
}

export const MyStats: React.FC<MyStatsProps> = ({ currentUser, allRecords, users, onDeleteRecord }) => {
  const isAdmin = currentUser.role === Role.ADMIN;

  // State for Filters
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  // Allow everyone to default to 'all' to see everyone's stats (Read-Only access for Staff)
  const [selectedUserId, setSelectedUserId] = useState<string>('all');

  // 1. Filter by User
  const userRecords = selectedUserId === 'all'
    ? allRecords 
    : allRecords.filter(r => r.userId === selectedUserId);

  // 2. Filter by Date (for the History Table)
  // We check if the FIRST date of the leave falls in the selected month/year
  const historyRecords = userRecords.filter(r => {
    const firstDate = new Date(r.dates[0]);
    return firstDate.getMonth() === selectedMonth && firstDate.getFullYear() === selectedYear;
  });

  // Sort history: Newest First
  historyRecords.sort((a, b) => new Date(b.dates[0]).getTime() - new Date(a.dates[0]).getTime());

  // 3. Stats Calculation (Annual - based on Selected Year)
  // Note: Usually stats are annual, regardless of the month selected for the history table
  const annualRecords = userRecords.filter(r => new Date(r.dates[0]).getFullYear() === selectedYear);
  
  const summary = LEAVE_TYPES.map(type => {
    const total = annualRecords
      .filter(r => r.leaveTypeId === type.id)
      .reduce((acc, curr) => acc + curr.totalDays, 0);
    return { type, total };
  });

  const totalDaysUsed = summary.reduce((acc, curr) => acc + curr.total, 0);

  // Get User details for display
  const displayUser = selectedUserId === 'all' 
    ? { name: 'ภาพรวมบุคลากรทั้งหมด', position: 'ทุกตำแหน่ง', department: '-', avatarUrl: '' }
    : users.find(u => u.id === selectedUserId) || currentUser;

  const months = [
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
  ];

  const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - 2 + i); // 5 years range

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center gap-4">
          {displayUser.avatarUrl ? (
            <img src={displayUser.avatarUrl} alt={displayUser.name} className="w-16 h-16 rounded-full border-2 border-school-100" />
          ) : (
             <div className="w-16 h-16 rounded-full bg-school-100 flex items-center justify-center text-school-600">
               <UserIcon size={32} />
             </div>
          )}
          <div>
            <h2 className="text-xl font-bold text-gray-800">{displayUser.name}</h2>
            {/* Show details to everyone now */}
            <p className="text-gray-500 text-sm">{displayUser.position} {displayUser.department !== '-' && `| ${displayUser.department}`}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          {/* User Filter - Now Visible to EVERYONE */}
          <div className="flex flex-col">
            <label className="text-xs font-medium text-gray-500 mb-1">เลือกบุคลากร</label>
            <select 
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              className="border-gray-300 rounded-lg text-sm p-2 focus:border-school-500 focus:ring-school-200"
            >
              <option value="all">-- ทั้งหมด --</option>
              {users.filter(u => u.role !== Role.ADMIN).map(u => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
          </div>

          {/* Month/Year Filter */}
          <div className="flex flex-col">
            <label className="text-xs font-medium text-gray-500 mb-1">เดือน</label>
            <select 
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
              className="border-gray-300 rounded-lg text-sm p-2 focus:border-school-500 focus:ring-school-200"
            >
              {months.map((m, idx) => (
                <option key={idx} value={idx}>{m}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col">
             <label className="text-xs font-medium text-gray-500 mb-1">ปี</label>
             <select 
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="border-gray-300 rounded-lg text-sm p-2 focus:border-school-500 focus:ring-school-200"
            >
              {years.map((y) => (
                <option key={y} value={y}>{y + 543}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Statistics Card */}
        <div className="lg:col-span-1 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden h-fit">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <div>
               <h3 className="font-semibold text-gray-700">สถิติการลา (รายปี)</h3>
               <p className="text-xs text-gray-400">ปีงบประมาณ {selectedYear + 543}</p>
            </div>
            <button onClick={() => window.print()} className="text-gray-400 hover:text-school-600" title="พิมพ์หน้านี้">
              <Download size={18} />
            </button>
          </div>
          <div className="p-4 bg-school-50 border-b border-school-100 text-center">
            <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">รวมวันลาทั้งปี</p>
            <p className="text-4xl font-bold text-school-600">{totalDaysUsed}</p>
            <p className="text-xs text-gray-400">วัน</p>
          </div>
          <div className="divide-y divide-gray-50">
            {summary.map(item => (
              <div key={item.type.id} className="flex justify-between items-center p-3 hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.type.color }}></div>
                  <span className="text-sm text-gray-600">{item.type.name}</span>
                </div>
                <span className={`text-sm font-semibold ${item.total > 0 ? 'text-gray-900' : 'text-gray-300'}`}>
                  {item.total}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* History Table */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
           <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <div className="flex items-center gap-2">
               <Calendar className="text-school-600" size={20} />
               <h3 className="font-semibold text-gray-700">ประวัติการลา</h3>
            </div>
            <div className="text-xs text-gray-500 bg-white px-2 py-1 rounded border border-gray-200">
               เดือน: {months[selectedMonth]} {selectedYear + 543}
            </div>
          </div>
          
          {historyRecords.length === 0 ? (
            <div className="p-12 text-center text-gray-400 flex flex-col items-center">
              <Filter size={48} className="mb-4 opacity-20" />
              <p>ไม่พบประวัติการลาในเดือนที่เลือก</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-500 border-b border-gray-100">
                  <tr>
                    <th className="p-4 font-medium">วันที่ลา</th>
                    {/* Show Name column if viewing 'All' (for everyone) */}
                    {selectedUserId === 'all' && <th className="p-4 font-medium">ชื่อ-สกุล</th>}
                    <th className="p-4 font-medium">ประเภท</th>
                    <th className="p-4 font-medium text-center">จำนวน</th>
                    <th className="p-4 font-medium">หมายเหตุ</th>
                    {isAdmin && <th className="p-4 font-medium text-right">จัดการ</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {historyRecords.map(record => {
                    const type = LEAVE_TYPES.find(t => t.id === record.leaveTypeId);
                    const recordUser = users.find(u => u.id === record.userId);
                    
                    return (
                      <tr key={record.id} className="hover:bg-gray-50 group transition-colors">
                        <td className="p-4 whitespace-nowrap">
                           <div className="font-medium text-gray-800">
                            {new Date(record.dates[0]).getDate()} {months[new Date(record.dates[0]).getMonth()].substring(0,3)}
                           </div>
                           <div className="text-xs text-gray-400">
                             {record.dates.length > 1 ? `(${record.dates.length} วัน)` : ''}
                           </div>
                        </td>
                        {/* Show Name Cell if viewing 'All' */}
                        {selectedUserId === 'all' && (
                           <td className="p-4">
                             <div className="font-medium text-gray-900">{recordUser?.name}</div>
                             <div className="text-xs text-gray-500">{recordUser?.position}</div>
                           </td>
                        )}
                        <td className="p-4">
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-opacity-10 whitespace-nowrap" style={{ backgroundColor: `${type?.color}20`, color: type?.color }}>
                            {type?.name}
                          </span>
                        </td>
                        <td className="p-4 text-center font-semibold text-gray-700">
                          {record.totalDays}
                        </td>
                        <td className="p-4 text-gray-500 italic max-w-[150px] truncate">
                          {record.note || "-"}
                        </td>
                         {/* Only Admin can delete */}
                         {isAdmin && (
                          <td className="p-4 text-right">
                             <button 
                                onClick={() => {
                                  if(window.confirm('ยืนยันการลบรายการนี้?')) {
                                    onDeleteRecord(record.id);
                                  }
                                }}
                                className="text-gray-300 hover:text-red-500 p-1 rounded hover:bg-red-50 transition-colors"
                                title="ลบรายการ"
                              >
                                <Trash2 size={16} />
                             </button>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

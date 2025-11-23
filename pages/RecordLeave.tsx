
import React, { useState } from 'react';
import { LEAVE_TYPES, POSITIONS } from '../constants';
import { LeaveRecord, Role, User } from '../types';
import { Calendar as CalendarIcon, Save, Plus, X, User as UserIcon, Briefcase } from 'lucide-react';

interface RecordLeaveProps {
  onAddRecord: (record: LeaveRecord) => void;
  users: User[];
}

export const RecordLeave: React.FC<RecordLeaveProps> = ({ onAddRecord, users }) => {
  const [selectedUser, setSelectedUser] = useState<string>('');
  const [selectedPosition, setSelectedPosition] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('');
  const [dates, setDates] = useState<string[]>([]);
  const [currentDateInput, setCurrentDateInput] = useState('');
  const [totalDays, setTotalDays] = useState<number>(0);
  const [note, setNote] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Filter out admin from the selection list
  const staffUsers = users.filter(u => u.role !== Role.ADMIN);

  const handleAddDate = () => {
    if (currentDateInput && !dates.includes(currentDateInput)) {
      const newDates = [...dates, currentDateInput].sort();
      setDates(newDates);
      setTotalDays(newDates.length); // Default integer calc
      setCurrentDateInput('');
    }
  };

  const removeDate = (date: string) => {
    const newDates = dates.filter(d => d !== date);
    setDates(newDates);
    setTotalDays(newDates.length);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser || !selectedType || dates.length === 0 || !selectedPosition) return;

    const newRecord: LeaveRecord = {
      id: `new-${Date.now()}`,
      userId: selectedUser,
      userPosition: selectedPosition,
      leaveTypeId: selectedType,
      dates: dates,
      totalDays: Number(totalDays),
      note,
      createdAt: new Date().toISOString()
    };

    onAddRecord(newRecord);
    
    // Reset
    setSelectedUser('');
    setSelectedPosition('');
    setSelectedType('');
    setDates([]);
    setTotalDays(0);
    setNote('');
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">บันทึกข้อมูลการลา</h2>
        <p className="text-gray-500 text-sm">เพิ่มข้อมูลการลาของบุคลากรเข้าระบบ</p>
      </div>

      {isSuccess && (
        <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg border border-green-200 flex items-center animate-pulse">
          <span className="mr-2">✓</span> บันทึกข้อมูลเรียบร้อยแล้ว
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* 1. Select User & Position */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">เลือกชื่อ-สกุล</label>
              <div className="relative">
                <select 
                  value={selectedUser}
                  onChange={(e) => setSelectedUser(e.target.value)}
                  className="w-full border-gray-300 rounded-lg shadow-sm focus:border-school-500 focus:ring focus:ring-school-200 transition-all p-2.5 border pl-10"
                  required
                >
                  <option value="">-- เลือกรายชื่อ --</option>
                  {staffUsers.map(u => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <UserIcon size={18} className="text-gray-400" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ตำแหน่ง</label>
              <div className="relative">
                <select 
                  value={selectedPosition}
                  onChange={(e) => setSelectedPosition(e.target.value)}
                  className="w-full border-gray-300 rounded-lg shadow-sm focus:border-school-500 focus:ring focus:ring-school-200 transition-all p-2.5 border pl-10"
                  required
                >
                  <option value="">-- เลือกตำแหน่ง --</option>
                  {POSITIONS.map(pos => (
                    <option key={pos} value={pos}>{pos}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Briefcase size={18} className="text-gray-400" />
                </div>
              </div>
            </div>
          </div>

          {/* 2. Select Leave Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ประเภทการลา</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {LEAVE_TYPES.map(type => (
                <label 
                  key={type.id} 
                  className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${selectedType === type.id ? 'border-school-500 bg-school-50 text-school-700' : 'border-gray-200 hover:bg-gray-50'}`}
                >
                  <input 
                    type="radio" 
                    name="leaveType" 
                    value={type.id}
                    checked={selectedType === type.id}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="mr-3 text-school-600 focus:ring-school-500"
                  />
                  <span className="text-sm font-medium">{type.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 3. Select Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ระบุวันที่ลา</label>
              <div className="flex gap-2">
                <input 
                  type="date" 
                  value={currentDateInput}
                  onChange={(e) => setCurrentDateInput(e.target.value)}
                  className="flex-1 border-gray-300 rounded-lg shadow-sm focus:border-school-500 focus:ring-school-200 p-2 border"
                />
                <button 
                  type="button" 
                  onClick={handleAddDate}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">* สามารถเลือกได้หลายวัน (กรณีลาไม่ต่อเนื่อง)</p>
            </div>

            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">วันที่เลือกแล้ว</label>
               <div className="min-h-[50px] p-3 bg-gray-50 rounded-lg border border-gray-200 space-y-2">
                 {dates.length === 0 ? <span className="text-gray-400 text-sm">- ยังไม่ได้เลือกวัน -</span> : dates.map(d => (
                   <div key={d} className="flex justify-between items-center bg-white px-3 py-1.5 rounded border border-gray-200 shadow-sm">
                     <span className="text-sm font-mono text-gray-600">{d}</span>
                     <button type="button" onClick={() => removeDate(d)} className="text-red-400 hover:text-red-600"><X size={14}/></button>
                   </div>
                 ))}
               </div>
            </div>
          </div>

          {/* 4. Total Days & Note */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">จำนวนวันรวม</label>
              <div className="relative">
                 <input 
                  type="number" 
                  step="0.5"
                  min="0.5"
                  value={totalDays}
                  onChange={(e) => setTotalDays(parseFloat(e.target.value))}
                  className="w-full border-gray-300 rounded-lg shadow-sm focus:border-school-500 focus:ring-school-200 p-2 border pl-10"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <CalendarIcon size={16} className="text-gray-400"/>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-1">ปรับแก้ได้กรณีลาครึ่งวัน (เช่น 0.5, 1.5)</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">หมายเหตุ (ถ้ามี)</label>
              <input 
                type="text" 
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full border-gray-300 rounded-lg shadow-sm focus:border-school-500 focus:ring-school-200 p-2 border"
                placeholder="เช่น ป่วยไข้หวัดใหญ่"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 flex justify-end">
            <button 
              type="submit" 
              className="bg-school-600 hover:bg-school-700 text-white px-6 py-2.5 rounded-lg font-medium shadow-md hover:shadow-lg transition-all flex items-center space-x-2"
            >
              <Save size={18} />
              <span>บันทึกข้อมูล</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

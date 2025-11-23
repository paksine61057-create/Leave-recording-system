
import React, { useState } from 'react';
import { User, LeaveRecord, Role } from '../types';
import { LEAVE_TYPES, SCHOOL_NAME } from '../constants';
import { Printer, FileText } from 'lucide-react';

interface ReportsProps {
  users: User[];
  records: LeaveRecord[];
}

export const Reports: React.FC<ReportsProps> = ({ users, records }) => {
  const [reportType, setReportType] = useState<'monthly' | 'yearly'>('monthly');
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());

  const months = [
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
  ];

  const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - 2 + i);

  // Filter out Admin from the list, we only report on Staff
  const staffUsers = users.filter(u => u.role !== Role.ADMIN);

  // Helper to calculate days for a specific user and leave type
  const calculateDays = (userId: string, leaveTypeId: string | 'total') => {
    return records
      .filter(r => {
        const rDate = new Date(r.dates[0]);
        const isUserMatch = r.userId === userId;
        
        let isDateMatch = false;
        if (reportType === 'monthly') {
          isDateMatch = rDate.getMonth() === selectedMonth && rDate.getFullYear() === selectedYear;
        } else {
          isDateMatch = rDate.getFullYear() === selectedYear;
        }

        const isTypeMatch = leaveTypeId === 'total' ? true : r.leaveTypeId === leaveTypeId;

        return isUserMatch && isDateMatch && isTypeMatch;
      })
      .reduce((acc, curr) => acc + curr.totalDays, 0);
  };

  const currentYearThai = selectedYear + 543;
  const title = reportType === 'monthly' 
    ? `รายงานสรุปสถิติการลา ประจำเดือน${months[selectedMonth]} พ.ศ. ${currentYearThai}`
    : `รายงานสรุปสถิติการลา ประจำปี พ.ศ. ${currentYearThai}`;

  return (
    <div className="space-y-6 animate-fade-in font-body">
      {/* Control Panel (Hidden when printing) */}
      <div className="no-print bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <FileText className="text-school-600" />
              ออกรายงานสรุป
            </h2>
            <p className="text-gray-500 text-sm">เลือกรูปแบบรายงานที่ต้องการพิมพ์</p>
          </div>
          <button 
            onClick={() => window.print()}
            className="bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm transition-all"
          >
            <Printer size={18} />
            <span>พิมพ์รายงาน</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">ประเภทรายงาน</label>
            <div className="flex bg-white rounded-lg border border-gray-300 overflow-hidden">
              <button
                onClick={() => setReportType('monthly')}
                className={`px-4 py-2 text-sm font-medium transition-colors ${reportType === 'monthly' ? 'bg-school-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                ประจำเดือน
              </button>
              <div className="w-px bg-gray-300"></div>
              <button
                onClick={() => setReportType('yearly')}
                className={`px-4 py-2 text-sm font-medium transition-colors ${reportType === 'yearly' ? 'bg-school-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                สรุปรายปี
              </button>
            </div>
          </div>

          {reportType === 'monthly' && (
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">เดือน</label>
              <select 
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(Number(e.target.value))}
                className="border-gray-300 rounded-lg text-sm p-2 focus:border-school-500 focus:ring-school-200 w-32"
              >
                {months.map((m, idx) => (
                  <option key={idx} value={idx}>{m}</option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">ปี พ.ศ.</label>
            <select 
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="border-gray-300 rounded-lg text-sm p-2 focus:border-school-500 focus:ring-school-200 w-24"
            >
              {years.map((y) => (
                <option key={y} value={y}>{y + 543}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Report Sheet (Visible content) */}
      <div className="bg-white p-8 shadow-sm print:shadow-none print:p-0 min-h-[29.7cm] relative">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-black">{SCHOOL_NAME}</h1>
          <h2 className="text-xl font-semibold text-black mt-1">{title}</h2>
          <p className="text-sm text-gray-600 mt-2">
            ข้อมูล ณ วันที่ {new Date().toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-black text-xs">
            <thead>
              <tr className="bg-gray-100 print:bg-gray-200">
                <th className="border border-black p-2 w-10 text-center">ที่</th>
                <th className="border border-black p-2 text-left min-w-[200px]">ชื่อ - สกุล</th>
                {LEAVE_TYPES.map(type => (
                  <th key={type.id} className="border border-black p-1 text-center w-12 font-normal break-words" title={type.name}>
                    {/* Shorten names for print to fit table */}
                    <span className="block w-full text-[10px] leading-tight">{type.name.replace('การลา', '')}</span>
                  </th>
                ))}
                <th className="border border-black p-2 text-center w-12 font-bold bg-gray-200 print:bg-gray-300">รวม</th>
              </tr>
            </thead>
            <tbody>
              {staffUsers.map((user, index) => {
                const total = calculateDays(user.id, 'total');
                return (
                  <tr key={user.id}>
                    <td className="border border-black p-2 text-center">{index + 1}</td>
                    <td className="border border-black p-2">{user.name}</td>
                    {LEAVE_TYPES.map(type => {
                      const days = calculateDays(user.id, type.id);
                      return (
                        <td key={type.id} className={`border border-black p-1 text-center ${days > 0 ? 'text-black font-medium' : 'text-gray-300'}`}>
                          {days > 0 ? days : '-'}
                        </td>
                      );
                    })}
                    <td className="border border-black p-2 text-center font-bold bg-gray-50 print:bg-gray-100">{total > 0 ? total : '-'}</td>
                  </tr>
                );
              })}
              {staffUsers.length === 0 && (
                <tr>
                  <td colSpan={LEAVE_TYPES.length + 3} className="border border-black p-8 text-center text-gray-500">
                    ไม่พบข้อมูลบุคลากร
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Summary Footer */}
        <div className="mt-4 text-xs text-gray-500 text-right">
          * หน่วยนับ: วันทำการ
        </div>

        {/* Signatures */}
        <div className="mt-16 flex flex-row justify-between items-start px-10 break-inside-avoid">
          
          <div className="text-center w-1/3">
            <p className="mb-8">ขอรับรองว่าข้อมูลถูกต้อง</p>
            <div className="mb-2">.......................................................</div>
            <p className="font-bold mb-1">(.......................................................)</p>
            <p>หัวหน้ากลุ่มบริหารงานบุคคล</p>
            <p className="mt-1">วันที่ ......../......../............</p>
          </div>

          <div className="text-center w-1/3">
            <p className="mb-8">ทราบ</p>
            <div className="mb-2">.......................................................</div>
            <p className="font-bold mb-1">(.......................................................)</p>
            <p className="whitespace-nowrap">ผู้อำนวยการ{SCHOOL_NAME}</p>
            <p className="mt-1">วันที่ ......../......../............</p>
          </div>

        </div>

      </div>
      
      {/* CSS for print to force landscape and adjust scaling */}
      <style>{`
        @media print {
          @page {
            size: landscape;
            margin: 0.5cm;
          }
          body {
            -webkit-print-color-adjust: exact;
          }
        }
      `}</style>
    </div>
  );
};

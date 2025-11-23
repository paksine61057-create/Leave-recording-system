import React from 'react';
import { SCHOOL_NAME } from '../constants';

export const PrintHeader = () => {
  return (
    <div className="hidden print-only mb-8 border-b-2 border-black pb-4">
      <div className="text-center">
        <h1 className="text-xl font-bold text-black">รายงานสรุปสถิติการลา</h1>
        <h2 className="text-lg text-black">{SCHOOL_NAME}</h2>
        <p className="text-sm text-gray-600">ข้อมูล ณ วันที่ {new Date().toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>
    </div>
  );
};
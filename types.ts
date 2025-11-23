
export enum Role {
  ADMIN = 'ADMIN',
  STAFF = 'STAFF'
}

export interface User {
  id: string;
  name: string;
  position: string;
  department: string; // กลุ่มสาระ
  email: string;
  role: Role;
  avatarUrl?: string;
  username?: string;
  password?: string;
}

export interface LeaveType {
  id: string;
  name: string;
  color: string;
}

export interface LeaveRecord {
  id: string;
  userId: string;
  userPosition?: string; // ตำแหน่ง ณ วันที่ลา
  leaveTypeId: string;
  dates: string[]; // ISO Date strings YYYY-MM-DD
  totalDays: number; // Can be 0.5
  note?: string;
  createdAt: string;
}

export interface DashboardStats {
  totalLeaves: number;
  leavesByType: { name: string; count: number; color: string }[];
  monthlyStats: { name: string; days: number }[];
  topLeavers: { name: string; days: number }[];
}


import { LeaveType, Role, User, LeaveRecord } from './types';

export const SCHOOL_NAME = "โรงเรียนประจักษ์ศิลปาคม";
export const SCHOOL_LOGO_URL = "https://img5.pic.in.th/file/secure-sv1/5bc66fd0-c76e-41c4-87ed-46d11f4a36fa.png";

export const LEAVE_TYPES: LeaveType[] = [
  { id: 'sick', name: 'การลาป่วย', color: '#ef4444' },
  { id: 'maternity', name: 'การลาคลอดบุตร', color: '#ec4899' },
  { id: 'wife_delivery', name: 'การลาไปช่วยเหลือภริยาที่คลอดบุตร', color: '#8b5cf6' },
  { id: 'personal', name: 'การลากิจส่วนตัว', color: '#f59e0b' },
  { id: 'vacation', name: 'การลาพักผ่อน', color: '#10b981' },
  { id: 'ordination', name: 'การลาอุปสมบทหรือประกอบพิธีฮัจย์', color: '#d97706' },
  { id: 'military', name: 'การลาเข้ารับการตรวจเลือกหรือเตรียมพล', color: '#6366f1' },
  { id: 'study', name: 'การลาไปศึกษา ฝึกอบรม วิจัย', color: '#3b82f6' },
  { id: 'international', name: 'การลาไปปฏิบัติงานในองค์การระหว่างประเทศ', color: '#0ea5e9' },
  { id: 'spouse_follow', name: 'การลาติดตามคู่สมรส', color: '#14b8a6' },
  { id: 'rehabilitation', name: 'การลาไปฟื้นฟูสมรรถภาพด้านอาชีพ', color: '#84cc16' },
];

export const DEPARTMENTS = [
  'กลุ่มบริหารงานบุคคล',
  'ภาษาไทย',
  'คณิตศาสตร์',
  'วิทยาศาสตร์และเทคโนโลยี',
  'สังคมศึกษา ศาสนา และวัฒนธรรม',
  'สุขศึกษาและพลศึกษา',
  'ศิลปะ',
  'การงานอาชีพ',
  'ภาษาต่างประเทศ'
];

export const POSITIONS = [
  'ผู้อำนวยการ',
  'รองผู้อำนวยการ',
  'ครูชำนาญการพิเศษ',
  'ครูชำนาญการ',
  'ครู',
  'ครูผู้ช่วย',
  'ลูกจ้างประจำ',
  'ครูธุรการ',
  'ครูอัตราจ้าง'
];

// Helper to assign departments
const getDept = (index: number) => DEPARTMENTS[index % DEPARTMENTS.length];

// Helper to extract first name for username (remove prefix and surname)
const extractUsername = (fullName: string): string => {
  // 1. Remove prefixes
  let cleaned = fullName.trim();
  const prefixes = ['ว่าที่ ร.ต.', 'นางสาว', 'นาง', 'นาย'];
  for (const prefix of prefixes) {
    if (cleaned.startsWith(prefix)) {
      cleaned = cleaned.substring(prefix.length).trim();
      break;
    }
  }
  // 2. Take only the first part (first name) by splitting space
  const parts = cleaned.split(/\s+/);
  return parts[0] || cleaned;
};

const STAFF_FULL_NAMES = [
  "นางชัชตะวัน สีเขียว",
  "นายภราดร คัณทักษ์",
  "นางทิวาวรรณ กองแก้ว",
  "นายบุญจันทร์ สุวรรณพรม",
  "นายอภิชาติ ชุมพล",
  "นายภาคภูมิ พงษ์สิทธิศักดิ์",
  "นางวัชรี พิมพ์ศรี",
  "นางบุญญาภรณ์ ธิตานนท์",
  "นางสาวอัญชนีย์ วงศ์วาน",
  "นางวลัยรัตน์ แนวบุตร",
  "นายยุทธไกร อ่างแก้ว",
  "นางสาวเสาวภา สิงหเสนา",
  "นางสาวกันต์ฤทัย นามมาลา",
  "นางสาวสุภาภรณ์ ลัพธะลักษ์",
  "นายจักรพงษ์ ไชยราช",
  "ว่าที่ ร.ต.วิษณุ โสภา",
  "นายบุญเสริม สาทไทสงค์", 
  "นายอุดมวิทย์ บุพิ",
  "นายพงษ์เพชร แซ่ตั้ง",
  "นางสาวชลฎา บุตรเนียน",
  "นางสาวปภัสพ์มณ ทองอาสา",
  "นายศราวุธ ศรีวงราช",
  "นางสาวตรีนัทธ์ธนา บุญโท",
  "นางสาวศิรินภา นาแว่น",
  "นายวชิรวิทย์ นันทชัย"
];

// Generate Staff Users
const STAFF_USERS: User[] = STAFF_FULL_NAMES.map((fullName, index) => {
  const username = extractUsername(fullName);
  return {
    id: `u${index + 1}`,
    name: fullName, // Full name with prefix and surname
    position: 'ครู', // Default position
    department: getDept(index),
    email: `staff${index + 1}@prajak.ac.th`,
    role: Role.STAFF,
    avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=random&color=fff`,
    username: username, // Only first name
    password: 'PJ123'
  };
});

// Admin User
const ADMIN_USER: User = {
  id: 'admin',
  name: 'ผู้ดูแลระบบ',
  position: 'ผู้ดูแลระบบ',
  department: 'กลุ่มบริหารงานบุคคล',
  email: 'admin@prajak.ac.th',
  role: Role.ADMIN,
  avatarUrl: 'https://ui-avatars.com/api/?name=Admin&background=0d9488&color=fff',
  username: 'admin',
  password: 'admin4444'
};

export const MOCK_USERS: User[] = [ADMIN_USER, ...STAFF_USERS];

// Generate some random leave records for the new users (using Fiscal Year 2569: Oct 2025 - Sep 2026)
export const MOCK_LEAVE_RECORDS: LeaveRecord[] = [
  {
    id: 'l1',
    userId: 'u1', // นางชัชตะวัน
    userPosition: 'ครูชำนาญการพิเศษ',
    leaveTypeId: 'sick',
    dates: ['2025-10-10', '2025-10-11'], // Oct 25 (FY69)
    totalDays: 2,
    note: 'ไข้หวัดใหญ่',
    createdAt: '2025-10-09T08:00:00Z'
  },
  {
    id: 'l2',
    userId: 'u4', // นายบุญจันทร์
    userPosition: 'ครูชำนาญการ',
    leaveTypeId: 'personal',
    dates: ['2025-11-05'], // Nov 25 (FY69)
    totalDays: 1,
    note: 'กิจธุระครอบครัว',
    createdAt: '2025-11-01T08:00:00Z'
  },
  {
    id: 'l3',
    userId: 'u16', // ว่าที่ ร.ต.วิษณุ
    userPosition: 'ครู',
    leaveTypeId: 'vacation',
    dates: ['2026-04-13', '2026-04-14', '2026-04-15'], // Apr 26 (FY69)
    totalDays: 3,
    note: 'พักผ่อนช่วงสงกรานต์',
    createdAt: '2026-04-01T08:00:00Z'
  },
  {
    id: 'l4',
    userId: 'u2', // นายภราดร
    userPosition: 'ครู',
    leaveTypeId: 'sick',
    dates: ['2026-01-20'], // Jan 26 (FY69)
    totalDays: 1,
    note: 'ปวดศีรษะ',
    createdAt: '2026-01-19T08:00:00Z'
  },
  {
    id: 'l5',
    userId: 'u7', // นางวัชรี
    userPosition: 'ครูชำนาญการ',
    leaveTypeId: 'study',
    dates: ['2026-05-15', '2026-05-16'], // May 26 (FY69)
    totalDays: 2,
    note: 'อบรมเชิงปฏิบัติการ',
    createdAt: '2026-05-10T08:00:00Z'
  },
  {
    id: 'l6',
    userId: 'u10', // นางวลัยรัตน์
    userPosition: 'ครู',
    leaveTypeId: 'personal',
    dates: ['2026-02-14'], // Feb 26 (FY69)
    totalDays: 1,
    note: 'ทำธุระส่วนตัว',
    createdAt: '2026-02-10T08:00:00Z'
  }
];

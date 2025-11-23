
import React, { useState } from 'react';
import { User, Role } from '../types';
import { Trash2, UserPlus, Search } from 'lucide-react';
import { DEPARTMENTS, POSITIONS } from '../constants';

interface ManageUsersProps {
  users: User[];
  onAddUser: (user: User) => void;
  onDeleteUser: (userId: string) => void;
}

export const ManageUsers: React.FC<ManageUsersProps> = ({ users, onAddUser, onDeleteUser }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Form State
  const [newName, setNewName] = useState('');
  const [newPosition, setNewPosition] = useState('');
  const [newDepartment, setNewDepartment] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('PJ123'); // Default

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (u.username && u.username.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPosition || !newDepartment || !newUsername) return;

    const newUser: User = {
      id: `u-${Date.now()}`,
      name: newName,
      position: newPosition,
      department: newDepartment,
      email: `${newUsername}@prajak.ac.th`, // Mock email
      role: Role.STAFF,
      username: newUsername,
      password: newPassword,
      avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(newName)}&background=random&color=fff`
    };

    onAddUser(newUser);
    setShowAddModal(false);
    
    // Reset form
    setNewName('');
    setNewPosition('');
    setNewDepartment('');
    setNewUsername('');
    setNewPassword('PJ123');
  };

  // Helper to extract first name for username (remove prefix and surname)
  const cleanNameForUsername = (fullName: string): string => {
    let cleaned = fullName.trim();
    // Pre-sorted prefixes by length (longest first) to prevent partial matching errors
    const prefixes = ['ว่าที่ ร.ต.', 'นางสาว', 'นาง', 'นาย', 'ด.ช.', 'ด.ญ.'];
    for (const prefix of prefixes) {
      if (cleaned.startsWith(prefix)) {
        cleaned = cleaned.substring(prefix.length).trim();
        break;
      }
    }
    // Split by space and take first part (First Name only)
    return cleaned.split(/\s+/)[0] || cleaned;
  };

  // Function to extract first consonant after removing common Thai prefixes for Avatar
  const getThaiInitial = (name: string) => {
    const cleaned = cleanNameForUsername(name);
    return cleaned.charAt(0);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">รายชื่อบุคลากร</h2>
          <p className="text-gray-500 text-sm">จัดการข้อมูลครูและบุคลากร ({users.length} ท่าน)</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-school-600 hover:bg-school-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm transition-all"
        >
          <UserPlus size={18} />
          <span>เพิ่มรายชื่อ</span>
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search size={18} className="text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="ค้นหาชื่อ หรือ ชื่อผู้ใช้งาน..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full md:w-80 focus:ring-school-500 focus:border-school-500 bg-white"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm border-b border-gray-200">
                <th className="p-4 font-medium whitespace-nowrap">ชื่อ-สกุล</th>
                {/* Removed Position and Department Headers */}
                <th className="p-4 font-medium whitespace-nowrap">ข้อมูลเข้าระบบ (User/Pass)</th>
                <th className="p-4 font-medium text-right whitespace-nowrap">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-4 min-w-[200px]">
                      {/* Custom Avatar Logic */}
                      <div className="w-10 h-10 rounded-full bg-school-100 border border-school-200 flex items-center justify-center flex-shrink-0">
                        <span className="text-school-700 font-bold text-lg leading-none pt-0.5">
                          {getThaiInitial(user.name)}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 text-base">{user.name}</div>
                        {user.role === Role.ADMIN && (
                          <span className="inline-block px-2 py-0.5 rounded text-[10px] bg-purple-100 text-purple-700 border border-purple-200 mt-1">Admin</span>
                        )}
                      </div>
                    </div>
                  </td>
                  {/* Removed Position and Department Columns */}
                  <td className="p-4 text-sm">
                    {user.role !== Role.ADMIN ? (
                      <div className="flex flex-col bg-gray-50 p-2 rounded border border-gray-100 w-fit">
                        <span className="text-gray-800 font-mono text-xs">User: {user.username}</span>
                        <span className="text-gray-500 font-mono text-xs">Pass: {user.password}</span>
                      </div>
                    ) : (
                      <span className="text-gray-400 italic text-xs">สงวนสิทธิ์แก้ไข</span>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    {user.role !== Role.ADMIN && (
                      <button
                        onClick={() => {
                          if(window.confirm(`ยืนยันการลบรายชื่อ ${user.name}?\n(การกระทำนี้ไม่สามารถย้อนกลับได้)`)) {
                            onDeleteUser(user.id);
                          }
                        }}
                        className="text-gray-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-lg transition-colors"
                        title="ลบรายชื่อ (ย้าย/เกษียณ)"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={3} className="p-10 text-center text-gray-400">
                    ไม่พบข้อมูลบุคลากรที่ค้นหา
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 animate-in fade-in zoom-in duration-200 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <div className="bg-school-100 p-2 rounded-full text-school-600"><UserPlus size={20} /></div>
              เพิ่มบุคลากรใหม่
            </h3>
            
            <form onSubmit={handleAddSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อ-สกุล</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => {
                    const val = e.target.value;
                    setNewName(val);
                    setNewUsername(cleanNameForUsername(val)); // Auto-fill cleaned username
                  }}
                  className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-2 focus:ring-school-200 focus:border-school-500 transition-all"
                  placeholder="เช่น นางสาวสมหญิง รักเรียน"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ตำแหน่ง</label>
                  <select
                    required
                    value={newPosition}
                    onChange={(e) => setNewPosition(e.target.value)}
                    className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-2 focus:ring-school-200 focus:border-school-500 bg-white"
                  >
                    <option value="">-- เลือกตำแหน่ง --</option>
                    {POSITIONS.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">กลุ่มสาระฯ</label>
                  <select
                    required
                    value={newDepartment}
                    onChange={(e) => setNewDepartment(e.target.value)}
                    className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-2 focus:ring-school-200 focus:border-school-500 bg-white"
                  >
                     <option value="">-- เลือกกลุ่มสาระ --</option>
                     {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">ตั้งค่าการเข้าใช้งาน</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">ชื่อผู้ใช้งาน (เฉพาะชื่อจริง)</label>
                    <input
                      type="text"
                      required
                      value={newUsername}
                      onChange={(e) => setNewUsername(e.target.value)}
                      className="w-full border-gray-300 rounded-lg p-2 text-sm border focus:ring-school-500 focus:border-school-500"
                      placeholder="ระบบดึงให้อัตโนมัติ"
                    />
                  </div>
                   <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">รหัสผ่าน (Password)</label>
                    <input
                      type="text"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full border-gray-300 rounded-lg p-2 text-sm border focus:ring-school-500 focus:border-school-500"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors font-medium text-sm"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-school-600 text-white rounded-lg hover:bg-school-700 transition-colors shadow-md hover:shadow-lg font-medium text-sm"
                >
                  บันทึกข้อมูล
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};


import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { RecordLeave } from './pages/RecordLeave';
import { MyStats } from './pages/MyStats';
import { ManageUsers } from './pages/ManageUsers';
import { Reports } from './pages/Reports';
import { User, Role, LeaveRecord } from './types';
import { MOCK_LEAVE_RECORDS, MOCK_USERS } from './constants';
import { PrintHeader } from './components/PrintHeader';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [records, setRecords] = useState<LeaveRecord[]>(MOCK_LEAVE_RECORDS);

  const handleLogin = (u: User) => {
    setUser(u);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleAddRecord = (newRecord: LeaveRecord) => {
    setRecords([...records, newRecord]);
  };

  const handleDeleteRecord = (recordId: string) => {
    setRecords(records.filter(r => r.id !== recordId));
  };

  const handleAddUser = (newUser: User) => {
    setUsers([...users, newUser]);
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter(u => u.id !== userId));
  };

  if (!user) {
    return <Login onLogin={handleLogin} users={users} />;
  }

  return (
    <HashRouter>
      <div className="flex min-h-screen bg-slate-50 font-sans">
        <div className="no-print">
           <Sidebar currentUser={user} onLogout={handleLogout} />
        </div>
        
        <div className="flex-1 md:ml-64 transition-all duration-300">
          {/* Mobile Header Placeholder - simplified for demo */}
          <div className="md:hidden bg-white p-4 shadow-sm flex justify-between items-center no-print">
            <span className="font-bold text-school-700">ระบบสถิติการลา</span>
            <button onClick={handleLogout} className="text-sm text-red-500">Logout</button>
          </div>

          <main className="p-4 md:p-8 max-w-7xl mx-auto">
            <PrintHeader />
            <Routes>
              {/* Redirect to dashboard for everyone */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />

              {/* Shared Routes (Accessible by All) */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/my-stats" element={
                <MyStats 
                  currentUser={user} 
                  allRecords={records} 
                  users={users} 
                  onDeleteRecord={handleDeleteRecord} 
                />
              } />

              {/* Admin Only Routes */}
              {user.role === Role.ADMIN && (
                <>
                  <Route path="/record-leave" element={<RecordLeave onAddRecord={handleAddRecord} users={users} />} />
                  <Route path="/users" element={<ManageUsers users={users} onAddUser={handleAddUser} onDeleteUser={handleDeleteUser} />} />
                  <Route path="/reports" element={<Reports users={users} records={records} />} />
                </>
              )}

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </HashRouter>
  );
};

export default App;

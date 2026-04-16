import React, { useContext } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { LogOut, BookOpen, Users, LayoutDashboard, Settings } from 'lucide-react';

const AdminLayout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-xl">
        <div className="p-6 text-2xl font-bold border-b border-slate-800 text-center text-indigo-400">Admin Panel</div>
        <nav className="flex-1 p-4 space-y-2">
          <Link to="/admin" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors"><LayoutDashboard size={20}/> Dashboard</Link>
          <Link to="/admin/categories" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors"><BookOpen size={20}/> Categories</Link>
          <Link to="/admin/students" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors"><Users size={20}/> Students</Link>
          <Link to="/admin/reports" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors"><Settings size={20}/> Reports</Link>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <div className="px-3 pb-3 text-sm text-slate-400 mb-2">{user?.name}</div>
          <button onClick={handleLogout} className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-red-900/50 transition-colors text-red-400 hover:text-red-300">
            <LogOut size={20}/> Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};
export default AdminLayout;

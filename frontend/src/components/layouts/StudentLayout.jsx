import React, { useContext } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { LogOut, User as UserIcon, LayoutDashboard, History, Settings, Sparkles } from 'lucide-react';

const StudentLayout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItem = (path, icon, label) => {
    const isActive = location.pathname.includes(path);
    return (
      <Link 
        to={path} 
        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
          isActive 
          ? 'bg-indigo-600 shadow-md shadow-indigo-200 text-white' 
          : 'text-slate-600 hover:bg-white hover:shadow-sm hover:text-indigo-600'
        }`}
      >
        {icon}
        {label}
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50/40 via-slate-50 to-purple-50/40 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl shadow-sm border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <Link to="/dashboard" className="flex-shrink-0 flex items-center gap-2 group">
                <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-fuchsia-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200/50 transform group-hover:rotate-12 transition-all duration-300">
                  <Sparkles size={20} className="text-white" />
                </div>
                <span className="text-indigo-900 font-black text-2xl tracking-tight hidden sm:block">QuizGenius</span>
              </Link>
              
              <div className="ml-10 hidden md:flex items-center space-x-2 bg-slate-100/50 p-1.5 rounded-2xl border border-slate-200/50">
                {navItem('/dashboard', <LayoutDashboard size={18}/>, 'Dashboard')}
                {navItem('/history', <History size={18}/>, 'History')}
                {navItem('/profile', <Settings size={18}/>, 'Profile')}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex text-slate-700 text-sm items-center gap-2.5 font-bold bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-sm">
                <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                  <UserIcon size={14} className="text-indigo-600"/>
                </div>
                {user?.name}
              </div>
              <button 
                onClick={handleLogout} 
                className="group flex items-center gap-2 text-slate-500 hover:text-rose-600 bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-200 transition-all px-4 py-2.5 rounded-xl shadow-sm font-bold text-sm"
                title="Logout"
              >
                <span className="hidden sm:inline">Logout</span>
                <LogOut size={18} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 animate-fade-in">
        <Outlet />
      </main>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
      `}</style>
    </div>
  );
};
export default StudentLayout;

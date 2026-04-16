import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { UserPlus, Mail, Lock, User, GraduationCap, ShieldAlert, Eye, EyeOff } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // By default new signups are students
      await register(name, email, password, "student");
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-50 to-fuchsia-100 relative overflow-hidden py-12 px-4 sm:px-6 lg:px-8">
      {/* Decorative background shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-indigo-300/30 blur-3xl mix-blend-multiply animate-blob"></div>
        <div className="absolute top-[30%] right-[10%] w-[40%] h-[40%] rounded-full bg-fuchsia-300/30 blur-3xl mix-blend-multiply animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-[20%] left-[30%] w-[50%] h-[50%] rounded-full bg-purple-300/30 blur-3xl mix-blend-multiply animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-md w-full relative z-10">
        
        {/* App Logo / Heading */}
        <div className="text-center mb-8">
          <div className="mx-auto w-20 h-20 bg-gradient-to-tr from-indigo-600 to-fuchsia-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200/50 transform rotate-6 hover:rotate-0 transition-transform duration-300 mb-6 relative">
            <GraduationCap size={44} className="text-white relative z-10 drop-shadow-md" />
            <div className="absolute inset-0 bg-white/20 rounded-2xl backdrop-blur-sm"></div>
          </div>
          <h2 className="text-4xl font-extrabold text-slate-800 tracking-tight mb-2 drop-shadow-sm">Join QuizGenius</h2>
          <p className="text-slate-600 font-medium">Create your student account to get started.</p>
        </div>

        {/* Glassmorphic Form Container */}
        <div className="bg-white/70 backdrop-blur-xl p-8 sm:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50">
          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {error && (
              <div className="flex items-center gap-3 text-rose-700 text-sm bg-rose-50/80 p-4 border border-rose-100 rounded-2xl backdrop-blur-sm animate-pulse">
                <ShieldAlert size={18} className="shrink-0 text-rose-500" />
                <span className="font-medium">{error}</span>
              </div>
            )}
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Full Name</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                    <User size={20} />
                  </div>
                  <input 
                    value={name} 
                    onChange={e => setName(e.target.value)} 
                    type="text" 
                    required 
                    className="block w-full pl-11 pr-4 py-3.5 bg-white/80 border border-slate-200/80 text-slate-900 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all placeholder-slate-400 shadow-sm shadow-slate-100/50 focus:bg-white" 
                    placeholder="Alex Smith" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Email Address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                    <Mail size={20} />
                  </div>
                  <input 
                    value={email} 
                    onChange={e => setEmail(e.target.value)} 
                    type="email" 
                    required 
                    className="block w-full pl-11 pr-4 py-3.5 bg-white/80 border border-slate-200/80 text-slate-900 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all placeholder-slate-400 shadow-sm shadow-slate-100/50 focus:bg-white" 
                    placeholder="student@example.com" 
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Secure Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                    <Lock size={20} />
                  </div>
                  <input 
                    value={password} 
                    onChange={e => setPassword(e.target.value)} 
                    type={showPassword ? 'text' : 'password'} 
                    required 
                    className="block w-full pl-11 pr-12 py-3.5 bg-white/80 border border-slate-200/80 text-slate-900 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all placeholder-slate-400 shadow-sm shadow-slate-100/50 focus:bg-white" 
                    placeholder="••••••••" 
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-indigo-600 transition-colors focus:outline-none"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button 
                type="submit" 
                className="group relative w-full flex items-center justify-center gap-2 py-4 px-4 border border-transparent text-lg font-bold rounded-2xl text-white bg-gradient-to-r from-indigo-600 to-fuchsia-600 hover:from-indigo-700 hover:to-fuchsia-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all shadow-xl shadow-indigo-200/50 hover:shadow-indigo-300/50 hover:-translate-y-0.5 active:translate-y-0 overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                <UserPlus size={20} className="relative z-10" />
                <span className="relative z-10">Create Account</span>
              </button>
            </div>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-200/50">
            <p className="text-center text-sm font-medium text-slate-600 mb-4">
              Already have an account?{' '}
              <Link to="/login" className="text-indigo-600 hover:text-fuchsia-600 font-bold transition-colors">
                Sign in here
              </Link>
            </p>
            
            <div className="flex justify-center">
              <Link to="/admin-login" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 transition-colors bg-white/60 hover:bg-indigo-50 py-2 px-4 rounded-full border border-slate-200/50 hover:border-indigo-100">
                <ShieldAlert size={14} />
                Access Admin Portal
              </Link>
            </div>
          </div>

        </div>
      </div>
      
      {/* Dynamic CSS for Background Orbs */}
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </div>
  );
};
export default Register;

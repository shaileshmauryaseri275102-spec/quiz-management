import React, { useState, useContext, useEffect } from 'react';
import api from '../../lib/axios';
import { AuthContext } from '../../context/AuthContext';
import { Save } from 'lucide-react';

const StudentProfile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const res = await api.put('/student/profile', { name, email, password });
      
      // Update local storage and context
      const updatedUser = res.data;
      const currentUserStr = localStorage.getItem('user');
      if (currentUserStr) {
        const currentUser = JSON.parse(currentUserStr);
        const newUserObj = { ...currentUser, name: updatedUser.name, email: updatedUser.email };
        localStorage.setItem('user', JSON.stringify(newUserObj));
        setUser(newUserObj);
      }
      
      setMessage('Profile updated successfully!');
      setPassword(''); // Clear password field after updating
    } catch (err) {
      setError(err.response?.data?.message || 'Error updating profile');
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-extrabold text-slate-800 mb-8">My Profile</h1>
      
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          {message && <div className="text-emerald-600 bg-emerald-50 p-3 rounded-lg text-sm">{message}</div>}
          {error && <div className="text-red-600 bg-red-50 p-3 rounded-lg text-sm">{error}</div>}
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
            <input value={name} onChange={e=>setName(e.target.value)} required type="text" className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} required type="email" className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
          </div>

          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-lg font-medium text-slate-800 mb-4">Update Password</h3>
            <label className="block text-sm font-medium text-slate-700 mb-2">New Password (leave blank to keep current)</label>
            <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="••••••••" className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
            <p className="text-xs text-slate-500 mt-2">Entering a new password will change your login credentials immediately.</p>
          </div>

          <div className="pt-4 flex justify-end">
            <button type="submit" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-md flex items-center gap-2">
              <Save size={18}/> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentProfile;

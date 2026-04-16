import React, { useEffect, useState } from 'react';
import api from '../../lib/axios';
import { BookOpen, Users, Activity } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ categories: 0, students: 0, attempts: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [cats, users, attempts] = await Promise.all([
          api.get('/admin/categories'),
          api.get('/admin/users'),
          api.get('/admin/attempts')
        ]);
        setStats({
          categories: cats.data.length,
          students: users.data.length,
          attempts: attempts.data.length
        });
      } catch (err) { console.error(err); } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800 mb-8">System Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between hover:shadow-md transition">
          <div>
            <h3 className="text-slate-500 font-medium mb-1">Categories</h3>
            <p className="text-4xl font-bold text-slate-800">{stats.categories}</p>
          </div>
          <div className="bg-indigo-100 p-4 rounded-full text-indigo-600"><BookOpen size={32}/></div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between hover:shadow-md transition">
          <div>
            <h3 className="text-slate-500 font-medium mb-1">Students</h3>
            <p className="text-4xl font-bold text-slate-800">{stats.students}</p>
          </div>
          <div className="bg-emerald-100 p-4 rounded-full text-emerald-600"><Users size={32}/></div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between hover:shadow-md transition">
          <div>
            <h3 className="text-slate-500 font-medium mb-1">Quiz Attempts</h3>
            <p className="text-4xl font-bold text-slate-800">{stats.attempts}</p>
          </div>
          <div className="bg-amber-100 p-4 rounded-full text-amber-600"><Activity size={32}/></div>
        </div>
      </div>
    </div>
  );
};
export default AdminDashboard;

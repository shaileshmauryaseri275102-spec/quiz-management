import React, { useEffect, useState } from 'react';
import api from '../../lib/axios';

const AdminReports = () => {
  const [attempts, setAttempts] = useState([]);

  useEffect(() => {
    const fetchAttempts = async () => {
      const res = await api.get('/admin/attempts');
      setAttempts(res.data);
    };
    fetchAttempts();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800 mb-8">Quiz Attempts Report</h1>
      
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="p-4 font-medium text-slate-600">Student Name</th>
              <th className="p-4 font-medium text-slate-600">Category</th>
              <th className="p-4 font-medium text-slate-600">Score</th>
              <th className="p-4 font-medium text-slate-600">Date/Time</th>
            </tr>
          </thead>
          <tbody>
            {attempts.map(att => (
              <tr key={att._id} className="border-b border-slate-50 hover:bg-slate-50 transition">
                <td className="p-4 font-medium text-slate-800">{att.userId?.name || 'Unknown User'}</td>
                <td className="p-4 text-slate-600">{att.categoryId?.title || 'Unknown Category'}</td>
                <td className="p-4">
                  <span className={`font-bold ${att.score / att.totalQuestions >= 0.5 ? 'text-emerald-600' : 'text-red-500'}`}>
                    {att.score} / {att.totalQuestions}
                  </span>
                </td>
                <td className="p-4 text-slate-500">{new Date(att.createdAt).toLocaleString()}</td>
              </tr>
            ))}
            {attempts.length === 0 && (
              <tr><td colSpan="4" className="p-8 text-center text-slate-500">No attempts found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default AdminReports;

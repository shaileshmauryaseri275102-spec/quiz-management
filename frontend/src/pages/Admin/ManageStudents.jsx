import React, { useEffect, useState } from 'react';
import api from '../../lib/axios';
import { Trash2 } from 'lucide-react';

const ManageStudents = () => {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const res = await api.get('/admin/users');
    setStudents(res.data);
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleDelete = async (id) => {
    if(!window.confirm('Delete this user? All their attempts will be lost.')) return;
    await api.delete(`/admin/users/${id}`);
    fetchStudents();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800 mb-8">Registered Students</h1>
      
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="p-4 font-medium text-slate-600">Name</th>
              <th className="p-4 font-medium text-slate-600">Email</th>
              <th className="p-4 font-medium text-slate-600">Joined</th>
              <th className="p-4 font-medium text-slate-600 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student._id} className="border-b border-slate-50 hover:bg-slate-50 transition">
                <td className="p-4 font-medium text-slate-800">{student.name}</td>
                <td className="p-4 text-slate-600">{student.email}</td>
                <td className="p-4 text-slate-500">{new Date(student.createdAt).toLocaleDateString()}</td>
                <td className="p-4 flex gap-3 justify-end">
                  <button onClick={() => handleDelete(student._id)} className="text-red-500 hover:text-red-700 p-2 rounded-md hover:bg-red-50"><Trash2 size={18}/></button>
                </td>
              </tr>
            ))}
            {students.length === 0 && (
              <tr><td colSpan="4" className="p-8 text-center text-slate-500">No students found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default ManageStudents;

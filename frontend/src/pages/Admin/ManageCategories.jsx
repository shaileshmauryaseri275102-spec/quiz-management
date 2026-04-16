import React, { useEffect, useState } from 'react';
import api from '../../lib/axios';
import { Link } from 'react-router-dom';
import { Trash2, Edit, Plus, Eye } from 'lucide-react';

const ManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const fetchCategories = async () => {
    const res = await api.get('/admin/categories');
    setCategories(res.data);
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post('/admin/categories', { title, description });
    setTitle(''); setDescription('');
    fetchCategories();
  };

  const handleDelete = async (id) => {
    if(!window.confirm('Delete category?')) return;
    await api.delete(`/admin/categories/${id}`);
    fetchCategories();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800 mb-8">Manage Categories</h1>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-slate-800">Add New Category</h2>
        <form onSubmit={handleCreate} className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
            <input required value={title} onChange={e=>setTitle(e.target.value)} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
            <input value={description} onChange={e=>setDescription(e.target.value)} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>
          <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition flex items-center gap-2">
            <Plus size={18}/> Add
          </button>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="p-4 font-medium text-slate-600">Title</th>
              <th className="p-4 font-medium text-slate-600">Description</th>
              <th className="p-4 font-medium text-slate-600 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map(cat => (
              <tr key={cat._id} className="border-b border-slate-50 hover:bg-slate-50 transition">
                <td className="p-4 font-medium text-slate-800">{cat.title}</td>
                <td className="p-4 text-slate-500">{cat.description}</td>
                <td className="p-4 flex gap-3 justify-end">
                  <Link to={`/admin/categories/${cat._id}/questions`} className="text-indigo-600 hover:text-indigo-800 p-2 rounded-md hover:bg-indigo-50 flex items-center gap-2">
                    <Eye size={18}/> Questions
                  </Link>
                  <button onClick={() => handleDelete(cat._id)} className="text-red-500 hover:text-red-700 p-2 rounded-md hover:bg-red-50"><Trash2 size={18}/></button>
                </td>
              </tr>
            ))}
            {categories.length === 0 && (
              <tr><td colSpan="3" className="p-8 text-center text-slate-500">No categories found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default ManageCategories;

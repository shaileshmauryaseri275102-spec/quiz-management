import React, { useEffect, useState } from 'react';
import api from '../../lib/axios';
import { Link } from 'react-router-dom';
import { Play, BookOpen, Layers } from 'lucide-react';

const StudentDashboard = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await api.get('/student/categories');
      setCategories(res.data);
    };
    fetchCategories();
  }, []);

  return (
    <div>
      <div className="mb-10 text-center sm:text-left">
        <h1 className="text-4xl font-black text-slate-800 mb-3 flex items-center justify-center sm:justify-start gap-3">
          <Layers className="text-indigo-600" size={32} />
          Available Subjects
        </h1>
        <p className="text-lg text-slate-500 font-medium max-w-2xl">Push your limits. Choose a category below and customize your quiz parameters to start testing your knowledge.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map((cat, idx) => {
          // Compute pseudo-random but consistent gradient based on index
          const gradients = [
            "from-blue-500 to-indigo-600",
            "from-emerald-500 to-teal-600",
            "from-fuchsia-500 to-purple-600",
            "from-orange-500 to-rose-600",
            "from-cyan-500 to-blue-600",
            "from-violet-500 to-fuchsia-600"
          ];
          const bgGrad = gradients[idx % gradients.length];
          
          return (
            <div key={cat._id} className="group bg-white rounded-3xl shadow-sm border border-slate-100 flex flex-col hover:shadow-2xl hover:shadow-indigo-100 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
              <div className={`h-24 bg-gradient-to-r ${bgGrad} p-6 relative overflow-hidden`}>
                <div className="absolute right-0 top-0 opacity-20 transform translate-x-4 -translate-y-4">
                  <BookOpen size={100} />
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col pt-8 relative">
                <div className="absolute -top-10 left-6 w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center text-slate-700">
                  <span className="font-black text-2xl bg-clip-text text-transparent bg-gradient-to-r hover:scale-110 transition-transform cursor-default" style={{ backgroundImage: 'linear-gradient(to right, #4f46e5, #9333ea)' }}>
                    {cat.title.charAt(0).toUpperCase()}
                  </span>
                </div>
                
                <h2 className="text-xl font-extrabold text-slate-800 mb-3 line-clamp-1">{cat.title}</h2>
                <p className="text-slate-500 text-sm flex-1 mb-8 line-clamp-3 leading-relaxed">{cat.description}</p>
                
                <Link 
                  to={`/category/${cat._id}/quiz`} 
                  className="w-full bg-slate-50 border-2 border-slate-100 text-indigo-700 px-4 py-3.5 rounded-2xl font-bold flex justify-center items-center gap-2 group-hover:bg-indigo-600 group-hover:border-indigo-600 group-hover:text-white transition-all duration-300"
                >
                  <Play size={18} fill="currentColor" className="group-hover:translate-x-1 transition-transform" /> 
                  Begin Test
                </Link>
              </div>
            </div>
          );
        })}
        
        {categories.length === 0 && (
          <div className="col-span-full py-16 px-4 text-center bg-white border border-slate-200 border-dashed rounded-3xl">
            <BookOpen size={48} className="mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-800 mb-1">No Categories Yet</h3>
            <p className="text-slate-500">Administrators haven't added any active quiz categories yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};
export default StudentDashboard;

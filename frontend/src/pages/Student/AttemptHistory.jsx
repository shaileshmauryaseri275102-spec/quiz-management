import React, { useEffect, useState } from 'react';
import api from '../../lib/axios';
import { Trophy, CheckCircle2, XCircle, Clock, CalendarDays } from 'lucide-react';

const AttemptHistory = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      const res = await api.get('/student/history');
      setHistory(res.data);
    };
    fetchHistory();
  }, []);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-slate-800 mb-3 flex items-center gap-3">
            <Trophy className="text-amber-500" size={36} />
            Performance History
          </h1>
          <p className="text-lg text-slate-500 font-medium">Review your past scores and evaluate your academic growth over time.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {history.slice().reverse().map(att => {
          const percentage = Math.max(0, Math.round((att.score / att.totalQuestions) * 100)) || 0;
          const isPassed = percentage >= 50;
          
          return (
            <div key={att._id} className="group relative bg-white p-7 rounded-3xl shadow-sm border border-slate-100 flex flex-col hover:shadow-xl hover:border-indigo-100 hover:-translate-y-1 transition-all duration-300 overflow-hidden">
              
              {/* Background Accent */}
              <div className={`absolute top-0 left-0 w-full h-1.5 ${isPassed ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>

              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-800 line-clamp-1 mb-1" title={att.categoryId?.title}>{att.categoryId?.title || 'General Test'}</h2>
                  <div className="flex items-center gap-1.5 text-slate-400 text-xs font-semibold">
                    <CalendarDays size={14} />
                    {new Date(att.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    <span className="mx-1">•</span>
                    <Clock size={14} />
                    {new Date(att.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
                
                {isPassed ? (
                  <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={18} />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
                    <XCircle size={18} />
                  </div>
                )}
              </div>
              
              <div className="mt-auto bg-slate-50 rounded-2xl p-4 flex items-center justify-between border border-slate-100 group-hover:bg-indigo-50/30 transition-colors">
                <div>
                  <div className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-0.5">Absolute Score</div>
                  <div className="text-3xl font-black text-slate-800">
                    {att.score} <span className="text-base text-slate-400 font-bold">/ {att.totalQuestions}</span>
                  </div>
                </div>
                
                <div className={`flex flex-col items-end`}>
                  <div className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-0.5">Accuracy</div>
                  <div className={`px-3 py-1 rounded-xl text-lg font-black ${isPassed ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                    {percentage}%
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {history.length === 0 && (
          <div className="col-span-full py-20 text-center bg-white border border-slate-200 border-dashed rounded-3xl">
            <Trophy size={64} className="mx-auto text-slate-200 mb-4" />
            <h3 className="text-2xl font-bold text-slate-800 mb-2">No History Yet</h3>
            <p className="text-slate-500 text-lg">You haven't attempted any quizzes. Start a quiz to see your performance metrics here!</p>
          </div>
        )}
      </div>
    </div>
  );
};
export default AttemptHistory;

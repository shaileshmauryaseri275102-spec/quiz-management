import React, { useEffect, useState } from 'react';
import api from '../../lib/axios';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Trash2, Plus } from 'lucide-react';

const ManageQuestions = () => {
  const { categoryId } = useParams();
  const [questions, setQuestions] = useState([]);
  
  // Form state
  const [questionText, setQuestionText] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState(0);

  const fetchQuestions = async () => {
    const res = await api.get(`/admin/categories/${categoryId}/questions`);
    setQuestions(res.data);
  };

  useEffect(() => { fetchQuestions(); }, [categoryId]);

  const handleOptionChange = (idx, value) => {
    const newOptions = [...options];
    newOptions[idx] = value;
    setOptions(newOptions);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post(`/admin/categories/${categoryId}/questions`, {
      questionText,
      options,
      correctAnswer: parseInt(correctAnswer)
    });
    setQuestionText('');
    setOptions(['', '', '', '']);
    setCorrectAnswer(0);
    fetchQuestions();
  };

  const handleDelete = async (id) => {
    if(!window.confirm('Delete question?')) return;
    await api.delete(`/admin/questions/${id}`);
    fetchQuestions();
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <Link to="/admin/categories" className="p-2 bg-white rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600"><ArrowLeft size={20}/></Link>
        <h1 className="text-3xl font-bold text-slate-800">Manage Questions</h1>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-slate-800">Add Question</h2>
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Question Text</label>
            <input required value={questionText} onChange={e=>setQuestionText(e.target.value)} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {options.map((opt, idx) => (
              <div key={idx}>
                <label className="block text-sm font-medium text-slate-700 mb-1">Option {idx + 1}</label>
                <div className="flex gap-2 items-center">
                  <input type="radio" name="correctAnswer" checked={correctAnswer === idx} onChange={() => setCorrectAnswer(idx)} />
                  <input required value={opt} onChange={e=>handleOptionChange(idx, e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder={`Option ${idx + 1}`} />
                </div>
              </div>
            ))}
          </div>
          <div className="text-sm text-slate-500 mb-2">Select the radio button next to the correct option.</div>
          <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition flex items-center gap-2">
            <Plus size={18}/> Add Question
          </button>
        </form>
      </div>

      <div className="space-y-4">
        {questions.map((q, i) => (
          <div key={q._id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex gap-4">
            <div className="bg-slate-100 text-slate-600 w-10 h-10 rounded-full flex items-center justify-center font-bold">{i+1}</div>
            <div className="flex-1">
              <h3 className="font-semibold text-slate-800 mb-3">{q.questionText}</h3>
              <div className="grid grid-cols-2 gap-2">
                {q.options.map((opt, idx) => (
                  <div key={idx} className={`p-2 rounded-lg border ${idx === q.correctAnswer ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-medium' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
                    {String.fromCharCode(65 + idx)}. {opt}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <button onClick={() => handleDelete(q._id)} className="text-red-500 hover:text-red-700 p-2 rounded-md hover:bg-red-50"><Trash2 size={20}/></button>
            </div>
          </div>
        ))}
        {questions.length === 0 && <div className="text-center p-8 text-slate-500">No questions added yet.</div>}
      </div>
    </div>
  );
};
export default ManageQuestions;

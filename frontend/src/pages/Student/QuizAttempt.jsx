import React, { useEffect, useState } from 'react';
import api from '../../lib/axios';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, AlertCircle, Settings } from 'lucide-react';

const QuizAttempt = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const [allQuestions, setAllQuestions] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0); 
  const [loading, setLoading] = useState(true);
  
  // Configuration State
  const [isConfiguring, setIsConfiguring] = useState(true);
  const [questionCount, setQuestionCount] = useState(10);
  
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await api.get(`/student/categories/${categoryId}/questions`);
        setAllQuestions(res.data);
        const defaultCount = Math.min(res.data.length, 10);
        setQuestionCount(defaultCount);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [categoryId]);

  useEffect(() => {
    if (isConfiguring || questions.length === 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if(prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isConfiguring, questions]);

  const startQuiz = () => {
    const count = Math.min(questionCount, allQuestions.length, 50);
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, count);
    
    setQuestions(selected);
    setTimeLeft(count * 60); // 1 minute per question
    setIsConfiguring(false);
  };

  const handleOptionSelect = (questionId, optionIdx) => {
    setAnswers(prev => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleSubmit = async () => {
    const formattedAnswers = questions.map(q => ({
      questionId: q._id,
      selectedOption: answers[q._id] !== undefined ? answers[q._id] : -1
    }));
    try {
      await api.post('/student/attempt', { categoryId, answers: formattedAnswers });
      navigate('/history');
    } catch (err) { console.error(err); }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (loading) return <div className="text-center mt-12 text-slate-500">Loading Configuration...</div>;
  if (!allQuestions.length) return <div className="p-8 text-center bg-white rounded-2xl shadow-sm">No questions found for this category.</div>;

  if (isConfiguring) {
    return (
      <div className="max-w-2xl mx-auto bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-100">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl"><Settings size={32} /></div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-800">Configure Your Exam</h1>
            <p className="text-slate-500 mt-1">Customize your testing parameters before starting.</p>
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <label className="block text-lg font-bold text-slate-700 mb-2">Number of Questions</label>
            <p className="text-sm text-slate-500 mb-4">Choose how many questions to attempt. Maximum available is {allQuestions.length} (Capped at 50).</p>
            
            <div className="flex items-center gap-6">
              <input 
                type="range" 
                min="1" 
                max={Math.min(allQuestions.length, 50)} 
                value={questionCount} 
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <span className="text-3xl font-black text-indigo-600 w-16 text-center bg-indigo-50 py-2 rounded-xl border border-indigo-100">{questionCount}</span>
            </div>
          </div>

          <div className="bg-amber-50 p-5 rounded-2xl border border-amber-200 flex gap-4 items-start">
            <AlertCircle className="text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-amber-900 mb-1">Negative Marking is Active</h3>
              <ul className="text-sm text-amber-800 space-y-1 list-disc list-inside">
                <li>Correct Answer: <strong>+1 point</strong></li>
                <li>Incorrect Answer: <strong>-0.5 points</strong></li>
                <li>Unattempted: <strong>0 points</strong></li>
              </ul>
              <p className="mt-2 text-sm text-amber-700 font-medium">You will have exactly {questionCount} minute{questionCount>1?'s':''} to finish.</p>
            </div>
          </div>

          <button 
            onClick={startQuiz}
            className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-indigo-700 hover:shadow-indigo-200 hover:-translate-y-0.5 transition-all outline-none"
          >
            Start Exam
          </button>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentIdx];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-6 sticky top-4 z-10 transition-all">
        <div className="text-slate-600 font-bold">
          <span className="text-indigo-600">Q{currentIdx + 1}</span> / {questions.length}
        </div>
        <div className={`flex items-center gap-2 font-bold px-4 py-2 rounded-xl transition-colors ${timeLeft < 60 ? 'bg-red-50 text-red-600 animate-pulse' : 'bg-indigo-50 text-indigo-600'}`}>
          <Clock size={20}/> {formatTime(timeLeft)}
        </div>
      </div>

      <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-slate-100 mb-6">
        <h2 className="text-2xl font-semibold text-slate-800 mb-8 leading-relaxed">
          {currentQ.questionText}
        </h2>
        <div className="space-y-4">
          {currentQ.options.map((opt, idx) => {
            const isSelected = answers[currentQ._id] === idx;
            return (
              <label key={idx} className={`flex items-center gap-4 p-5 rounded-2xl cursor-pointer transition-all border-2 ${isSelected ? 'border-indigo-500 bg-indigo-50/50 shadow-sm' : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50'}`}>
                <input 
                  type="radio" 
                  name={`question-${currentQ._id}`} 
                  className="w-6 h-6 text-indigo-600 border-gray-300 focus:ring-indigo-500 rounded-full cursor-pointer accent-indigo-600" 
                  checked={isSelected}
                  onChange={() => handleOptionSelect(currentQ._id, idx)}
                />
                <span className={`text-lg ${isSelected ? 'text-indigo-900 font-semibold' : 'text-slate-700 font-medium'}`}>{opt}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between items-center gap-4">
        <button 
          disabled={currentIdx === 0} 
          onClick={() => setCurrentIdx(prev => prev - 1)}
          className="px-8 py-4 rounded-2xl font-bold text-slate-600 bg-white border-2 border-slate-200 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          Previous
        </button>

        {currentIdx === questions.length - 1 ? (
          <button 
            onClick={handleSubmit}
            className="flex-1 sm:flex-none px-12 py-4 rounded-2xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-xl shadow-emerald-200 hover:-translate-y-0.5 transition-all"
          >
            Submit Quiz
          </button>
        ) : (
          <button 
            onClick={() => setCurrentIdx(prev => prev + 1)}
            className="flex-1 sm:flex-none px-12 py-4 rounded-2xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-200 hover:-translate-y-0.5 transition-all"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
};
export default QuizAttempt;

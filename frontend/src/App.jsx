import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import AdminLogin from './pages/Auth/AdminLogin';
import AdminLayout from './components/layouts/AdminLayout';
import StudentLayout from './components/layouts/StudentLayout';

// Student Pages
import StudentDashboard from './pages/Student/StudentDashboard';
import QuizAttempt from './pages/Student/QuizAttempt';
import AttemptHistory from './pages/Student/AttemptHistory';
import StudentProfile from './pages/Student/StudentProfile';

// Admin Pages
import AdminDashboard from './pages/Admin/AdminDashboard';
import ManageCategories from './pages/Admin/ManageCategories';
import ManageQuestions from './pages/Admin/ManageQuestions';
import ManageStudents from './pages/Admin/ManageStudents';
import AdminReports from './pages/Admin/AdminReports';

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  }
  return children;
};

const AppRoutes = () => {
  const { user } = useContext(AuthContext);
  return (
    <Routes>
      <Route path="/" element={<Navigate to={user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/login'} replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/register" element={<Register />} />
      
      {/* Student Routes */}
      <Route path="/" element={<ProtectedRoute allowedRole="student"><StudentLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="category/:categoryId/quiz" element={<QuizAttempt />} />
        <Route path="history" element={<AttemptHistory />} />
        <Route path="profile" element={<StudentProfile />} />
      </Route>
      
      {/* Admin Routes */}
      <Route path="/admin" element={<ProtectedRoute allowedRole="admin"><AdminLayout /></ProtectedRoute>}>
        <Route path="" element={<AdminDashboard />} />
        <Route path="categories" element={<ManageCategories />} />
        <Route path="categories/:categoryId/questions" element={<ManageQuestions />} />
        <Route path="students" element={<ManageStudents />} />
        <Route path="reports" element={<AdminReports />} />
      </Route>
    </Routes>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;

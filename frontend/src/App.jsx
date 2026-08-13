import React, { useState, useContext } from 'react';
import { AuthProvider, AuthContext } from './context/AuthContext';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import Dashboard from './components/Dashboard';
import { Egg } from 'lucide-react';

const AppContent = () => {
  const { user, loading } = useContext(AuthContext);
  const [view, setView] = useState('login'); // 'login' or 'register'

  // Loading animation screen
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 bg-emerald-100 rounded-full blur-xl animate-pulse-ring scale-150"></div>
          <div className="relative w-16 h-16 rounded-full bg-white shadow-lg border border-slate-100 flex items-center justify-center text-3xl animate-float">
            🥚
          </div>
        </div>
        <h3 className="mt-6 font-extrabold text-slate-700 text-lg">
          AgriMind লোড হচ্ছে...
        </h3>
        <span className="text-xs font-semibold text-slate-400 mt-1 uppercase tracking-wider">
          Loading AgriMind System
        </span>
      </div>
    );
  }

  // Authenticated state
  if (user) {
    return <Dashboard />;
  }

  // Unauthenticated state navigation
  return view === 'login' ? (
    <LoginPage onNavigateToRegister={() => setView('register')} />
  ) : (
    <RegisterPage onNavigateToLogin={() => setView('login')} />
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;

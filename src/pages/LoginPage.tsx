import React, { useState } from 'react';
import { User, ViewType } from '../types';
import { Lock, Mail, ChevronRight } from 'lucide-react';

interface LoginPageProps {
  onLogin: (user: User) => void;
  setCurrentView: (view: ViewType) => void;
}

export default function LoginPage({ onLogin, setCurrentView }: LoginPageProps) {
  const [role, setRole] = useState<'admin' | 'user'>('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    const user: User = {
      id: Date.now().toString(),
      name: role === 'admin' ? 'Admin User' : 'Standard User',
      role,
      email
    };
    
    onLogin(user);
    setCurrentView('dashboard');
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8 text-center bg-slate-900 border-b border-slate-800">
          <div className="w-20 h-20 mx-auto rounded-full border-4 border-yellow-500 bg-blue-900 flex items-center justify-center mb-4 shadow-lg overflow-hidden">
            <img src="https://upload.wikimedia.org/wikipedia/en/2/27/Capiz_State_University_logo.png" alt="CAPSU Logo" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">Capiz State University</h2>
          <p className="text-slate-400 mt-1 text-sm">Smart Scheduling System</p>
        </div>
        
        <div className="p-8">
          <div className="flex space-x-2 mb-6">
            <button 
              type="button"
              onClick={() => setRole('admin')}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${role === 'admin' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-50 text-slate-500 border border-slate-200 hover:bg-slate-100'}`}
            >
              Admin Login
            </button>
            <button 
              type="button"
              onClick={() => setRole('user')}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${role === 'user' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-50 text-slate-500 border border-slate-200 hover:bg-slate-100'}`}
            >
              User Login
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400" />
                </div>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                  placeholder={role === 'admin' ? 'admin@capsu.edu.ph' : 'user@capsu.edu.ph'}
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="pt-2">
              <button 
                type="submit"
                className="w-full flex items-center justify-center space-x-2 bg-[#0088CC] hover:bg-[#006699] text-white py-2.5 rounded-lg text-sm font-semibold transition-colors"
              >
                <span>Sign In as {role === 'admin' ? 'Administrator' : 'Read-Only User'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

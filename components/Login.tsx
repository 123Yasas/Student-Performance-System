
import React, { useState } from 'react';
import { User } from '../types';

interface LoginProps {
  users: User[];
  onLogin: (userId: string) => void;
}

const Login: React.FC<LoginProps> = ({ users, onLogin }) => {
  const [selectedUserId, setSelectedUserId] = useState<string>(users[0]?.id || '');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find(u => u.id === selectedUserId);
    
    if (user && user.password === password) {
      setError('');
      onLogin(selectedUserId);
    } else {
      setError('Invalid password. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4 font-sans">
      <div className="w-full max-w-md bg-slate-800 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-10 border border-slate-700/50 animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-10">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/20 rotate-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0014 2.118m-9.99 5.08c.05.03.1.057.152.081M12.108 4.535l.006.013a10.04 10.04 0 011.062 1.638" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight mb-2">Login</h1>
          <p className="text-slate-400 font-medium">Performance Analysis System</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-8">
          <div className="space-y-2">
            <label htmlFor="user-select" className="block text-xs font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">
              Select Role
            </label>
            <div className="relative">
              <select
                id="user-select"
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
                className="bg-slate-700/30 border border-slate-600/50 text-white text-base rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent block w-full p-4 outline-none transition-all appearance-none cursor-pointer hover:bg-slate-700/50"
              >
                {users.map((user) => (
                  <option key={user.id} value={user.id} className="bg-slate-800">
                    {user.name} ({user.role})
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="password-input" className="block text-xs font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">
              Password
            </label>
            <input
              type="password"
              id="password-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="bg-slate-700/30 border border-slate-600/50 text-white text-base rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent block w-full p-4 outline-none transition-all placeholder-slate-600"
              required
            />
          </div>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm font-semibold text-center animate-in shake duration-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 focus:ring-4 focus:outline-none focus:ring-blue-500/50 font-black rounded-2xl text-lg px-6 py-4 text-center transition-all shadow-xl shadow-blue-900/40 active:scale-[0.97] mt-4"
          >
            Login
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-slate-700/30 text-center">
          <p className="text-[10px] text-slate-600 uppercase tracking-[0.3em] font-bold">
            &copy; 2024 Leaderboard Management
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

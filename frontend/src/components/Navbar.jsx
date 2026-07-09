import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, Calendar, User, ShieldAlert, Award } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800 shadow-lg px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand logo */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr from-violet-500 to-fuchsia-500 shadow-md shadow-violet-500/10">
            <Calendar className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Smart Campus <span className="gradient-text">Scheduler</span>
          </span>
        </div>

        {/* User profile & Actions */}
        {user && (
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 border border-slate-700 text-violet-400">
                <User className="h-4 w-4" />
              </div>
              <div className="hidden sm:flex flex-col text-left">
                <span className="text-sm font-medium text-slate-200">{user.email}</span>
                <div className="flex items-center gap-1 mt-0.5">
                  {user.role === 'ORGANIZER' ? (
                    <span className="inline-flex items-center gap-1 rounded bg-violet-500/10 px-1.5 py-0.5 text-[10px] font-bold text-violet-400 border border-violet-500/20">
                      <Award className="h-3 w-3" />
                      Organizer
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded bg-cyan-500/10 px-1.5 py-0.5 text-[10px] font-bold text-cyan-400 border border-cyan-500/20">
                      <ShieldAlert className="h-3 w-3" />
                      Attendee
                    </span>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={logout}
              className="flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 transition-all"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

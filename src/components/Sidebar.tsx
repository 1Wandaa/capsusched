import { useState } from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, CalendarDays, FileText, Settings, Users, Building, ChevronDown, ChevronRight, CheckSquare, ListPlus, LogOut } from 'lucide-react';
import { ViewType, User } from '../types';

interface SidebarProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  onLogout?: () => void;
  currentUser?: User | null;
}

export default function Sidebar({ currentView, setCurrentView, onLogout, currentUser }: SidebarProps) {
  const [isManageDataOpen, setIsManageDataOpen] = useState(true);

  const isAdmin = currentUser?.role === 'admin';

  const NavItem = ({ id, label, icon: Icon, disabled = false }: { id: string, label: string, icon?: any, disabled?: boolean }) => {
    const isActive = currentView === id;
    return (
      <li>
        <button
          onClick={() => !disabled && setCurrentView(id as ViewType)}
          disabled={disabled}
          className={`w-full relative flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors duration-200 ${
            isActive 
              ? 'bg-indigo-600/10 text-indigo-400 font-medium' 
              : disabled ? 'text-slate-500 opacity-50 cursor-not-allowed' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          {Icon && <Icon className="w-5 h-5" />}
          <span className={!Icon ? "text-sm" : ""}>{label}</span>
          {isActive && (
            <motion.div
              layoutId="active-indicator"
              className="absolute left-0 w-1 h-8 bg-indigo-500 rounded-r-full"
              style={{ marginLeft: 0 }}
            />
          )}
        </button>
      </li>
    );
  };

  return (
    <aside className="w-64 bg-slate-900 h-screen flex flex-col text-slate-300 font-sans border-r border-slate-800 print:hidden">
      <div className="p-6 flex flex-col items-center justify-center border-b border-slate-800 pb-8">
        <div className="w-20 h-20 rounded-full border-4 border-yellow-500 flex items-center justify-center bg-blue-900 text-white font-bold text-xs mb-3 shadow-lg overflow-hidden">
          <img src="https://upload.wikimedia.org/wikipedia/en/2/27/Capiz_State_University_logo.png" alt="CAPSU Logo" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        <ul className="space-y-1.5">
          <NavItem id="dashboard" label="Dashboard" icon={LayoutDashboard} />
          
          <li>
            <button
              onClick={() => setIsManageDataOpen(!isManageDataOpen)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors duration-200 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5" />
                <span>Manage Data</span>
              </div>
              {isManageDataOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
            
            {isManageDataOpen && (
              <ul className="pl-9 pr-2 space-y-1 mt-1">
                <NavItem id="faculty" label="Faculty Profiles" disabled={!isAdmin} />
                <NavItem id="rooms" label="Room List" disabled={!isAdmin} />
                <NavItem id="subjects" label="Subject Management" disabled={!isAdmin} />
                <NavItem id="users" label="User Management" disabled={!isAdmin} />
              </ul>
            )}
          </li>

          <NavItem id="scheduler" label="Schedule" icon={CalendarDays} disabled={!isAdmin} />
          <NavItem id="reports" label="Faculty Workload" icon={CheckSquare} />
          <NavItem id="reports" label="Room Utilization" icon={Building} />
          <NavItem id="settings" label="Settings" icon={Settings} />
        </ul>

        <div className="pt-8">
          <button onClick={onLogout} className="w-full relative flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors duration-200 text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer">
            <LogOut className="w-5 h-5" />
            <span>Log Out</span>
          </button>
        </div>
      </nav>

      {currentUser && (
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center space-x-3 px-2 py-2">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-sm font-medium text-white uppercase">
              {currentUser.name.substring(0, 2)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate px-1 -ml-1">{currentUser.name}</p>
              <p className="text-xs text-slate-500 truncate px-1 -ml-1">{currentUser.email}</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

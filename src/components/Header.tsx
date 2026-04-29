import { Search, Bell, HelpCircle } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  currentUser?: User | null;
}

export default function Header({ currentUser }: HeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 z-10 sticky top-0 print:hidden">
      <div className="flex items-center w-96 relative">
        <Search className="w-4 h-4 text-gray-400 absolute left-3" />
        <input 
          type="text" 
          placeholder="Search faculty, rooms, or courses..." 
          className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-sans"
        />
        <div className="absolute right-3 flex items-center text-xs text-gray-400 font-mono">
          <kbd className="bg-white px-1.5 py-0.5 rounded border border-gray-200 shadow-sm">⌘</kbd>
          <span className="mx-0.5">+</span>
          <kbd className="bg-white px-1.5 py-0.5 rounded border border-gray-200 shadow-sm">K</kbd>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button onClick={() => alert('Notifications')} className="text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-full hover:bg-gray-100 relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>
        <button onClick={() => alert('Help center')} className="text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-full hover:bg-gray-100">
          <HelpCircle className="w-5 h-5" />
        </button>
        <div className="h-6 w-px bg-gray-200 mx-2"></div>
        <div className="flex items-center space-x-2">
          {currentUser && <span className="text-sm font-medium text-gray-700 px-1 rounded">{currentUser.role === 'admin' ? 'Administrator' : 'Read-Only User'}</span>}
          <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full">Fall 2026</span>
        </div>
      </div>
    </header>
  );
}

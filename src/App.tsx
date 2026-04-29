import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Scheduler from './pages/Scheduler';
import IsoReports from './pages/IsoReports';
import LoginPage from './pages/LoginPage';
import ManageFaculty from './pages/ManageFaculty';
import ManageRooms from './pages/ManageRooms';
import ManageSubjects from './pages/ManageSubjects';
import ManageUsers from './pages/ManageUsers';
import { ViewType, User, Room, Faculty, Subject, Block } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('login');
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const [blocks, setBlocks] = useState<Block[]>([
    { id: 1, title: 'CS 101 - Intro to Programming', faculty: 'Dr. Alan Mathison', room: 'Turing Hall', day: 'Monday', start: 'm1', duration: 1, color: 'bg-blue-100 border-blue-200 text-blue-800' },
    { id: 2, title: 'BIO 202 - Thesis I', faculty: 'Prof. Olga Llanera', room: 'Lab A', day: 'Tuesday', start: 'a1', duration: 1, color: 'bg-emerald-100 border-emerald-200 text-emerald-800' },
    { id: 3, title: 'ENG 304 - Modern Lit', faculty: 'Prof. V. Woolf', room: 'Room 402', day: 'Wednesday', start: 'm2', duration: 1, color: 'bg-amber-100 border-amber-200 text-amber-800' },
    { id: 4, title: 'PHY 101 - Mechanics', faculty: 'Dr. I. Newton', room: 'Bohr Theater', day: 'Thursday', start: 'md', duration: 1, color: 'bg-purple-100 border-purple-200 text-purple-800' },
  ]);

  const [rooms, setRooms] = useState<Room[]>([
    { id: 'RM-001', name: 'Turing Hall', type: 'Lecture', capacity: 50, building: 'Main' },
    { id: 'RM-002', name: 'Lab A', type: 'Laboratory', capacity: 30, building: 'Science Bldg' },
    { id: 'RM-003', name: 'Room 402', type: 'Lecture', capacity: 40, building: 'Main' },
    { id: 'RM-004', name: 'Bohr Theater', type: 'Seminar', capacity: 100, building: 'Science Bldg' },
  ]);

  const [faculty, setFaculty] = useState<Faculty[]>([
    { id: 'P001', name: 'Dr. Alan Mathison', department: 'Computer Science', maxHours: 12, status: 'Active', subjects: ['CS101'] },
    { id: 'P002', name: 'Prof. Olga Llanera', department: 'Biology', maxHours: 12, status: 'Active', subjects: ['BIO202'] },
    { id: 'P003', name: 'Prof. V. Woolf', department: 'English', maxHours: 10, status: 'Active', subjects: ['ENG304'] },
    { id: 'P004', name: 'Dr. I. Newton', department: 'Physics', maxHours: 12, status: 'Active', subjects: ['PHY101'] },
  ]);

  const [subjects, setSubjects] = useState<Subject[]>([
    { id: 'CS101', name: 'Intro to Programming', units: 3, type: 'Lecture/Lab', department: 'Computer Science' },
    { id: 'BIO202', name: 'Thesis I', units: 3, type: 'Laboratory', department: 'Biology' },
    { id: 'ENG304', name: 'Modern Lit', units: 3, type: 'Lecture', department: 'English' },
    { id: 'PHY101', name: 'Mechanics', units: 3, type: 'Lecture', department: 'Physics' },
  ]);

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('login');
  };

  if (currentView === 'login' || !currentUser) {
    return <LoginPage onLogin={setCurrentUser} setCurrentView={setCurrentView} />;
  }

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden print:h-auto print:bg-white">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} onLogout={handleLogout} currentUser={currentUser} />
      <div className="flex-1 flex flex-col relative overflow-hidden print:overflow-visible">
        <Header currentUser={currentUser} />
        <main className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col transition-all duration-300 print:overflow-visible print:p-0">
          {currentView === 'dashboard' && <Dashboard setCurrentView={setCurrentView} rooms={rooms} faculty={faculty} blocks={blocks} />}
          {currentView === 'scheduler' && <Scheduler blocks={blocks} setBlocks={setBlocks} currentUser={currentUser} />}
          {currentView === 'reports' && <IsoReports />}
          {currentView === 'rooms' && <ManageRooms rooms={rooms} setRooms={setRooms} currentUser={currentUser} />}
          {currentView === 'faculty' && <ManageFaculty faculty={faculty} setFaculty={setFaculty} subjects={subjects} currentUser={currentUser} />}
          {currentView === 'subjects' && <ManageSubjects subjects={subjects} setSubjects={setSubjects} faculty={faculty} setFaculty={setFaculty} currentUser={currentUser} />}
          {currentView === 'users' && <ManageUsers />}
          {['conflicts', 'settings'].includes(currentView) && (
            <div className="flex flex-col items-center justify-center h-[60vh] text-slate-500">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4 border border-slate-200">
                <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2 capitalize">{currentView} Module</h2>
              <p className="text-sm">This module is under development and is not yet available in the prototype.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

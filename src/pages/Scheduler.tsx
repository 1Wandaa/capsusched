import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Plus, ChevronLeft, ChevronRight, Zap, GripVertical, X, UserCog, Printer } from 'lucide-react';
import { Block, User } from '../types';

interface SchedulerProps {
  blocks: Block[];
  setBlocks: (blocks: Block[]) => void;
  currentUser: User;
}

export default function Scheduler({ blocks, setBlocks, currentUser }: SchedulerProps) {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const times = [
    { id: 'm1', label: 'Morning 1', span: '08:00-09:30', val: '8 AM' },
    { id: 'm2', label: 'Morning 2', span: '09:45-11:15', val: '9 AM' },
    { id: 'md', label: 'Midday', span: '11:30-13:00', val: '11 AM' },
    { id: 'a1', label: 'Afternoon 1', span: '13:45-15:15', val: '1 PM' },
    { id: 'a2', label: 'Afternoon 2', span: '15:30-17:00', val: '3 PM' }
  ];
  
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [draggedBlock, setDraggedBlock] = useState<any>(null);
  const [dragOverCell, setDragOverCell] = useState<{day: string, time: string} | null>(null);
  
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  const [newBlock, setNewBlock] = useState({
    title: '', faculty: '', room: '', day: 'Monday', start: 'm1', duration: 1
  });
  const [preferences, setPreferences] = useState({
    faculty: '',
    timePreference: 'Morning',
    roomType: 'Lecture Hall'
  });

  const handleSave = () => {
    if (!newBlock.title) {
      alert('Please enter a class title');
      return;
    }
    const colors = [
      'bg-blue-100 border-blue-200 text-blue-800',
      'bg-emerald-100 border-emerald-200 text-emerald-800',
      'bg-amber-100 border-amber-200 text-amber-800',
      'bg-purple-100 border-purple-200 text-purple-800',
      'bg-rose-100 border-rose-200 text-rose-800'
    ];
    setBlocks([...blocks, {
      ...newBlock,
      id: Date.now(),
      color: colors[Math.floor(Math.random() * colors.length)]
    }]);
    setNewBlock({ title: '', faculty: '', room: '', day: 'Monday', start: 'm1', duration: 1 });
    setIsDrawerOpen(false);
  };

  const handleDragStart = (block: any) => {
    setDraggedBlock(block);
  };

  const handleDragOver = (e: React.DragEvent, day: string, time: string) => {
    e.preventDefault();
    setDragOverCell({day, time});
  };

  const handleDragLeave = () => {
    setDragOverCell(null);
  };

  const handleDrop = (e: React.DragEvent, day: string, timeId: string) => {
    e.preventDefault();
    setDragOverCell(null);
    if (draggedBlock) {
      setBlocks(blocks.map(b => 
        b.id === draggedBlock.id ? { ...b, day, start: timeId } : b
      ));
    }
    setDraggedBlock(null);
  };

  return (
    <div className="flex flex-col h-full w-full print:block">
      {/* Header Actions */}
      <div className="flex items-center justify-between mb-6 print:hidden">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight rounded inline-block">Smart Scheduler</h1>
          <p className="text-sm text-gray-500 mt-1 rounded">Drag and drop or let the engine auto-assign.</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button onClick={() => window.print()} className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition shadow-sm active:scale-95">
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">Print</span>
          </button>
          <button onClick={() => setIsPreferencesOpen(true)} className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition shadow-sm active:scale-95">
            <UserCog className="w-4 h-4" />
            <span>Faculty Preferences</span>
          </button>
          {currentUser.role === 'admin' && (
            <>
              <button onClick={() => setIsDrawerOpen(true)} className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition shadow-sm active:scale-95">
                <Plus className="w-4 h-4" />
                <span>Add Class</span>
              </button>
              <button onClick={() => alert('Running Auto-Scheduler Module with soft constraints...')} className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition shadow-sm active:scale-95">
                <Zap className="w-4 h-4" />
                <span>Auto-Schedule All</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-4 bg-white p-3 rounded-xl shadow-sm border border-gray-100 print:hidden">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <button onClick={() => alert('Previous week')} className="p-1 hover:bg-gray-100 rounded text-gray-500 transition-colors"><ChevronLeft className="w-5 h-5" /></button>
            <span className="text-sm font-semibold w-32 text-center text-gray-900 rounded py-1">Week of Sep 14</span>
            <button onClick={() => alert('Next week')} className="p-1 hover:bg-gray-100 rounded text-gray-500 transition-colors"><ChevronRight className="w-5 h-5" /></button>
          </div>
          <div className="h-4 w-px bg-gray-300"></div>
          <div className="flex space-x-2">
            <span className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700 text-xs font-semibold rounded-md">Computer Science</span>
            <span className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700 text-xs font-semibold rounded-md flex items-center gap-1 group">
              <span>Building A</span> <button onClick={() => alert('Remove filter')} className="text-gray-400 group-hover:text-gray-600">×</button>
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-2.5 top-1.5" />
            <input type="text" placeholder="Filter classes..." className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-md focus:ring-1 focus:ring-indigo-500 font-sans" />
          </div>
          <button onClick={() => alert('Toggle filters panel')} className="p-2 border border-gray-200 rounded-md text-gray-500 hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid container */}
      <div className="flex-1 bg-[#F5F5F5] rounded-xl shadow-sm border border-gray-200 pt-6 px-6 pb-6 overflow-auto print:p-0 print:border-none print:shadow-none print:bg-white print:overflow-visible">
        <div className="flex border border-black text-sm mb-4 bg-white font-serif max-w-6xl mx-auto print:max-w-none">
          {/* CAPSU Logo area */}
          <div className="w-24 border-r border-black flex items-center justify-center p-2">
            <div className="w-16 h-16 rounded-full border-2 border-yellow-500 flex items-center justify-center bg-blue-900 text-white font-bold text-xs">
              CAPSU
            </div>
          </div>
          
          {/* Title */}
          <div className="flex-1 flex flex-col items-center justify-center text-center p-2">
            <h2 className="font-bold text-lg text-gray-900 uppercase tracking-wide">Capiz State University</h2>
            <p className="font-bold text-base uppercase mt-1">Room Utilization Schedule</p>
          </div>
          
          {/* Doc details */}
          <div className="w-64 border-l border-black flex flex-col text-xs font-mono justify-center bg-white p-0">
            <div className="flex border-b border-black items-center py-1.5 px-3">
              <span className="font-semibold text-gray-700 w-20">Doc. Code:</span> <span className="font-bold text-gray-900">CAPSU-F-045</span>
            </div>
            <div className="flex border-b border-black items-center py-1.5 px-3">
               <span className="font-semibold text-gray-700 w-20">Revision No.:</span> <span className="text-gray-900">01</span>
            </div>
            <div className="flex items-center py-1.5 px-3">
               <span className="font-semibold text-gray-700 w-20">Effectivity:</span> <span className="text-gray-900">Sept 2023</span>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto bg-white border border-gray-300 print:max-w-none">
          <table className="w-full border-collapse">
            <thead>
               <tr className="bg-[#4CAF50] text-[#FAFAFA] font-sans">
                  <th className="border border-green-600 p-3 text-left w-36 font-semibold">Time Slot</th>
                  {days.map(day => (
                    <th key={day} className="border border-green-600 p-3 text-center font-semibold">{day}</th>
                  ))}
               </tr>
            </thead>
            <tbody>
               {times.map(t => (
                  <tr key={t.id}>
                     <td className="border border-gray-300 p-3">
                        <div className="font-bold text-gray-800 text-sm whitespace-nowrap">{t.label}</div>
                        <div className="text-xs text-gray-500 font-mono mt-0.5 whitespace-nowrap">{t.span}</div>
                     </td>
                     {days.map(d => {
                        const isDragOver = dragOverCell?.day === d && dragOverCell?.time === t.id;
                        const block = blocks.find(b => b.day === d && b.start === t.id);
                        return (
                          <td 
                            key={`${d}-${t.id}`} 
                            className={`border border-gray-300 p-1.5 align-top h-28 relative transition-colors ${isDragOver && currentUser.role === 'admin' ? 'bg-indigo-50 border-indigo-200 border-2' : 'bg-white'}`}
                            onDragOver={(e) => currentUser.role === 'admin' ? handleDragOver(e, d, t.id) : undefined}
                            onDragLeave={currentUser.role === 'admin' ? handleDragLeave : undefined}
                            onDrop={(e) => currentUser.role === 'admin' ? handleDrop(e, d, t.id) : undefined}
                          >
                            {block && (
                              <div 
                                className={`rounded-md border p-2 shadow-sm ${currentUser.role === 'admin' ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'} w-full h-full flex flex-col justify-between ${block.color}`}
                                draggable={currentUser.role === 'admin'}
                                onDragStart={(e) => currentUser.role === 'admin' ? handleDragStart(block) : e.preventDefault()}
                                onDragEnd={() => currentUser.role === 'admin' ? setDraggedBlock(null) : undefined}
                              >
                                <div>
                                  <div className="flex items-start justify-between">
                                    <h4 className="text-sm font-bold leading-tight line-clamp-2">{block.title}</h4>
                                    {currentUser.role === 'admin' && (
                                      <GripVertical className="w-4 h-4 opacity-40 flex-shrink-0 mt-0.5 cursor-grab" />
                                    )}
                                  </div>
                                  <p className="text-xs font-medium opacity-80 mt-1 line-clamp-1">{block.faculty}</p>
                                </div>
                                
                                <div className="mt-2">
                                  <span className="px-1.5 py-0.5 rounded-sm bg-white/50 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
                                    {block.room}
                                  </span>
                                </div>
                              </div>
                            )}
                          </td>
                        );
                     })}
                  </tr>
               ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-over panel */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
              onClick={() => setIsDrawerOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col border-l border-gray-200"
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-900">Add New Class</h2>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6">
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Class Title</label>
                    <input type="text" placeholder="e.g. CS 101 - Intro to Programming" value={newBlock.title} onChange={e => setNewBlock({...newBlock, title: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Faculty</label>
                    <input type="text" placeholder="e.g. Dr. Alan Mathison" value={newBlock.faculty} onChange={e => setNewBlock({...newBlock, faculty: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Room</label>
                    <input type="text" placeholder="e.g. Turing Hall" value={newBlock.room} onChange={e => setNewBlock({...newBlock, room: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Day</label>
                      <select value={newBlock.day} onChange={e => setNewBlock({...newBlock, day: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all appearance-none bg-white">
                        {days.map(day => <option key={day} value={day}>{day}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Start Time</label>
                      <select value={newBlock.start} onChange={e => setNewBlock({...newBlock, start: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all appearance-none bg-white">
                        {times.map(t => <option key={t.id} value={t.id}>{t.label} ({t.span})</option>)}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-6 border-t border-gray-100 bg-gray-50 flex space-x-3">
                <button onClick={() => setIsDrawerOpen(false)} className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors active:scale-95">Cancel</button>
                <button onClick={handleSave} className="flex-1 px-4 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors active:scale-95 shadow-sm">Save Class</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Preferences Slide-over panel */}
      <AnimatePresence>
        {isPreferencesOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
              onClick={() => setIsPreferencesOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col border-l border-gray-200"
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-900">Faculty Preferences</h2>
                <button
                  onClick={() => setIsPreferencesOpen(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6">
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Faculty Name</label>
                    <input type="text" placeholder="e.g. Dr. Alan Mathison" value={preferences.faculty} onChange={e => setPreferences({...preferences, faculty: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Preferred Time Block</label>
                    <select value={preferences.timePreference} onChange={e => setPreferences({...preferences, timePreference: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all appearance-none bg-white">
                      <option>Morning (8 AM - 12 PM)</option>
                      <option>Afternoon (1 PM - 5 PM)</option>
                      <option>Evening (5 PM - 8 PM)</option>
                      <option>Anytime</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Preferred Room Type</label>
                    <select value={preferences.roomType} onChange={e => setPreferences({...preferences, roomType: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all appearance-none bg-white">
                      <option>Lecture Hall</option>
                      <option>Seminar Room</option>
                      <option>Computer Lab</option>
                      <option>Science Lab</option>
                      <option>Any Room</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="p-6 border-t border-gray-100 bg-gray-50 flex space-x-3">
                <button onClick={() => setIsPreferencesOpen(false)} className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors active:scale-95">Cancel</button>
                {currentUser.role === 'admin' && (
                  <button onClick={() => { setIsPreferencesOpen(false); alert('Preferences saved! Engine will use these as soft constraints.'); setPreferences({faculty:'', timePreference:'Morning', roomType:'Lecture Hall'}); }} className="flex-1 px-4 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors active:scale-95 shadow-sm">Save Preferences</button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

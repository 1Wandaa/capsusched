import { motion } from 'motion/react';
import { ViewType, Room, Faculty, Block } from '../types';

interface DashboardProps {
  setCurrentView: (view: ViewType) => void;
  rooms: Room[];
  faculty: Faculty[];
  blocks: Block[];
}

export default function Dashboard({ setCurrentView, rooms, faculty, blocks }: DashboardProps) {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const times = [
    { id: 'm1', label: 'Morning 1', span: '08:00-09:30' },
    { id: 'm2', label: 'Morning 2', span: '09:45-11:15' },
    { id: 'md', label: 'Midday', span: '11:30-13:00' },
    { id: 'a1', label: 'Afternoon 1', span: '13:45-15:15' },
    { id: 'a2', label: 'Afternoon 2', span: '15:30-17:00' }
  ];

  const getAssignedHours = (personName: string) => {
    const lastName = personName.split(' ').pop()?.toLowerCase() || '';
    const assignedBlocks = blocks.filter(b => b.faculty.toLowerCase().includes(lastName));
    return assignedBlocks.length * 1.5;
  };

  const getRoomClasses = (roomName: string) => {
    const assignedBlocks = blocks.filter(b => b.room.toLowerCase().includes(roomName.toLowerCase()) || roomName.toLowerCase().includes(b.room.toLowerCase()));
    return assignedBlocks.length;
  };

  let under = 0; let opt = 0; let over = 0;
  faculty.forEach(f => {
    const hrs = getAssignedHours(f.name);
    if (hrs < f.maxHours * 0.7) under++;
    else if (hrs > f.maxHours) over++;
    else opt++;
  });
  const maxFact = Math.max(under, opt, over, 1);
  const underPct = Math.round((under / maxFact) * 100);
  const optPct = Math.round((opt / maxFact) * 100);
  const overPct = Math.round((over / maxFact) * 100);

  const totalRoomSlotsAvailable = rooms.length * days.length * times.length;
  const roomEffPct = totalRoomSlotsAvailable > 0 ? Math.round((blocks.length / totalRoomSlotsAvailable) * 100) : 0;


  return (
    <div className="flex flex-col xl:flex-row gap-6 w-full h-full pb-20">
      
      {/* Left Column (Main content) */}
      <div className="flex-1 flex flex-col gap-6 min-w-0">
        
        {/* Managed Data Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Faculty Profiles */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col border border-gray-200">
            <div className="p-4 flex items-center justify-between border-b border-gray-100 bg-slate-50 relative overflow-hidden">
              <h2 className="text-lg font-bold text-slate-800 relative z-10">Managed Data - Faculty Profiles</h2>
              <button 
                onClick={() => setCurrentView('faculty')}
                className="bg-[#0088CC] hover:bg-[#006699] text-white px-4 py-1.5 rounded-full text-sm font-medium transition-colors relative z-10">
                Manage Faculty
              </button>
            </div>
            <div className="p-4 overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Faculty ID</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Full Name</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Department</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Load (Hrs)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {faculty.slice(0, 3).map((person) => {
                    const assignedHours = getAssignedHours(person.name);
                    return (
                    <tr key={person.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 text-gray-600 font-mono text-xs whitespace-nowrap">{person.id}</td>
                      <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">{person.name}</td>
                      <td className="px-4 py-3 text-gray-600 truncate max-w-[120px]" title={person.department}>{person.department}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                           <span className={`font-semibold ${assignedHours > person.maxHours ? 'text-red-600' : 'text-gray-700'}`}>{assignedHours}</span>
                           <span className="text-gray-400 text-xs">/ {person.maxHours}</span>
                        </div>
                      </td>
                    </tr>
                  )})}
                  {faculty.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-gray-500">No faculty found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Room List */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col border border-gray-200">
            <div className="p-4 flex items-center justify-between border-b border-gray-100 bg-slate-50">
              <h2 className="text-lg font-bold text-slate-800">Managed Data - Room List</h2>
              <button 
                onClick={() => setCurrentView('rooms')}
                className="bg-[#0088CC] hover:bg-[#006699] text-white px-4 py-1.5 rounded-full text-sm font-medium transition-colors">
                Manage Rooms
              </button>
            </div>
            <div className="p-4 overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Room ID</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Name</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Capacity</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Scheduled</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {rooms.slice(0, 3).map((room) => {
                    const scheduledClasses = getRoomClasses(room.name);
                    return (
                    <tr key={room.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 text-gray-600 font-mono text-xs whitespace-nowrap">{room.id}</td>
                      <td className="px-4 py-3 font-medium text-gray-900 truncate max-w-[120px]" title={room.name}>{room.name}</td>
                      <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{room.capacity}</td>
                      <td className="px-4 py-3 text-gray-900 font-semibold whitespace-nowrap">{scheduledClasses}</td>
                    </tr>
                  )})}
                  {rooms.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-gray-500">No rooms found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Weekly Room & Faculty Schedule Grid */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex-1 flex flex-col min-h-[500px] print-area print:shadow-none print:border-none">
          <div className="p-4 flex items-center justify-between border-b border-gray-100 bg-slate-50 no-print">
            <h2 className="text-lg font-bold text-slate-800">Weekly Room & Faculty Schedule</h2>
            <div className="flex gap-3">
              <button 
                onClick={() => setCurrentView('scheduler')}
                className="bg-[#0088CC] hover:bg-[#006699] text-white px-5 py-1.5 rounded-full text-sm font-medium transition-colors shadow-sm">
                Go to Scheduler
              </button>
              <button 
                onClick={() => window.print()}
                className="bg-white hover:bg-gray-50 text-gray-700 px-4 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center gap-2 border border-gray-200 shadow-sm outline-none">
                🖨️ Print
              </button>
            </div>
          </div>
          
          <div className="p-6 overflow-auto bg-[#F5F5F5] flex-1 print:bg-white print:p-0 print:overflow-visible">
            <div className="bg-white border border-gray-300 w-full max-w-7xl mx-auto shadow-sm print:max-w-none print:border-none print:shadow-none">
              <div className="flex border-b border-black text-sm">
                {/* CAPSU Logo area */}
                <div className="w-28 border-r border-black flex items-center justify-center p-3 sm:p-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-[3px] border-yellow-500 flex items-center justify-center bg-blue-900 text-white font-bold text-[10px] shadow-inner overflow-hidden">
                    <img src="https://upload.wikimedia.org/wikipedia/en/2/27/Capiz_State_University_logo.png" alt="CAPSU Logo" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  </div>
                </div>
                
                {/* Title */}
                <div className="flex-1 flex flex-col items-center justify-center text-center p-4 font-serif">
                  <h2 className="font-bold text-lg sm:text-xl text-gray-900 uppercase tracking-wider">Capiz State University</h2>
                  <p className="font-bold text-base sm:text-lg uppercase mt-1">Room Schedule Grid</p>
                </div>
                
                {/* Doc details */}
                <div className="w-64 border-l border-black flex flex-col text-xs font-mono justify-center bg-white hidden md:flex">
                  <div className="flex border-b border-black items-center p-2 px-4 h-1/3">
                    <span className="font-semibold text-gray-700 w-24">Doc. Code:</span> <span className="font-bold text-gray-900">CAPSU-F-045</span>
                  </div>
                  <div className="flex border-b border-black items-center p-2 px-4 h-1/3">
                     <span className="font-semibold text-gray-700 w-24">Revision No.:</span> <span className="text-gray-900">01</span>
                  </div>
                  <div className="flex items-center p-2 px-4 h-1/3">
                     <span className="font-semibold text-gray-700 w-24">Effectivity:</span> <span className="text-gray-900">Sept 2023</span>
                  </div>
                </div>
              </div>

              <table className="w-full border-collapse">
                <thead>
                   <tr className="bg-[#4CAF50] text-white">
                      <th className="border border-green-600 p-3 text-left w-36 font-semibold tracking-wide">Time Slot</th>
                      {days.map(day => (
                        <th key={day} className="border border-green-600 p-3 text-center font-semibold tracking-wide">{day}</th>
                      ))}
                   </tr>
                </thead>
                <tbody>
                   {times.map(t => (
                      <tr key={t.id}>
                         <td className="border border-gray-300 p-3 bg-gray-50/50 hover:bg-gray-100 transition-colors">
                            <div className="font-bold text-gray-800 text-sm whitespace-nowrap">{t.label}</div>
                            <div className="text-xs text-gray-500 font-mono mt-1 whitespace-nowrap">{t.span}</div>
                         </td>
                         {days.map(d => {
                            const dayBlocks = blocks.filter(b => b.day === d && b.start === t.id);
                            return (
                               <td key={`${d}-${t.id}`} className="border border-gray-300 p-2 h-20 bg-white hover:bg-slate-50 transition-colors align-top">
                                 {dayBlocks.map(block => (
                                    <div key={block.id} className={`${block.color} p-2 rounded border shadow-sm flex flex-col gap-1 h-full min-h-[4rem]`}>
                                       <span className="font-bold text-xs uppercase tracking-tight">{block.title}</span>
                                       <span className="text-[10px] opacity-90 truncate">{block.faculty}</span>
                                       <span className="text-[10px] opacity-90 font-mono bg-white/30 rounded px-1 w-fit mt-auto">{block.room}</span>
                                    </div>
                                 ))}
                               </td>
                            );
                         })}
                      </tr>
                   ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column (Sidebar metrics) */}
      <div className="w-full xl:w-80 flex flex-col gap-6 shrink-0 no-print">
        
        {/* Conflict Alerts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-slate-50">
            <h2 className="text-lg font-bold text-slate-800">Conflict Alerts & Updates</h2>
          </div>
          <div className="p-4 space-y-3">
            <div className="bg-red-50 border-l-[3px] border-red-500 p-3 rounded-r-lg flex flex-col gap-1 shadow-sm">
              <span className="font-bold text-red-700 text-xs uppercase tracking-wider">Conflict</span>
              <span className="text-sm text-red-900 font-medium leading-snug">Section BSCS 3A simultaneous classes.</span>
            </div>
            <div className="bg-orange-50 border-l-[3px] border-orange-400 p-3 rounded-r-lg flex flex-col gap-1 shadow-sm">
              <span className="font-bold text-orange-700 text-xs uppercase tracking-wider">Warning</span>
              <span className="text-sm text-orange-900 font-medium leading-snug">Room NB04 over-assigned.</span>
            </div>
            <div className="bg-blue-50 border-l-[3px] border-blue-500 p-3 rounded-r-lg flex flex-col gap-1 shadow-sm">
              <span className="font-bold text-blue-700 text-xs uppercase tracking-wider">Info</span>
              <span className="text-sm text-blue-900 font-medium leading-snug">All faculty course specializations updated.</span>
            </div>
          </div>
        </div>

        {/* Small Data Cards */}
        <div className="grid grid-cols-2 xl:grid-cols-1 gap-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex flex-col items-center justify-center relative">
            <h3 className="text-xs font-bold text-slate-800 mb-2 whitespace-nowrap tracking-wide uppercase">Faculty Workload</h3>
            <div className="h-16 w-full flex items-end justify-center gap-3 mb-1">
              <div className={`w-6 bg-[#00bcd4] rounded-t-sm shadow-sm transition-all duration-500`} style={{minHeight: '2px', height: `${Math.max(underPct, 5)}%`}} title={`Underload: ${under}`} />
              <div className={`w-6 bg-[#00bcd4] rounded-t-sm shadow-sm transition-all duration-500`} style={{minHeight: '2px', height: `${Math.max(optPct, 5)}%`}} title={`Optimal: ${opt}`} />
              <div className={`w-6 bg-[#FF5252] rounded-t-sm shadow-sm transition-all duration-500`} style={{minHeight: '2px', height: `${Math.max(overPct, 5)}%`}} title={`Overload: ${over}`} />
            </div>
            <div className="flex justify-between w-[120px] text-[10px] text-gray-500 font-medium">
              <span>Under</span>
              <span>Optimal</span>
              <span className={over > 0 ? 'text-red-500' : ''}>Over</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex flex-col items-center justify-center">
             <h3 className="text-xs font-bold text-slate-800 mb-2 whitespace-nowrap tracking-wide uppercase">Room Efficiency</h3>
            <div className="h-16 w-full flex items-center justify-center mb-1">
              <div className="w-16 h-16 rounded-full shadow-inner relative flex items-center justify-center transition-transform hover:scale-105" 
                   style={{ background: `conic-gradient(#00bcd4 0% ${roomEffPct}%, #e5e7eb ${roomEffPct}% 100%)` }}>
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <span className="text-sm font-bold text-slate-800 tracking-tight">{roomEffPct}%</span>
                </div>
              </div>
            </div>
            <div className="flex justify-center gap-2 w-full text-[10px] text-gray-500 font-medium mt-1">
               <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#00bcd4]"></div> Utilized</div>
               <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-gray-200"></div> Idle</div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}

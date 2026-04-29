import React, { useState } from 'react';
import { Printer, Download, Filter } from 'lucide-react';

export default function IsoReports() {
  const [reportType, setReportType] = useState('utilization'); // utilization, workload, schedule

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">ISO Reports</h1>
          <p className="text-sm text-gray-500 mt-1">Generate ISO 9001:2015 compliant reports for Capiz State University.</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setReportType('utilization')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${reportType === 'utilization' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Room Utilization
            </button>
            <button
              onClick={() => setReportType('workload')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${reportType === 'workload' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Faculty Workload
            </button>
            <button
              onClick={() => setReportType('schedule')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${reportType === 'schedule' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Class Schedule
            </button>
          </div>
          
          <button className="flex items-center space-x-2 px-3 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition shadow-sm" onClick={() => window.print()}>
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">Print</span>
          </button>
          <button className="flex items-center space-x-2 px-3 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition shadow-sm">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export PDF</span>
          </button>
        </div>
      </div>

      {/* ISO Report Document Wrapper */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        
        {/* Document Content - Styled for Print/Screen */}
        <div className="p-8 md:p-12 max-w-4xl mx-auto bg-white min-h-[800px]" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
          
          {/* ISO Header Section */}
          <div className="flex border border-black mb-8 text-sm">
            {/* Logo area */}
            <div className="w-32 border-r border-black flex flex-col items-center justify-center p-2">
              <div className="w-16 h-16 rounded-full border-2 border-yellow-500 flex items-center justify-center bg-blue-900 text-white font-bold text-xs">
                CAPSU
              </div>
            </div>
            
            {/* Institution Info */}
            <div className="flex-1 border-r border-black flex flex-col items-center justify-center text-center p-2 leading-snug">
              <p className="font-semibold uppercase text-xs">Republic of the Philippines</p>
              <h2 className="font-bold text-lg text-blue-900 uppercase tracking-wide mt-1">Capiz State University</h2>
              <p className="font-semibold mt-1">Roxas City Main Campus</p>
              <p className="text-xs">Fuentes Drive, Roxas City, Capiz</p>
            </div>
            
            {/* ISO Details */}
            <div className="w-64 flex flex-col justify-between p-0">
              <div className="flex border-b border-black">
                <div className="w-1/3 p-1 border-r border-black text-xs font-semibold">Document Code</div>
                <div className="w-2/3 p-1 text-xs font-bold font-mono">CAPSU-F-VPAA-032</div>
              </div>
              <div className="flex border-b border-black">
                <div className="w-1/3 p-1 border-r border-black text-xs font-semibold">Revision No.</div>
                <div className="w-2/3 p-1 text-xs font-mono">00</div>
              </div>
              <div className="flex border-b border-black">
                <div className="w-1/3 p-1 border-r border-black text-xs font-semibold">Effective Date</div>
                <div className="w-2/3 p-1 text-xs font-mono">08/15/2026</div>
              </div>
              <div className="flex">
                <div className="w-1/3 p-1 border-r border-black text-xs font-semibold">Page No.</div>
                <div className="w-2/3 p-1 text-xs font-mono">1 of 1</div>
              </div>
            </div>
          </div>

          <div className="text-center mb-6">
            <h3 className="font-bold text-xl uppercase underline tracking-wide">
              {reportType === 'utilization' && 'Room Utilization Report'}
              {reportType === 'workload' && 'Faculty Workload Matrix'}
              {reportType === 'schedule' && 'Master Class Schedule'}
            </h3>
            <p className="mt-2 text-sm italic">Academic Year 2026-2027, First Semester</p>
          </div>

          {/* Conditional Content based on Report Type */}
          {reportType === 'utilization' && (
            <div>
              <div className="grid grid-cols-2 gap-4 text-sm mb-4 font-semibold">
                <div>Department: College of Computer Studies</div>
                <div className="text-right">Prepared By: Admin Office</div>
              </div>
              <table className="w-full border-collapse border border-black text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-black p-2 text-left w-24">Room No.</th>
                    <th className="border border-black p-2 text-left w-32">Type</th>
                    <th className="border border-black p-2 text-center w-24">Capacity</th>
                    <th className="border border-black p-2 text-center">Classes Scheduled</th>
                    <th className="border border-black p-2 text-center w-24">Hrs/Week</th>
                    <th className="border border-black p-2 text-center w-24">Util. Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { room: 'Turing Hall', type: 'Lecture Hall', cap: 120, classes: 18, hrs: 36, rate: '85%' },
                    { room: 'Lab A', type: 'Computer Lab', cap: 40, classes: 24, hrs: 48, rate: '92%' },
                    { room: 'Room 402', type: 'Classroom', cap: 45, classes: 15, hrs: 45, rate: '80%' },
                    { room: 'Room 405', type: 'Classroom', cap: 45, classes: 20, hrs: 50, rate: '95%' },
                    { room: 'Lab B', type: 'Science Lab', cap: 35, classes: 12, hrs: 30, rate: '70%' },
                  ].map((row, i) => (
                    <tr key={i}>
                      <td className="border border-black p-2 font-mono text-xs">{row.room}</td>
                      <td className="border border-black p-2">{row.type}</td>
                      <td className="border border-black p-2 text-center">{row.cap}</td>
                      <td className="border border-black p-2 text-center">{row.classes}</td>
                      <td className="border border-black p-2 text-center font-mono text-xs">{row.hrs}</td>
                      <td className="border border-black p-2 text-center font-bold">{row.rate}</td>
                    </tr>
                  ))}
                  <tr className="font-bold bg-gray-50">
                    <td colSpan={4} className="border border-black p-2 text-right">OVERALL AVERAGES:</td>
                    <td className="border border-black p-2 text-center font-mono text-xs">41.8</td>
                    <td className="border border-black p-2 text-center">84.4%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {reportType === 'workload' && (
            <div>
              <div className="grid grid-cols-2 gap-4 text-sm mb-4 font-semibold">
                <div>College: College of Arts & Sciences</div>
                <div className="text-right">Prepared By: HR Office</div>
              </div>
              <table className="w-full border-collapse border border-black text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-black p-2 text-left">Faculty Name</th>
                    <th className="border border-black p-2 text-center w-24">Status</th>
                    <th className="border border-black p-2 text-center">Reg. Units</th>
                    <th className="border border-black p-2 text-center">Overload</th>
                    <th className="border border-black p-2 text-center">Admin/Prep</th>
                    <th className="border border-black p-2 text-center w-20">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Dr. Alan Mathison', status: 'Regular', reg: 18, over: 3, admin: 0, total: 21 },
                    { name: 'Dr. Rosalind F.', status: 'Regular', reg: 15, over: 0, admin: 3, total: 18 },
                    { name: 'Prof. V. Woolf', status: 'Part-Time', reg: 9, over: 0, admin: 0, total: 9 },
                    { name: 'Dr. John Neumann', status: 'Regular', reg: 18, over: 6, admin: 0, total: 24 },
                  ].map((row, i) => (
                    <tr key={i}>
                      <td className="border border-black p-2 font-medium">{row.name}</td>
                      <td className="border border-black p-2 text-center text-xs">{row.status}</td>
                      <td className="border border-black p-2 text-center">{row.reg}</td>
                      <td className="border border-black p-2 text-center">{row.over}</td>
                      <td className="border border-black p-2 text-center">{row.admin}</td>
                      <td className="border border-black p-2 text-center font-bold">{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {reportType === 'schedule' && (
            <div>
              <div className="grid grid-cols-2 gap-4 text-sm mb-4 font-semibold">
                <div>Program: BS Computer Science</div>
                <div className="text-right">Year Level: 1st Year</div>
              </div>
              <table className="w-full border-collapse border border-black text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-black p-2 text-left w-32">Course Code</th>
                    <th className="border border-black p-2 text-left">Descriptive Title</th>
                    <th className="border border-black p-2 text-center w-32">Schedule</th>
                    <th className="border border-black p-2 text-center w-32">Room</th>
                    <th className="border border-black p-2 text-left w-40">Instructor</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { code: 'CS 101', title: 'Intro to Programming', sched: 'M/W 9:00-11:00 AM', room: 'Turing Hall', prof: 'Dr. Alan Mathison' },
                    { code: 'ENG 304', title: 'Modern Literature', sched: 'T/Th 1:00-2:30 PM', room: 'Room 402', prof: 'Prof. V. Woolf' },
                    { code: 'MATH 101', title: 'Calculus I', sched: 'M/W/F 8:00-9:00 AM', room: 'Room 405', prof: 'Dr. John Neumann' },
                    { code: 'BIO 202', title: 'Cell Biology Lab', sched: 'T 8:00-11:00 AM', room: 'Lab A', prof: 'Dr. Rosalind F.' },
                  ].map((row, i) => (
                    <tr key={i}>
                      <td className="border border-black p-2 font-bold font-mono text-xs">{row.code}</td>
                      <td className="border border-black p-2">{row.title}</td>
                      <td className="border border-black p-2 text-center text-xs font-mono">{row.sched}</td>
                      <td className="border border-black p-2 text-center">{row.room}</td>
                      <td className="border border-black p-2">{row.prof}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Signature Block */}
          <div className="mt-16 grid grid-cols-2 gap-12 text-sm">
            <div className="text-center">
              <div className="border-b border-black pb-1 mb-1 font-bold">DR. JANE DOE</div>
              <div>Department Head</div>
            </div>
            <div className="text-center">
              <div className="border-b border-black pb-1 mb-1 font-bold">DR. JOHN SMITH</div>
              <div>Dean, College of Computer Studies</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

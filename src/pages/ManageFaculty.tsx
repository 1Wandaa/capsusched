import React, { useState } from 'react';
import { Search, Plus, Filter, Edit, Trash2, X } from 'lucide-react';
import { Faculty, Subject, User } from '../types';

interface ManageFacultyProps {
  faculty: Faculty[];
  setFaculty: (faculty: Faculty[]) => void;
  subjects: Subject[];
  currentUser: User;
}

export default function ManageFaculty({ faculty, setFaculty, subjects, currentUser }: ManageFacultyProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDept, setFilterDept] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [editingFaculty, setEditingFaculty] = useState<Faculty | null>(null);
  const [formData, setFormData] = useState<Faculty>({ id: '', name: '', department: 'Computer Science', maxHours: 12, status: 'Active', subjects: [] });

  const handleOpenModal = (person?: Faculty) => {
    if (person) {
      setEditingFaculty(person);
      setFormData(person);
    } else {
      setEditingFaculty(null);
      setFormData({ id: `P00${faculty.length + 1}`, name: '', department: 'Computer Science', maxHours: 12, status: 'Active', subjects: [] });
    }
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setItemToDelete(id);
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      setFaculty(faculty.filter(f => f.id !== itemToDelete));
      setItemToDelete(null);
    }
  };

  const handleToggleSubject = (subjectId: string) => {
    if (formData.subjects.includes(subjectId)) {
      setFormData({ ...formData, subjects: formData.subjects.filter(s => s !== subjectId) });
    } else {
      setFormData({ ...formData, subjects: [...formData.subjects, subjectId] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingFaculty) {
      setFaculty(faculty.map(f => f.id === editingFaculty.id ? formData : f));
    } else {
      setFaculty([...faculty, formData]);
    }
    setIsModalOpen(false);
  };

  const filteredFaculty = faculty.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase()) || f.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterDept === 'All' || f.department === filterDept;
    return matchesSearch && matchesFilter;
  });

  const departments = ['All', ...Array.from(new Set(faculty.map(f => f.department)))];

  return (
    <div className="flex-1 flex flex-col gap-6 max-w-7xl mx-auto w-full relative">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Faculty Profiles</h1>
          <p className="text-slate-500 text-sm mt-1">Manage university faculty members and their teaching loads</p>
        </div>
        {currentUser.role === 'admin' && (
          <button onClick={() => handleOpenModal()} className="bg-[#0088CC] hover:bg-[#006699] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Faculty
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col flex-1">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between gap-4 bg-slate-50">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input 
              type="text" 
              placeholder="Search faculty..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select 
              value={filterDept}
              onChange={(e) => setFilterDept(e.target.value)}
              className="bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            >
              {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
            </select>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 font-semibold">Faculty ID</th>
                <th className="px-6 py-4 font-semibold">Full Name</th>
                <th className="px-6 py-4 font-semibold">Department</th>
                <th className="px-6 py-4 font-semibold text-center">Max Hours</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                {currentUser.role === 'admin' && (
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredFaculty.map((person) => (
                <tr key={person.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-gray-500">{person.id}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {person.name}
                    {person.subjects.length > 0 && (
                      <div className="flex gap-1 mt-1 flex-wrap">
                        {person.subjects.map(s => <span key={s} className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded border border-slate-200">{s}</span>)}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-gray-600">{person.department}</td>
                  <td className="px-6 py-4 text-gray-600 text-center font-medium">{person.maxHours}</td>
                  <td className="px-6 py-4 text-gray-600">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${person.status === 'Active' ? 'bg-green-100 text-green-700' : person.status === 'On Leave' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-700'}`}>
                      {person.status}
                    </span>
                  </td>
                  {currentUser.role === 'admin' && (
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => handleOpenModal(person)} className="text-blue-600 hover:text-blue-800 p-2"><Edit className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(person.id)} className="text-red-600 hover:text-red-800 p-2"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  )}
                </tr>
              ))}
              {filteredFaculty.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500">No faculty found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-slate-50">
              <h2 className="text-lg font-bold text-slate-800">{editingFaculty ? 'Edit Faculty' : 'Add New Faculty'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Faculty ID</label>
                <input required type="text" value={formData.id} onChange={(e) => setFormData({...formData, id: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" disabled={!!editingFaculty} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
                <input required type="text" value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Max Hours</label>
                  <input required type="number" min="1" value={formData.maxHours} onChange={(e) => setFormData({...formData, maxHours: parseInt(e.target.value)})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                  <select required value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="Active">Active</option>
                    <option value="On Leave">On Leave</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Assigned Subjects</label>
                <div className="border border-gray-200 rounded-lg max-h-40 overflow-y-auto bg-gray-50 p-2">
                  {subjects.map(subject => (
                    <label key={subject.id} className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded cursor-pointer transition-colors">
                      <input 
                        type="checkbox" 
                        checked={formData.subjects.includes(subject.id)}
                        onChange={() => handleToggleSubject(subject.id)}
                        className="rounded border-gray-300 text-[#0088CC] focus:ring-[#0088CC] w-4 h-4"
                      />
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-900">{subject.id} <span className="text-xs text-gray-500 font-normal ml-1">({subject.name})</span></span>
                        <span className="text-xs text-gray-500">{subject.department} • {subject.units} pts</span>
                      </div>
                    </label>
                  ))}
                  {subjects.length === 0 && (
                    <div className="text-sm text-gray-500 p-2 text-center">No subjects available</div>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-1">Select subjects this faculty is qualified to teach.</p>
              </div>
              <div className="pt-4 flex gap-3 justify-end">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-[#0088CC] hover:bg-[#006699] rounded-lg transition-colors">{editingFaculty ? 'Save Changes' : 'Add Faculty'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {itemToDelete && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-sm overflow-hidden p-6 text-center">
            <h3 className="text-lg font-bold text-slate-800 mb-2">Delete Faculty?</h3>
            <p className="text-slate-500 text-sm mb-6">Are you sure you want to delete this faculty profile? This action cannot be undone.</p>
            <div className="flex gap-3 justify-center">
              <button onClick={() => setItemToDelete(null)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">Cancel</button>
              <button onClick={confirmDelete} className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

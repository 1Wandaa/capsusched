import React, { useState } from 'react';
import { Search, Plus, Filter, Edit, Trash2, X } from 'lucide-react';
import { Subject, Faculty, User } from '../types';

interface ManageSubjectsProps {
  subjects: Subject[];
  setSubjects: (subjects: Subject[]) => void;
  faculty: Faculty[];
  setFaculty: (faculty: Faculty[]) => void;
  currentUser: User;
}

export default function ManageSubjects({ subjects, setSubjects, faculty, setFaculty, currentUser }: ManageSubjectsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDept, setFilterDept] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [formData, setFormData] = useState<Subject>({ id: '', name: '', units: 3, type: 'Lecture', department: 'Computer Science' });
  
  // Local state for tracking selected faculty for this subject
  const [selectedFaculty, setSelectedFaculty] = useState<string[]>([]);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  const handleOpenModal = (subject?: Subject) => {
    if (subject) {
      setEditingSubject(subject);
      setFormData(subject);
      // Find all faculty that have this subject in their subjects array
      const assignedFaculty = faculty.filter(f => f.subjects.includes(subject.id)).map(f => f.id);
      setSelectedFaculty(assignedFaculty);
    } else {
      setEditingSubject(null);
      setFormData({ id: '', name: '', units: 3, type: 'Lecture', department: 'Computer Science' });
      setSelectedFaculty([]);
    }
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setItemToDelete(id);
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      setSubjects(subjects.filter(s => s.id !== itemToDelete));
      // Also remove subject from all faculty
      setFaculty(faculty.map(f => ({
        ...f,
        subjects: f.subjects.filter(s => s !== itemToDelete)
      })));
      setItemToDelete(null);
    }
  };

  const handleToggleFaculty = (facultyId: string) => {
    if (selectedFaculty.includes(facultyId)) {
      setSelectedFaculty(selectedFaculty.filter(id => id !== facultyId));
    } else {
      setSelectedFaculty([...selectedFaculty, facultyId]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSubject) {
      setSubjects(subjects.map(s => s.id === editingSubject.id ? formData : s));
      // Update faculty to reflect new assignments
      setFaculty(faculty.map(f => {
        const isSelected = selectedFaculty.includes(f.id);
        const hasSubject = f.subjects.includes(formData.id);
        
        if (isSelected && !hasSubject) {
          return { ...f, subjects: [...f.subjects, formData.id] };
        } else if (!isSelected && hasSubject) {
          return { ...f, subjects: f.subjects.filter(s => s !== formData.id) };
        }
        return f;
      }));
    } else {
      setSubjects([...subjects, formData]);
      // Update faculty to reflect new assignments for new subject
      setFaculty(faculty.map(f => {
        if (selectedFaculty.includes(f.id)) {
          return { ...f, subjects: [...f.subjects, formData.id] };
        }
        return f;
      }));
    }
    setIsModalOpen(false);
  };

  const filteredSubjects = subjects.filter(subject => {
    const matchesSearch = subject.name.toLowerCase().includes(searchTerm.toLowerCase()) || subject.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterDept === 'All' || subject.department === filterDept;
    return matchesSearch && matchesFilter;
  });

  const departments = ['All', ...Array.from(new Set(subjects.map(s => s.department)))];

  return (
    <div className="flex-1 flex flex-col gap-6 max-w-7xl mx-auto w-full relative">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Subject Management</h1>
          <p className="text-slate-500 text-sm mt-1">Manage course offerings and unit loads</p>
        </div>
        {currentUser.role === 'admin' && (
          <button onClick={() => handleOpenModal()} className="bg-[#0088CC] hover:bg-[#006699] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Subject
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col flex-1">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between gap-4 bg-slate-50">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input 
              type="text" 
              placeholder="Search subjects..." 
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
                <th className="px-6 py-4 font-semibold">Subject Code</th>
                <th className="px-6 py-4 font-semibold">Description</th>
                <th className="px-6 py-4 font-semibold text-center">Units</th>
                <th className="px-6 py-4 font-semibold">Type</th>
                <th className="px-6 py-4 font-semibold">Department</th>
                <th className="px-6 py-4 font-semibold">Assigned Faculty</th>
                {currentUser.role === 'admin' && (
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredSubjects.map((subject) => {
                const assigned = faculty.filter(f => f.subjects.includes(subject.id));
                return (
                  <tr key={subject.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-mono font-medium text-gray-900">{subject.id}</td>
                    <td className="px-6 py-4 text-gray-700">{subject.name}</td>
                    <td className="px-6 py-4 text-gray-600 text-center font-medium">{subject.units}</td>
                    <td className="px-6 py-4 text-gray-600">
                      <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full text-xs font-medium">
                        {subject.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{subject.department}</td>
                    <td className="px-6 py-4">
                      {assigned.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {assigned.map(f => (
                            <span key={f.id} className="text-[10px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded border border-indigo-100" title={f.name}>
                              {f.name.split(' ').pop()}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-xs text-gray-400 italic">None</span>
                      )}
                    </td>
                    {currentUser.role === 'admin' && (
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => handleOpenModal(subject)} className="text-blue-600 hover:text-blue-800 p-2"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(subject.id)} className="text-red-600 hover:text-red-800 p-2"><Trash2 className="w-4 h-4" /></button>
                      </td>
                    )}
                  </tr>
                );
              })}
              {filteredSubjects.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-gray-500">No subjects found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-md max-w-lg overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-slate-50">
              <h2 className="text-lg font-bold text-slate-800">{editingSubject ? 'Edit Subject' : 'Add New Subject'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Subject Code</label>
                  <input required type="text" value={formData.id} onChange={(e) => setFormData({...formData, id: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" disabled={!!editingSubject} placeholder="e.g. CS101" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                  <select required value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="Lecture">Lecture</option>
                    <option value="Laboratory">Laboratory</option>
                    <option value="Lecture/Lab">Lecture/Lab</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Subject Description</label>
                <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Units</label>
                  <input required type="number" min="1" max="10" value={formData.units} onChange={(e) => setFormData({...formData, units: parseInt(e.target.value)})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
                  <input required type="text" value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Assign Faculty</label>
                <div className="border border-gray-200 rounded-lg max-h-40 overflow-y-auto bg-gray-50 p-2">
                  {faculty.map(f => (
                    <label key={f.id} className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded cursor-pointer transition-colors">
                      <input 
                        type="checkbox" 
                        checked={selectedFaculty.includes(f.id)}
                        onChange={() => handleToggleFaculty(f.id)}
                        className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                      />
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-900">{f.name} <span className="text-xs text-gray-500 font-normal ml-1">({f.id})</span></span>
                        <span className="text-xs text-gray-500">{f.department}</span>
                      </div>
                    </label>
                  ))}
                  {faculty.length === 0 && (
                    <div className="text-sm text-gray-500 p-2 text-center">No faculty available</div>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-1">Select faculty members allowed to teach this subject.</p>
              </div>
              <div className="pt-4 flex gap-3 justify-end">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-[#0088CC] hover:bg-[#006699] rounded-lg transition-colors">{editingSubject ? 'Save Changes' : 'Add Subject'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {itemToDelete && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-sm overflow-hidden p-6 text-center">
            <h3 className="text-lg font-bold text-slate-800 mb-2">Delete Subject?</h3>
            <p className="text-slate-500 text-sm mb-6">Are you sure you want to delete this subject? This action cannot be undone.</p>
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

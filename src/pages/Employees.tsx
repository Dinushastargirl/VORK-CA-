/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Plus, Search, Filter, Mail, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import AddEmployeeModal from '../components/AddEmployeeModal';
import { Employee } from '../types';

const mockEmployees: Employee[] = [
  { id: '1', name: 'Marcus Wright', email: 'm.wright@nexushr.io', role: 'Staff Product Manager', department: 'Operations', status: 'Active', joinDate: '2023-01-15' },
  { id: '2', name: 'Emma Stone', email: 'e.stone@nexushr.io', role: 'Senior UX Researcher', department: 'Design', status: 'Active', joinDate: '2023-05-20' },
  { id: '3', name: 'James Wilson', email: 'j.wilson@nexushr.io', role: 'Frontend Architect', department: 'Engineering', status: 'Onboarding', joinDate: '2024-03-01' },
  { id: '4', name: 'Sarah Parker', email: 's.parker@nexushr.io', role: 'HR Business Partner', department: 'Human Resources', status: 'Active', joinDate: '2022-11-10' },
  { id: '5', name: 'David Chen', email: 'd.chen@nexushr.io', role: 'Lead DevOps Engineer', department: 'Engineering', status: 'On Leave', joinDate: '2023-08-05' },
];

export default function Employees() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [employees, setEmployees] = useState(mockEmployees);
  const [search, setSearch] = useState('');

  const filteredEmployees = employees.filter(e => 
    e.name.toLowerCase().includes(search.toLowerCase()) || 
    e.email.toLowerCase().includes(search.toLowerCase()) ||
    e.department.toLowerCase().includes(search.toLowerCase())
  );

  const statusStyles: Record<string, string> = {
    'Active': 'bg-emerald-50 text-emerald-600 border-emerald-100',
    'Onboarding': 'bg-primary/5 text-primary border-primary/10',
    'On Leave': 'bg-amber-50 text-amber-600 border-amber-100',
    'Offboarding': 'bg-rose-50 text-rose-600 border-rose-100',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Employee Directory</h1>
          <p className="text-gray-500">Manage and view all members of the organization.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Staff Member
        </button>
      </div>

      <div className="card !p-2 space-y-4">
        <div className="p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Filter by name, email or department..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <button className="btn-outline flex items-center gap-2 text-sm py-2">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="btn-outline text-sm py-2">Export CSV</button>
          </div>
        </div>

        <div className="table-container">
          <table className="w-full border-collapse">
            <thead className="bg-gray-50">
              <tr>
                <th className="th">Employee</th>
                <th className="th">Role & Dept</th>
                <th className="th">Status</th>
                <th className="th">Joining Date</th>
                <th className="th text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="td">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-primary">
                        {employee.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 leading-none mb-1">{employee.name}</p>
                        <p className="text-xs text-gray-500 font-medium">{employee.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="td">
                    <div>
                      <p className="font-semibold text-gray-900 leading-none mb-1">{employee.role}</p>
                      <p className="text-xs text-gray-500">{employee.department}</p>
                    </div>
                  </td>
                  <td className="td">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusStyles[employee.status]}`}>
                      {employee.status}
                    </span>
                  </td>
                  <td className="td font-medium text-gray-500">
                    {new Date(employee.joinDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                  </td>
                  <td className="td">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-2 text-gray-400 hover:text-primary transition-colors hover:bg-primary/5 rounded-lg">
                        <Mail className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors hover:bg-gray-100 rounded-lg">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-500 transition-colors hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredEmployees.length === 0 && (
            <div className="py-20 text-center">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-300" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">No employees found</h3>
              <p className="text-gray-500">Try adjusting your search filters or add a new member.</p>
            </div>
          )}
        </div>

        <div className="p-4 flex items-center justify-between border-t border-gray-100">
          <p className="text-sm text-gray-500">Showing {filteredEmployees.length} of {employees.length} employees</p>
          <div className="flex gap-2">
            <button className="btn-outline text-xs px-3 py-1 disabled:opacity-50" disabled>Previous</button>
            <button className="btn-outline text-xs px-3 py-1 disabled:opacity-50" disabled>Next</button>
          </div>
        </div>
      </div>

      <AddEmployeeModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onAdd={(e) => setEmployees([...employees, { 
          ...e, 
          name: 'New Employee', 
          email: 'new@nexushr.io', 
          role: 'TBD', 
          department: 'Engineering', 
          status: 'Onboarding', 
          joinDate: new Date().toISOString().split('T')[0] 
        }])}
      />
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Calendar, Check, X, Clock, Palmtree, Thermometer, UserPlus } from 'lucide-react';
import { motion } from 'motion/react';
import { LeaveRequest } from '../types';

const mockLeaves: LeaveRequest[] = [
  { id: '1', employeeId: '1', employeeName: 'Marcus Wright', type: 'Annual', startDate: '2024-04-10', endDate: '2024-04-15', status: 'Pending', reason: 'Family vacation' },
  { id: '2', employeeId: '2', employeeName: 'Emma Stone', type: 'Sick', startDate: '2024-04-05', endDate: '2024-04-06', status: 'Approved', reason: 'Fever' },
  { id: '3', employeeId: '3', employeeName: 'James Wilson', type: 'Personal', startDate: '2024-04-20', endDate: '2024-04-20', status: 'Pending', reason: 'Personal appointment' },
];

export default function Leaves() {
  const [requests, setRequests] = useState(mockLeaves);

  const stats = [
    { label: 'Annual Leave', balance: 14, icon: Palmtree, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Sick Leave', balance: 8, icon: Thermometer, color: 'text-rose-600', bg: 'bg-rose-50' },
    { label: 'Personal Leave', balance: 3, icon: UserPlus, color: 'text-primary', bg: 'bg-primary/5' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Leave Management</h1>
          <p className="text-gray-500">Track and manage employee time-off requests.</p>
        </div>
        <button className="btn-primary">Request Leave</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="card flex items-center gap-4">
            <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">{stat.label}</p>
              <h4 className="text-2xl font-bold">{stat.balance} Days</h4>
              <p className="text-xs text-gray-400">Available balance</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="card !p-0">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold">Recent Requests</h3>
              <div className="flex gap-2">
                <button className="text-sm px-3 py-1 bg-gray-100 rounded-full font-bold">All</button>
                <button className="text-sm px-3 py-1 text-gray-500 font-bold">Pending</button>
              </div>
            </div>
            <div className="divide-y divide-gray-100">
              {requests.map((request) => (
                <div key={request.id} className="p-6 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-gray-400" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{request.employeeName}</p>
                      <p className="text-sm text-gray-500">
                        {request.type} Leave • {new Date(request.startDate).toLocaleDateString()} to {new Date(request.endDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                      request.status === 'Approved' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                      request.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                      'bg-rose-50 text-rose-600 border-rose-100'
                    }`}>
                      {request.status}
                    </span>
                    
                    {request.status === 'Pending' && (
                      <div className="flex gap-2">
                        <button className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100">
                          <Check className="w-4 h-4" />
                        </button>
                        <button className="p-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card h-fit sticky top-24">
          <h3 className="text-lg font-bold mb-6">Upcoming Time Off</h3>
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="text-xs font-bold text-primary mb-1">APR</div>
                  <div className="text-xl font-bold">1{i}</div>
                </div>
                <div className="pt-1">
                  <p className="text-sm font-bold">Design Sprint Prep</p>
                  <p className="text-xs text-gray-500">2 People out</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-2 border-2 border-gray-100 rounded-xl text-sm font-bold hover:bg-gray-50 transition-colors">
            View Calendar
          </button>
        </div>
      </div>
    </div>
  );
}

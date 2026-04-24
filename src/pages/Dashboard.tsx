/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Users, CalendarCheck, Wallet, Activity, TrendingUp, AlertCircle } from 'lucide-react';
import StatCard from '../components/StatCard';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

const mockActivity = [
  { id: 1, type: 'onboarding', user: 'Marcus Wright', role: 'UX Designer', time: '2 hours ago' },
  { id: 2, type: 'leave', user: 'Emma Stone', action: 'Requested Annual Leave', time: '4 hours ago' },
  { id: 3, type: 'payroll', user: 'Finance Team', action: 'Processed March Salaries', time: '1 day ago' },
  { id: 4, type: 'performance', user: 'Review System', action: 'Quarterly reviews started', time: '2 days ago' },
];

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user?.name?.split(' ')[0]}</h1>
        <p className="text-gray-500">Here's what's happening across the organization today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Total Employees" 
          value="124" 
          icon={Users} 
          trend={{ value: 12, isPositive: true }}
          color="primary"
          delay={0}
        />
        <StatCard 
          label="Pending Leaves" 
          value="18" 
          icon={CalendarCheck} 
          color="amber"
          delay={0.1}
        />
        <StatCard 
          label="Payroll Budget" 
          value="$540k" 
          icon={Wallet} 
          trend={{ value: 3.4, isPositive: false }}
          color="emerald"
          delay={0.2}
        />
        <StatCard 
          label="System Health" 
          value="98%" 
          icon={Activity} 
          color="violet"
          delay={0.3}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">Leave Distribution</h3>
              <select className="text-sm bg-gray-50 border-none focus:ring-0 rounded-lg py-1 px-2">
                <option>This Month</option>
                <option>Next Month</option>
              </select>
            </div>
            <div className="h-48 flex items-end justify-between gap-2">
              {[65, 45, 75, 40, 85, 55, 70].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: i * 0.1, duration: 1, ease: 'easeOut' }}
                    className={`w-full max-w-[40px] rounded-t-lg bg-primary/20 hover:bg-primary transition-colors cursor-pointer relative group`}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {Math.floor(height / 10)} Requests
                    </div>
                  </motion.div>
                  <span className="text-[10px] text-gray-400 font-medium">Mon</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-bold mb-6">Department Overview</h3>
            <div className="space-y-4">
              {[
                { name: 'Engineering', count: 45, color: 'bg-primary' },
                { name: 'Design', count: 28, color: 'bg-violet-500' },
                { name: 'Marketing', count: 22, color: 'bg-rose-500' },
                { name: 'Operations', count: 18, color: 'bg-emerald-500' },
              ].map((dept) => (
                <div key={dept.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-gray-700">{dept.name}</span>
                    <span className="text-gray-500">{dept.count} members</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(dept.count / 124) * 100}%` }}
                      className={`${dept.color} h-2 rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-bold mb-6">Recent Activity</h3>
            <div className="space-y-6">
              {mockActivity.map((activity) => (
                <div key={activity.id} className="flex gap-4">
                  <div className={`p-2 rounded-lg h-fit bg-gray-50`}>
                    <AlertCircle className="w-4 h-4 text-gray-400" />
                  </div>
                  <div>
                    <p className="text-sm">
                      <span className="font-bold text-gray-900">{activity.user}</span>
                      <span className="text-gray-500"> {activity.action || `${activity.role} joined`}</span>
                    </p>
                    <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-2 text-sm font-semibold text-primary hover:bg-primary/5 rounded-lg transition-colors">
              View All Logs
            </button>
          </div>

          <div className="card bg-primary text-white border-none shadow-xl shadow-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-6 h-6" />
              <h3 className="text-lg font-bold">HR Insights</h3>
            </div>
            <p className="text-sm text-primary-100 leading-relaxed mb-6">
              Employee turnover has decreased by 4% since the new onboarding workflow was implemented.
            </p>
            <button className="w-full py-2 bg-white text-primary rounded-lg font-bold shadow-lg text-sm">
              Read Monthly Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

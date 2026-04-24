/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Square, 
  Send, 
  Clock, 
  Zap, 
  Lightbulb, 
  BookOpen, 
  Download,
  Search,
  Calendar as CalendarIcon,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { format, isSameDay } from 'date-fns';
import { useAuth } from '../contexts/AuthContext';
import { Activity, ActivityType, DailyLog } from '../types';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

// Mock initial data
const INITIAL_ACTIVITIES: Activity[] = [
  { id: '1', userId: '2', userName: 'Jaye Developer', type: 'Task', content: 'Finished the API for Rupasinghe Pawning.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() },
  { id: '2', userId: '3', userName: 'Dinu Inventor', type: 'Brainstorm', content: 'Idea for the new UI layout: Use a glassmorphic sidebar.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1).toISOString() },
  { id: '3', userId: '2', userName: 'Jaye Developer', type: 'Education', content: 'Learned about Next.js Middleware today and its impact on edge runtime.', timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
];

export default function Pulse() {
  const { user } = useAuth();
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [activities, setActivities] = useState<Activity[]>(INITIAL_ACTIVITIES);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [newActivity, setNewActivity] = useState('');
  const [activityType, setActivityType] = useState<ActivityType>('Task');
  const [plan, setPlan] = useState('');
  const [summary, setSummary] = useState('');
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [showCheckinModal, setShowCheckinModal] = useState(false);

  const [checkInStatus, setCheckInStatus] = useState<'Early' | 'On Time' | 'Late' | null>(null);
  const [checkOutStatus, setCheckOutStatus] = useState<'Early' | 'On Time' | 'Late' | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getCheckInStatus = (time: Date) => {
    const hours = time.getHours();
    const minutes = time.getMinutes();
    const totalMinutes = hours * 60 + minutes;

    if (totalMinutes < 9 * 60 + 30) return 'Early';
    if (totalMinutes <= 10 * 60) return 'On Time';
    return 'Late';
  };

  const getCheckOutStatus = (time: Date) => {
    const hours = time.getHours();
    const minutes = time.getMinutes();
    const totalMinutes = hours * 60 + minutes;

    if (totalMinutes < 17 * 60 + 15) return 'Early';
    if (totalMinutes <= 17 * 60 + 45) return 'On Time';
    return 'Late';
  };

  const handleCheckIn = () => {
    const status = getCheckInStatus(currentTime);
    setCheckInStatus(status);
    setIsCheckedIn(true);
    setShowCheckinModal(false);
  };

  const handleCheckOut = () => {
    const status = getCheckOutStatus(currentTime);
    setCheckOutStatus(status);
    setIsCheckedIn(false);
    setShowCheckoutModal(false);
    // Compile daily log
    const todayActivities = activities.filter(a => a.userId === user?.id && isSameDay(new Date(a.timestamp), new Date()));
    const newLog: DailyLog = {
      id: Math.random().toString(),
      userId: user?.id || 'unknown',
      date: new Date().toISOString(),
      checkIn: format(currentTime, 'HH:mm'),
      checkOut: format(currentTime, 'HH:mm'),
      plan,
      summary,
      activities: todayActivities,
    };
    setLogs([newLog, ...logs]);
    setPlan('');
    setSummary('');
  };

  const postActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActivity.trim()) return;

    const activity: Activity = {
      id: Math.random().toString(),
      userId: user?.id || 'unknown',
      userName: user?.name || 'Anonymous',
      type: activityType,
      content: newActivity,
      timestamp: new Date().toISOString(),
    };

    setActivities([activity, ...activities]);
    setNewActivity('');
  };

  const exportPDF = () => {
    const doc = new jsPDF() as any;
    doc.setFontSize(20);
    doc.text('Nexus HR - Monthly Activity Report', 20, 20);
    doc.setFontSize(12);
    doc.text(`Employee: ${user?.name}`, 20, 30);
    doc.text(`Date: ${format(new Date(), 'MMMM yyyy')}`, 20, 37);

    const tableData = activities
      .filter(a => user?.role === 'Admin' || a.userId === user?.id)
      .map(a => [
        format(new Date(a.timestamp), 'MMM dd, HH:mm'),
        a.userName,
        a.type,
        a.content
      ]);

    doc.autoTable({
      head: [['Time', 'Member', 'Type', 'Description']],
      body: tableData,
      startY: 45,
      theme: 'grid',
      headStyles: { fillStyle: '#4f46e5' },
    });

    doc.save(`activity-report-${format(new Date(), 'yyyy-MM')}.pdf`);
  };

  const getTypeIcon = (type: ActivityType) => {
    switch (type) {
      case 'Task': return <Zap className="w-4 h-4 text-emerald-500" />;
      case 'Brainstorm': return <Lightbulb className="w-4 h-4 text-amber-500" />;
      case 'Education': return <BookOpen className="w-4 h-4 text-primary" />;
    }
  };

  const getShiftIndicator = () => {
    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    const totalMinutes = hours * 60 + minutes;

    if (totalMinutes >= 9 * 60 && totalMinutes <= 10 * 60) {
      return { 
        label: 'Check-in Window', 
        color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
        icon: <Zap className="w-4 h-4" />
      };
    }
    if (totalMinutes >= 17 * 60 + 15 && totalMinutes <= 17 * 60 + 45) {
      return { 
        label: 'Check-out Window', 
        color: 'text-rose-600 bg-rose-50 border-rose-200',
        icon: <Clock className="w-4 h-4" />
      };
    }
    return null;
  };

  const indicator = getShiftIndicator();

  return (
    <div className="space-y-8 pb-20">
      {/* Shift Window Indicator */}
      {indicator && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`px-6 py-3 rounded-2xl border flex items-center justify-between font-bold ${indicator.color}`}
        >
          <div className="flex items-center gap-3">
            {indicator.icon}
            <span className="text-sm uppercase tracking-widest">{indicator.label} is OPEN</span>
          </div>
          <span className="text-xs opacity-75">Ends in {indicator.label === 'Check-in Window' ? '10:00 AM' : '5:45 PM'}</span>
        </motion.div>
      )}

      {/* Header with Check-in/out */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Daily Pulse</h1>
          <p className="text-gray-500 font-medium">Real-time activity stream and check-in system.</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-2xl font-black text-gray-900 leading-none">{format(currentTime, 'HH:mm:ss')}</p>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">{format(currentTime, 'EEEE, MMM dd')}</p>
          </div>
          
          <button 
            onClick={() => isCheckedIn ? setShowCheckoutModal(true) : setShowCheckinModal(true)}
            className={`flex flex-col items-center justify-center gap-1 px-8 py-3 rounded-2xl font-bold transition-all active:scale-95 shadow-xl ${
              isCheckedIn 
                ? 'bg-rose-500 text-white shadow-rose-500/20' 
                : 'bg-emerald-500 text-white shadow-emerald-500/20'
            }`}
          >
            <div className="flex items-center gap-3">
              {isCheckedIn ? <Square className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
              <span className="text-lg">{isCheckedIn ? 'Check-out' : 'Check-in'}</span>
            </div>
            {isCheckedIn ? (
              <span className="text-[10px] uppercase tracking-widest opacity-80">Shift ends at 5:15 PM</span>
            ) : (
              <span className="text-[10px] uppercase tracking-widest opacity-80">Start by 9:30 AM</span>
            )}
          </button>
        </div>
      </div>

      {((checkInStatus && isCheckedIn) || (checkOutStatus && !isCheckedIn)) && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-2xl border flex items-center gap-4 ${
            (isCheckedIn ? checkInStatus : checkOutStatus) === 'On Time' 
              ? 'bg-emerald-50 border-emerald-100 text-emerald-700'
              : (isCheckedIn ? checkInStatus : checkOutStatus) === 'Early'
              ? 'bg-blue-50 border-blue-100 text-blue-700'
              : 'bg-amber-50 border-amber-100 text-amber-700'
          }`}
        >
          <Clock className="w-5 h-5" />
          <div className="text-sm">
            <span className="font-bold">
              {isCheckedIn ? 'Check-in' : 'Check-out'} Recorded: 
            </span>
            {' '}
            <span className="capitalize">{isCheckedIn ? checkInStatus : checkOutStatus}</span>
            {isCheckedIn && checkInStatus === 'Late' && ' (After 10:00 AM)'}
            {!isCheckedIn && checkOutStatus === 'Early' && ' (Before 5:15 PM)'}
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Activity Stream */}
        <div className="lg:col-span-8 space-y-8">
          {isCheckedIn && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card !p-6 border-primary/20 bg-primary/5"
            >
              <form onSubmit={postActivity} className="space-y-4">
                <div className="flex items-center gap-4 mb-2">
                  <div className="p-2 bg-white rounded-lg shadow-sm border border-gray-100">
                    {getTypeIcon(activityType)}
                  </div>
                  <div className="flex gap-2">
                    {(['Task', 'Brainstorm', 'Education'] as ActivityType[]).map(type => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setActivityType(type)}
                        className={`text-xs font-bold px-3 py-1.5 rounded-full transition-all ${
                          activityType === type 
                            ? 'bg-primary text-white' 
                            : 'bg-white text-gray-500 hover:bg-gray-100'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <textarea 
                    value={newActivity}
                    onChange={(e) => setNewActivity(e.target.value)}
                    placeholder={`What's on your mind, ${user?.name?.split(' ')[0]}?`}
                    className="w-full bg-white border border-gray-200 rounded-2xl p-4 pr-16 text-sm focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none h-24"
                  />
                  <button 
                    disabled={!newActivity.trim()}
                    className="absolute bottom-4 right-4 p-3 bg-primary text-white rounded-xl shadow-lg shadow-primary/20 hover:bg-primary-hover transition-all disabled:opacity-50 disabled:shadow-none"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          <div className="space-y-0 relative">
            {/* Timeline Line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />

            <div className="space-y-8">
              {activities.map((activity, idx) => (
                <motion.div 
                  key={activity.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative pl-16"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 top-0 w-4 h-4 rounded-full bg-white border-4 border-primary z-10" />
                  
                  <div className="card hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-black text-primary">
                          {activity.userName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">{activity.userName}</p>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{format(new Date(activity.timestamp), 'HH:mm')}</p>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full flex items-center gap-2 text-[10px] font-black uppercase tracking-widest border ${
                        activity.type === 'Task' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                        activity.type === 'Brainstorm' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                        'bg-primary/5 text-primary border-primary/10'
                      }`}>
                        {getTypeIcon(activity.type)}
                        {activity.type}
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed font-medium">
                      {activity.content}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="lg:col-span-4 space-y-6">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">Today's Pulse</h3>
              <Clock className="w-5 h-5 text-gray-400" />
            </div>
            <div className="space-y-6">
              {[
                { label: 'Check-in Time', value: isCheckedIn ? '09:00 AM' : '--', status: isCheckedIn ? 'Active' : 'Offline' },
                { label: 'Tasks Posted', value: activities.filter(a => a.userId === user?.id && a.type === 'Task').length, status: 'Completed' },
                { label: 'Brainstorms', value: activities.filter(a => a.userId === user?.id && a.type === 'Brainstorm').length, status: 'Shared' },
              ].map((stat, i) => (
                <div key={i} className="flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                    <p className="text-lg font-black text-gray-900">{stat.value}</p>
                  </div>
                  <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-md border ${
                    stat.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-gray-50 text-gray-400 border-gray-100'
                  }`}>
                    {stat.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">Reports & Filters</h3>
              <Filter className="w-5 h-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Filter logs..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/10"
                />
              </div>
              <button className="w-full flex items-center justify-center gap-3 py-3 border-2 border-gray-100 rounded-2xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all">
                <CalendarIcon className="w-4 h-4" />
                Select Date Range
              </button>
              <button 
                onClick={exportPDF}
                className="w-full flex items-center justify-center gap-3 py-3 bg-gray-900 text-white rounded-2xl text-sm font-bold shadow-xl shadow-gray-900/10 hover:bg-black transition-all"
              >
                <Download className="w-4 h-4" />
                Export Monthly PDF
              </button>
            </div>
          </div>
          
          {user?.role === 'Admin' && (
            <div className="card bg-primary text-white border-none shadow-2xl shadow-primary/30">
              <h3 className="text-lg font-bold mb-4">Admin Activity Feed</h3>
              <p className="text-sm text-primary-100 mb-6 leading-relaxed">
                You are viewing activity across all workspace members. Use filters to narrow down specific employees.
              </p>
              <button className="w-full py-3 bg-white text-primary rounded-xl font-black text-sm uppercase tracking-widest shadow-xl">
                Team Analytics
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showCheckinModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCheckinModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl"
            >
              <h3 className="text-2xl font-black text-gray-900 mb-2">Morning Check-in</h3>
              <p className="text-gray-500 mb-8 font-medium">What's the plan for today, {user?.name?.split(' ')[0]}?</p>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Objective</label>
                  <textarea 
                    value={plan}
                    onChange={(e) => setPlan(e.target.value)}
                    placeholder="e.g. Focus on finishing the HRMS dashboard and activity logs..."
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none h-32"
                  />
                </div>
                <button 
                  onClick={handleCheckIn}
                  className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-emerald-500/20 hover:bg-emerald-600 transition-all"
                >
                  Start Work Day
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {showCheckoutModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCheckoutModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl"
            >
              <h3 className="text-2xl font-black text-gray-900 mb-2">Evening Check-out</h3>
              <p className="text-gray-500 mb-8 font-medium">Summarize your achievements for today.</p>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Day Summary</label>
                  <textarea 
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="e.g. Completed the daily pulse module and fixed several UI bugs..."
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none h-32"
                  />
                </div>
                <button 
                  onClick={handleCheckOut}
                  className="w-full py-4 bg-rose-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-rose-500/20 hover:bg-rose-600 transition-all"
                >
                  End Session
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

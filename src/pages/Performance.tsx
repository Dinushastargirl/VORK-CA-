/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Target, TrendingUp, Award, Zap, Star, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Performance() {
  const kpis = [
    { label: 'Project Delivery', value: 88, status: 'On Track' },
    { label: 'Team Collaboration', value: 92, status: 'Exceeding' },
    { label: 'Code Quality', value: 84, status: 'On Track' },
    { label: 'System Reliability', value: 76, status: 'Needs Focus' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Performance Tracking</h1>
        <p className="text-gray-500">Monitor quarterly objectives, KPIs, and individual milestones.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="card text-center">
            <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-lg">
              <Star className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Org. Health Score</h3>
            <p className="text-4xl font-black text-primary my-2">8.4</p>
            <p className="text-xs font-bold text-emerald-500 flex items-center justify-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +0.2 vs last quarter
            </p>
          </div>

          <div className="card space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400">Milestones</h4>
            {[
              { label: 'Annual Review Phase 1', date: 'Apr 30', icon: Zap },
              { label: 'KPI Calibration', date: 'May 12', icon: Target },
              { label: 'Promotion Cycle', date: 'Jun 05', icon: Award },
            ].map((m, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="p-2 bg-gray-50 rounded-lg">
                  <m.icon className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-gray-900">{m.label}</p>
                  <p className="text-[10px] text-gray-400">{m.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="card">
            <h3 className="text-lg font-bold mb-8">Quarterly KPI Progress</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              {kpis.map((kpi) => (
                <div key={kpi.label} className="space-y-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-sm font-bold text-gray-900">{kpi.label}</p>
                      <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400">{kpi.status}</p>
                    </div>
                    <span className="text-2xl font-black text-gray-900">{kpi.value}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${kpi.value}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className={`h-full rounded-full ${
                        kpi.value > 90 ? 'bg-emerald-500' :
                        kpi.value > 80 ? 'bg-primary' :
                        'bg-amber-500'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card !p-0 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold">Top Performing Teams</h3>
              <button className="text-sm text-primary font-bold">View Leaderboard</button>
            </div>
            <div className="divide-y divide-gray-100">
              {[
                { team: 'Frontend Core', lead: 'James Wilson', score: 98, trend: 'up' },
                { team: 'Product Discovery', lead: 'Marcus Wright', score: 94, trend: 'up' },
                { team: 'Security Ops', lead: 'Sarah Parker', score: 91, trend: 'stable' },
              ].map((team, i) => (
                <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-black text-gray-200 group-hover:text-primary transition-colors">0{i+1}</span>
                    <div>
                      <p className="font-bold text-gray-900">{team.team}</p>
                      <p className="text-xs text-gray-500">Led by {team.lead}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-sm font-black text-gray-900">{team.score}</p>
                      <p className="text-[10px] font-bold text-gray-400 uppercase">Avg Score</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-primary transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

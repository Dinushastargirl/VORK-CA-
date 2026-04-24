/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Wallet, PieChart, ArrowUpRight, ArrowDownRight, CreditCard, Download, ShieldCheck, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

export default function Payroll() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'Admin';

  const allPayments = [
    { id: '1', name: 'Sarah Jenkins', username: 'admin', gross: '$15,000', tax: '$3,200', net: '$11,800', status: 'Paid' },
    { id: '2', name: 'Jaye Developer', username: 'Jaye.dev', gross: '$12,500', tax: '$2,400', net: '$10,100', status: 'Paid' },
    { id: '3', name: 'Dinu Inventor', username: 'Inventor.dinu', gross: '$12,500', tax: '$2,400', net: '$10,100', status: 'Paid' },
    { id: '4', name: 'Marcus Wright', username: 'marcus', gross: '$11,200', tax: '$2,100', net: '$9,100', status: 'Paid' },
  ];

  const myPayments = isAdmin ? allPayments : allPayments.filter(p => p.username.toLowerCase() === user?.username.toLowerCase());

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{isAdmin ? 'Payroll Overview' : 'My Payroll'}</h1>
          <p className="text-gray-500 font-medium">
            {isAdmin 
              ? 'Manage salary breakdowns and payment schedules for the entire team.' 
              : 'View your salary breakdowns, tax deductions, and payment history.'}
          </p>
        </div>
        <div className="flex gap-3">
          <button className="btn-outline flex items-center gap-2">
            <Download className="w-4 h-4" />
            Statements
          </button>
          {isAdmin && <button className="btn-primary">Process Payroll</button>}
        </div>
      </div>

      {!isAdmin && (
        <div className="p-4 bg-primary/5 border border-primary/10 rounded-2xl flex items-center gap-4 text-primary text-sm font-bold">
          <ShieldCheck className="w-5 h-5" />
          This data is strictly confidential and encrypted for your security.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="card grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-100">
            <div className="space-y-2">
              <p className="text-sm text-gray-500 font-medium">{isAdmin ? 'Total Gross Salary' : 'Monthly Gross'}</p>
              <h3 className="text-3xl font-bold">{isAdmin ? '$420,500' : myPayments[0]?.gross || '$0'}</h3>
              <div className="flex items-center text-xs text-emerald-500 font-bold gap-1">
                <ArrowUpRight className="w-3 h-3" />
                {isAdmin ? '2.4% vs last month' : 'No changes'}
              </div>
            </div>
            <div className="md:pl-8 space-y-2">
              <p className="text-sm text-gray-500 font-medium">{isAdmin ? 'Total Tax Liability' : 'Tax Deductions'}</p>
              <h3 className="text-3xl font-bold">{isAdmin ? '$92,400' : myPayments[0]?.tax || '$0'}</h3>
              <div className="flex items-center text-xs text-gray-400 font-bold gap-1">
                <ArrowUpRight className="w-3 h-3" />
                {isAdmin ? '0.8% vs last month' : 'Standard bracket'}
              </div>
            </div>
            <div className="md:pl-8 space-y-2">
              <p className="text-sm text-gray-500 font-medium">{isAdmin ? 'Net Disbursed' : 'Net Salary (Take Home)'}</p>
              <h3 className="text-3xl font-bold">{isAdmin ? '$328,100' : myPayments[0]?.net || '$0'}</h3>
              <div className="flex items-center text-xs text-rose-500 font-bold gap-1">
                <ArrowDownRight className="w-3 h-3" />
                {isAdmin ? '1.2% vs last month' : 'Post-deductions'}
              </div>
            </div>
          </div>

          <div className="card !p-0 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/30">
              <h3 className="text-lg font-bold">{isAdmin ? 'Recent Team Payments' : 'My Payment History'}</h3>
              <div className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest">
                <Lock className="w-3 h-3" />
                Secure
              </div>
            </div>
            <div className="table-container !border-0 !rounded-none">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 text-left">
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Recipient</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Gross</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Deductions</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Net Pay</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {myPayments.map((pay, i) => (
                    <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="text-sm font-bold text-gray-900">{pay.name}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">March 2024</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">{pay.gross}</td>
                      <td className="px-6 py-4 text-sm text-rose-500 font-bold">{pay.tax}</td>
                      <td className="px-6 py-4 text-sm font-black text-primary">{pay.net}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full border ${
                          pay.status === 'Paid' 
                            ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                            : 'bg-amber-50 text-amber-600 border-amber-100'
                        }`}>
                          {pay.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-bold mb-6">Tax Breakdown</h3>
            <div className="space-y-6">
              {[
                { label: 'Federal Tax', value: 75, color: 'bg-primary' },
                { label: 'State Tax', value: 15, color: 'bg-emerald-500' },
                { label: 'Insurance', value: 10, color: 'bg-amber-500' },
              ].map((item) => (
                <div key={item.label} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-400">
                    <span>{item.label}</span>
                    <span>{item.value}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.value}%` }}
                      className={`${item.color} h-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card bg-gray-900 text-white border-none shadow-2xl shadow-gray-900/20">
            <CreditCard className="w-8 h-8 text-primary mb-4" />
            <h3 className="text-lg font-bold mb-2">Payout Method</h3>
            <p className="text-sm text-gray-400 mb-6">
              Primary: **** 4421 <br />
              Status: Verified & Active
            </p>
            <div className="flex items-center gap-4 py-4 border-t border-gray-800">
              <div className="flex-1">
                <p className="text-xl font-black">March 28</p>
                <p className="text-[10px] uppercase font-bold tracking-widest text-gray-500">Next Payout Date</p>
              </div>
              <button className="px-4 py-2 bg-primary text-white font-bold rounded-xl text-xs uppercase tracking-widest hover:bg-primary-hover transition-all">
                Modify
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

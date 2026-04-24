/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'Admin' | 'Employee';

export interface User {
  id: string;
  username: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export type EmployeeStatus = 'Active' | 'Onboarding' | 'Offboarding' | 'On Leave';

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: EmployeeStatus;
  joinDate: string;
  avatar?: string;
}

export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  type: 'Annual' | 'Sick' | 'Personal' | 'Maternity';
  startDate: string;
  endDate: string;
  status: LeaveStatus;
  reason: string;
}

export interface Payroll {
  id: string;
  employeeId: string;
  baseSalary: number;
  bonus: number;
  tax: number;
  deductions: number;
  netPay: number;
  status: 'Paid' | 'Pending';
  month: string;
}

export interface KPI {
  id: string;
  employeeId: string;
  label: string;
  value: number; // 0 to 100
  target: number;
}

export type ActivityType = 'Task' | 'Brainstorm' | 'Education';

export interface Activity {
  id: string;
  userId: string;
  userName: string;
  type: ActivityType;
  content: string;
  timestamp: string;
}

export interface DailyLog {
  id: string;
  userId: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  plan?: string;
  summary?: string;
  activities: Activity[];
}

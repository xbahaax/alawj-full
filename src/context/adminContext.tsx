"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { coursesAPI, userAPI } from '@/lib/api'

interface Stats {
  users: number;
  couses: number;
  vues: number;
  teachers: number;
  students: number;
}

interface CourseStats {
  totalCourses: number;
  acceptedCourses: number;
  pendingCourses: number;
  rejectedCourses: number;
}

interface PaymentsStats {
  earning: number;
  depences: number;
  netProfit: number;
  subscriptions: number;
}

interface TeacherRequest {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  date: string;
  grade: string;
}

interface Teacher {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  date: string;
  grade: string;
}

interface Admin {
  name: string;
  email: string;
  phone: string;
  role: string;
  joinDate: string;
}

interface AdminContextType {
  stats: Stats;
  courseStats: CourseStats;
  paymentsStats: PaymentsStats;
  request_teachers: TeacherRequest[];
  admins: Admin[];
  teachers: Teacher[];
}

const adminContext = createContext<AdminContextType | undefined>(undefined);

interface AdminProviderProps {
  children: ReactNode;
}

const AdminProvider: React.FC<AdminProviderProps> = ({ children }) => {
  const [stats, setStats] = useState<Stats>({ users: 0, couses: 0, vues: 0, teachers: 0, students: 0 });
  const [courseStats, setCourseStats] = useState<CourseStats>({ totalCourses: 0, acceptedCourses: 0, pendingCourses: 0, rejectedCourses: 0 });
  const [paymentsStats, setPaymentsStats] = useState<PaymentsStats>({ earning: 0, depences: 0, netProfit: 0, subscriptions: 0 });

  const [request_teachers, setRequestTeachers] = useState<TeacherRequest[]>([])
  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [admins] = useState<Admin[]>([
    {
      name: 'أحمد العلي',
      email: 'admin@example.com',
      phone: '0000000000',
      role: 'مشرف عام',
      joinDate: '2024-01-15',
    },
  ])

  // Fetch admin stats and teachers from API
  useEffect(() => {
    let mounted = true

    const load = async () => {
      try {
        // admin stats
        const statsRes = await fetch('/api/admin/stats')
        if (statsRes.ok) {
          const payload = await statsRes.json()
          if (!mounted) return
          const s = payload.stats || {}
          setStats({
            users: s.users?.total || 0,
            couses: s.courses?.total || 0,
            vues: s.views?.total || 0,
            teachers: s.teachers?.total || 0,
            students: s.students?.total || 0,
          })

          setCourseStats({
            totalCourses: s.courses?.total || 0,
            acceptedCourses: s.courses?.accepted || 0,
            pendingCourses: s.courses?.pending || 0,
            rejectedCourses: s.courses?.rejected || 0,
          })

          setPaymentsStats({
            earning: s.payments?.totalRevenue || 0,
            depences: s.payments?.totalExpense || 0,
            netProfit: (s.payments?.totalRevenue || 0) - (s.payments?.totalExpense || 0),
            subscriptions: s.payments?.subscriptions || 0,
          })
        }

        // teachers list (requests/pending)
        const tRes = await fetch('/api/teachers')
        if (tRes.ok) {
          const tPayload = await tRes.json()
          if (!mounted) return
          const tlist = tPayload.teachers || []
          // Map to local Teacher shape where possible
          setTeachers(
            tlist.map((t: any, idx: number) => ({
              id: t.id || idx,
              name: t.user?.name || t.name || '—',
              email: t.user?.email || t.email || '',
              phone: t.phone || '',
              subject: t.subject || t.speciality || 'عام',
              date: t.createdAt || '',
              grade: t.grade || '—',
            }))
          )

          // For demo: treat a subset as requests
          setRequestTeachers(
            (tlist || []).slice(0, 5).map((t: any, i: number) => ({
              id: t.id || i + 1,
              name: t.user?.name || t.name || '—',
              email: t.user?.email || t.email || '',
              phone: t.phone || '',
              subject: t.subject || 'عام',
              date: t.createdAt || new Date().toISOString(),
              grade: t.grade || '—',
            }))
          )
        }
      } catch (err) {
        console.error('Failed to load admin data', err)
      }
    }

    load()

    return () => {
      mounted = false
    }
  }, [])

  const values: AdminContextType = {
    stats,
    courseStats,
    paymentsStats,
    request_teachers,
    admins,
    teachers,
  };

  return (
    <adminContext.Provider value={values}>{children}</adminContext.Provider>
  );
};

export default AdminProvider;

export const useAdmin = () => {
  const context = useContext(adminContext);
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
};

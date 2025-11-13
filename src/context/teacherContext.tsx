"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { coursesAPI } from '@/lib/api'
import { useSession } from 'next-auth/react'

interface Progress {
  course_id: number;
  grade: number;
  presence: number;
}

interface Student {
  id: number;
  name: string;
  email: string;
  points: number;
  date_of_inscription: string;
  progress: Progress[];
  progress_course?: Progress;
}

interface PlanningItem {
  grade: string;
  course: string;
  sequence: string;
  start: string;
  end: string;
}

interface Notification {
  type: string;
  title: string;
  description: string;
  time: string;
}

interface Course {
  id: number;
  title: string;
  grade: number[];
  done: number;
  total: number;
  number_of_enrolled_students: number;
  students: number[];
}

interface TeacherData {
  students: number;
  actifStudents: number;
  planning: PlanningItem[];
  notifications: Notification[];
  courses: Course[];
}

interface TeacherContextType {
  teacherData: TeacherData;
  getStudentsByCourse: (course_id: number) => Student[];
  getStudentInfo: (student_id: number) => Student | undefined;
  uploadedCourses: any[];
  setUploadedCourses: React.Dispatch<React.SetStateAction<any[]>>;
}

const TeacherContext = createContext<TeacherContextType | undefined>(undefined);

interface TeacherProviderProps {
  children: ReactNode;
}

const TeacherProvider: React.FC<TeacherProviderProps> = ({ children }) => {
  const { data: session } = useSession()
  const [uploadedCourses, setUploadedCourses] = useState<any[]>([]);
  const [students, setStudents] = useState<Student[]>([])
  const [teacherData, setTeacherData] = useState<TeacherData>({
    students: 0,
    actifStudents: 0,
    planning: [],
    notifications: [],
    courses: [],
  })

  useEffect(() => {
    let mounted = true

    const load = async () => {
      try {
        // fetch students
        const sRes = await fetch('/api/students')
        let sList: any[] = []
        if (sRes.ok) {
          const payload = await sRes.json()
          sList = payload.students || []
          if (mounted) {
            setStudents(
              sList.map((s: any) => ({
                id: s.id,
                name: s.name || s.user?.name || s.email,
                email: s.email || s.user?.email,
                points: s.points || 0,
                date_of_inscription: s.createdAt || '',
                progress: s.lessonProgress || [],
              }))
            )
          }
        }

        // fetch courses (teacher's courses if session available)
        const coursesPayload = await coursesAPI.getAll({ teacherId: session?.user?.id })
        const courseList = coursesPayload.courses || []
        if (mounted) {
          setTeacherData((prev) => ({
            ...prev,
            students: sList.length,
            actifStudents: sList.filter((s) => s.active).length || sList.length,
            planning: prev.planning,
            notifications: prev.notifications,
            courses: courseList.map((c: any) => ({
              id: c.id,
              title: c.title,
              grade: c.grade || [1],
              done: c.progressPercent || 0,
              total: c.lessonsCount || 0,
              number_of_enrolled_students: c._count?.enrollments || 0,
              students: (c.enrollments || []).map((en: any) => en.studentId)
            }))
          }))
        }
      } catch (err) {
        console.error('Failed to load teacher data', err)
      }
    }

    load()

    return () => { mounted = false }
  }, [session])

  const getStudentInfo = (student_id: number): Student | undefined =>
    students.find((el) => el.id === student_id);

  // Fixed getStudentsByCourse function
  const getStudentsByCourse = (course_id: number): Student[] => {
    const courses = teacherData.courses.slice();
    const that_course = courses.find((el) => el.id === course_id);

    if (!that_course) return [];

    const courseStudents = that_course.students
      .map((student_id) => {
        const student = getStudentInfo(student_id);
        if (student) {
          // Create a copy of the student object
          const studentWithProgress = { ...student };
          // Add the progress for this specific course
          studentWithProgress.progress_course = student.progress.find(
            (el) => el.course_id === course_id
          );
          return studentWithProgress;
        }
        return null;
      })
      .filter((s): s is Student => s !== null); // Type guard to remove null values

    return courseStudents;
  };

  const values: TeacherContextType = {
    teacherData,
    getStudentsByCourse,
    getStudentInfo,
    uploadedCourses,
    setUploadedCourses,
  };

  return (
    <TeacherContext.Provider value={values}>{children}</TeacherContext.Provider>
  );
};

export default TeacherProvider;

export const useTeacher = () => {
  const context = useContext(TeacherContext);
  if (context === undefined) {
    throw new Error("useTeacher must be used within a TeacherProvider");
  }
  return context;
};


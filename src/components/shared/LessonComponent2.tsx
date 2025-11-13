"use client";

import React from "react";
import { FaLock } from "react-icons/fa6";

interface Lesson {
  id?: string | number;
  title: string;
  duration?: string;
  lessons?: {
    id?: string | number;
    title: string;
  }[];
}

interface LessonComponent2Props {
  lesson: Lesson;
}

const LessonComponent2: React.FC<LessonComponent2Props> = ({ lesson }) => {
  return (
    <div className="rounded-lg bg-white shadow-sm border flex flex-col items-center justify-center py-4 px-6 w-full">
      <div className="w-full flex items-center justify-between">
        <div className="p-4 flex items-center text-black justify-start">
          <FaLock size={25} />
        </div>

        <div className="flex-1 flex flex-col items-start justify-center gap-2 px-4">
          <h3 className="text-xl font-semibold text-gray-900">
            {lesson.title}
          </h3>
          <p className="text-gray-600 text-sm">
            {lesson?.lessons?.length || 0} دروس {"•"}{" "}
            {lesson?.duration || "غير محدد"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default LessonComponent2;

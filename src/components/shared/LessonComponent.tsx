"use client";

import React, { useState, useCallback } from "react";
import { FaFileDownload, FaPlayCircle } from "react-icons/fa";
import { FaCheck, FaFilePdf, FaPlay } from "react-icons/fa6";
import { IoIosArrowDown } from "react-icons/io";
import { useRouter, useParams } from "next/navigation";

const ExamIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={20}
    viewBox="0 0 48 48"
    aria-label="Exam"
  >
    <path
      fill="#717171"
      fillRule="evenodd"
      d="M39 13a3 3 0 0 0-3 3v2h6v-2a3 3 0 0 0-3-3m3 7h-6v16.5l3 4.5l3-4.5zM6 9v30a3 3 0 0 0 3 3h22a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3H9a3 3 0 0 0-3 3m14 6a1 1 0 0 1 1-1h8a1 1 0 1 1 0 2h-8a1 1 0 0 1-1-1m1 3a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2zm-1 10a1 1 0 0 1 1-1h8a1 1 0 1 1 0 2h-8a1 1 0 0 1-1-1m1 3a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2zm-9-3v3h3v-3zm-1-2h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1m6.707-10.293a1 1 0 0 0-1.414-1.414L13 17.586l-1.293-1.293a1 1 0 0 0-1.414 1.414L13 20.414z"
      clipRule="evenodd"
    />
  </svg>
);

interface Lesson {
  id: string | number;
  title: string;
  type: "video" | "pdf" | "exam";
  duration?: string;
  done?: boolean;
}

interface Sequence {
  id: string | number;
  title: string;
  duration?: string;
  lessons?: Lesson[];
}

interface LessonComponentProps {
  sequence: Sequence;
}

const LessonComponent: React.FC<LessonComponentProps> = ({ sequence }) => {
  const params = useParams();
  const course_id = params?.course_id;
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const isAllLessonsDone = useCallback(
    (lessons?: Lesson[]) => {
      return lessons && lessons.every((lesson) => lesson.done);
    },
    []
  );

  const handleToggle = useCallback(() => {
    setOpen((prev) => !prev);
  }, []);

  const handleFileDownload = useCallback(
    (e: React.MouseEvent) => {
      // Prevent the file input from opening and handle download logic
      e.preventDefault();
      console.log("Download file:", sequence?.title);
      // Add your download logic here
    },
    [sequence?.title]
  );

  const handleLessonClick = useCallback(
    (lessonItem: Lesson) => {
      if (!lessonItem.done) {
        router.push(`/student-home/courses/${course_id}/${sequence.id}`);
      }
    },
    [course_id, sequence.id, router]
  );

  return (
    <div className="rounded-lg bg-white flex flex-col items-center justify-center py-4 px-6 w-full">
      <div className="w-full flex items-center justify-between">
        <div className="p-4 flex items-center justify-start">
          {isAllLessonsDone(sequence?.lessons) ? (
            <span className="py-4 px-3 rounded-lg flex items-center justify-center bg-green-100 text-green-600">
              <FaCheck size={15} />
            </span>
          ) : (
            <span className="py-4 px-3 rounded-lg bg-blue-500 text-white flex items-center justify-center">
              <FaPlay size={16} />
            </span>
          )}
        </div>

        <div className="flex-1 flex flex-col items-start justify-center gap-2 px-4">
          <h3 className="text-xl font-semibold text-gray-900">{sequence?.title}</h3>
          <p className="text-gray-600 text-sm">
            {sequence?.lessons?.length || 0} دروس {"•"} {sequence?.duration || "غير محدد"}
          </p>
        </div>

        <button
          onClick={handleToggle}
          className={`text-gray-400 hover:text-gray-600 p-2 rounded-lg transition-all duration-300 hover:bg-gray-50 ${
            open ? "rotate-180" : ""
          }`}
          aria-label={open ? "إخفاء الدروس" : "إظهار الدروس"}
        >
          <IoIosArrowDown size={20} />
        </button>
      </div>

      {open && (
        <div className="w-full p-6 mt-4 pt-4">
          <div className="flex flex-col gap-3">
            {sequence?.lessons?.map((lessonItem, index) => (
              <button
                disabled={lessonItem.done}
                onClick={() => handleLessonClick(lessonItem)}
                key={lessonItem.id || index}
                className={`w-full bg-gray-50 px-4 py-3 rounded-lg flex items-center justify-between hover:bg-gray-100 transition-all hover:scale-105 duration-300 ${
                  lessonItem.done ? "cursor-not-allowed opacity-75" : ""
                }`}
              >
                <div className="flex items-center gap-3 flex-1">
                  {lessonItem.type === "video" ? (
                    <FaPlayCircle className="text-teal-600 flex-shrink-0" size={18} />
                  ) : lessonItem.type === "pdf" ? (
                    <FaFilePdf className="text-red-600 flex-shrink-0" size={18} />
                  ) : (
                    <ExamIcon />
                  )}
                  <span className="text-gray-800 font-medium">{lessonItem?.title}</span>
                </div>

                <div className="flex items-center gap-3 text-gray-500">
                  {lessonItem.type !== "pdf" ? (
                    <>
                      {lessonItem.duration && (
                        <span className="text-sm">{lessonItem.duration}</span>
                      )}
                      <span
                        className={`p-1.5 rounded-full border transition-colors ${
                          lessonItem.done
                            ? "bg-green-500 border-green-500 text-white"
                            : "bg-transparent border-gray-300 text-gray-300"
                        }`}
                      >
                        <FaCheck size={10} />
                      </span>
                    </>
                  ) : (
                    <button
                      onClick={handleFileDownload}
                      className="p-2 rounded-lg hover:bg-gray-200 transition-colors"
                      aria-label="تحميل الملف"
                    >
                      <FaFileDownload size={16} />
                    </button>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LessonComponent;

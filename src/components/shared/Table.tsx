"use client";

import React, { useState } from "react";
import { useTheme } from "@/context/themeContext";
import { motion } from "framer-motion";

interface TableProps {
  head?: string[];
  data: Record<string, any>[];
  rowsPerPage?: number;
}

const Table: React.FC<TableProps> = ({ head, data, rowsPerPage = 10 }) => {
  const { isDark } = useTheme();
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(data.length / rowsPerPage);
  const startIdx = (page - 1) * rowsPerPage;
  const endIdx = startIdx + rowsPerPage;
  const pageData = data.slice(startIdx, endIdx);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      dir="rtl"
      className={`overflow-x-auto w-full my-4 ${isDark ? "text-white" : "text-black"}`}
    >
      <table className="min-w-full text-sm text-right">
        {head && (
          <thead>
            <tr
              dir="rtl"
              className={`${
                isDark
                  ? "bg-gray-700 border-gray-600"
                  : "bg-white border-gray-200"
              } border-y py-3`}
            >
              {head.map((h, i) => (
                <th key={i} className="p-4 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {pageData.map((t, idx) => (
            <tr
              key={(t.txn as string) || idx}
              className={`${
                isDark
                  ? "bg-gray-800 border-gray-600"
                  : "bg-white border-gray-200"
              } border-y`}
            >
              {Object.values(t).map((val, i) => (
                <td key={i} className="p-4">
                  {val as React.ReactNode}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-4">
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className={`px-3 py-1 rounded-lg font-semibold ${
              page === totalPages
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : isDark
                ? "bg-gray-700 text-white"
                : "bg-white text-gray-700"
            }`}
          >
            التالي
          </button>
          {[...Array(totalPages)].map((_, idx) => {
            const pageNum = totalPages - idx;
            return (
              <button
                key={pageNum}
                onClick={() => setPage(pageNum)}
                className={`px-3 py-1 rounded-lg font-semibold border ${
                  page === pageNum
                    ? "bg-teal-500 text-white border-teal-500"
                    : isDark
                    ? "bg-gray-800 text-white border-gray-600"
                    : "bg-white text-gray-700 border-gray-300"
                }`}
              >
                {pageNum}
              </button>
            );
          })}
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className={`px-3 py-1 rounded-lg font-semibold ${
              page === 1
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : isDark
                ? "bg-gray-700 text-white"
                : "bg-white text-gray-700"
            }`}
          >
            السابق
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default Table;

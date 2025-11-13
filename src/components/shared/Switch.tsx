"use client";

import React from "react";

interface SwitchProps {
  isActive: boolean;
  onChange?: (checked: boolean) => void;
}

const Switch: React.FC<SwitchProps> = ({ isActive, onChange }) => {
  return (
    <div className="inline-block">
      <label className="relative inline-block w-12 h-6 text-base">
        <input
          type="checkbox"
          checked={isActive}
          onChange={(e) => onChange?.(e.target.checked)}
          className="opacity-0 w-0 h-0"
        />
        <span
          className={`absolute cursor-pointer inset-0 rounded-full transition-colors duration-300 ${
            isActive ? "bg-[#38A3A5]" : "bg-[#E2E2E4]"
          } before:absolute before:content-[''] before:h-[1.1em] before:w-[1.1em] before:left-[0.3em] before:bottom-[0.2em] before:bg-white before:rounded-full before:transition-transform before:duration-300 ${
            isActive ? "before:translate-x-[1.2em]" : ""
          }`}
        />
      </label>
    </div>
  );
};

export default Switch;

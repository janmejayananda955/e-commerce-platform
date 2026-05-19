import React from "react";
import { profileMenuData } from "../../utils/profileMenuUtils"; // Importing the array created above

export const Dropdown = ({ isOpen }) => {
  // Prevent rendering if the parent hasn't toggled visibility to open
  if (!isOpen) return null;

  return (
    <div className="absolute right-0 top-full pt-2 z-50">
      <div
        className="
        w-72 
        bg-white/80 dark:bg-slate-900/30 backdrop-blur-lg
        border border-white/30 dark:border-slate-700/30
        shadow-[0_10px_30px_0_rgba(0,0,0,0.15)] 
        rounded-2xl p-4
        
        /* Subtle scale-in animation on layout mount */
        animate-[scaleIn_150ms_ease-out_forwards] origin-top-right
      "
      >
        {profileMenuData.map((item, index) => {
          switch (item.type) {
            case "header":
              return (
                <h3
                  key={index}
                  className="text-sm font-bold text-slate-800 dark:text-slate-100 px-3"
                >
                  {item.text}
                </h3>
              );

            case "subtext":
              return (
                <p
                  key={index}
                  className="text-xs text-slate-500 dark:text-slate-400 px-3 mt-0.5 mb-3 leading-relaxed"
                >
                  {item.text}
                </p>
              );

            case "button":
              return (
                <div key={index} className="px-3 mb-2">
                  <button className="w-full bg-[#60a5fa] hover:bg-blue-500 text-white text-xs font-bold py-2 px-4 rounded-lg tracking-wide shadow-sm transition-all duration-200">
                    {item.text.toUpperCase()}
                  </button>
                </div>
              );

            case "divider":
              return (
                <hr
                  key={index}
                  className="my-2.5 border-slate-200/60 dark:border-slate-700/50"
                />
              );

            case "link":
              return (
                <a
                  key={index}
                  href={item.path}
                  className="block text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#60a5fa] dark:hover:text-[#60a5fa] hover:bg-slate-50/50 dark:hover:bg-slate-800/40 px-3 py-1.5 rounded-md transition-all duration-150"
                >
                  {item.text}
                </a>
              );

            default:
              return null;
          }
        })}
      </div>
    </div>
  );
}

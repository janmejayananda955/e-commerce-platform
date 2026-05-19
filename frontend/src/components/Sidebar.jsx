import React, { useState } from "react";
import { NavUtils } from "../utils/navUtils";
import { IoSearch } from "react-icons/io5";
import { HiOutlineBars3 } from "react-icons/hi2"; // Standardizing icon location
import { FaAngleDown, FaAngleRight } from "react-icons/fa6";

// --- SIDEBAR COMPONENT ---
// Receives state controls to toggle closing actions smoothly
export const Sidebar = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  const [openIndex, setOpenIndex] = useState(null);
  const navIcons = NavUtils.navIcons;

  return (
    <div
      className={`fixed top-0 left-0 h-screen w-2/3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-r border-slate-200 dark:border-slate-800 z-50
         ${isOpen ? "flex" : "lg:hidden"} flex-col p-5 transition-all duration-300`}
    >
      {/* Sidebar Showcase Bottom Banner Slot */}
      <div className="w-full">
        <div
          className="relative w-full overflow-hidden h-28 bg-linear-to-br from-purple-400 to-indigo-500 
        rounded-lg flex items-center justify-center p-3 text-center shadow-sm"
        >
          <span className="text-xs font-bold uppercase tracking-wide">
            Special Dynamic Showcase Offer!
          </span>
          {/* <img src="" alt="" className="absolute inset-0 w-full h-full object-cover" /> */}
        </div>
      </div>

      {/* Sidebar Layout Top Content */}
      <div className="flex flex-col gap-6 w-full">
        {/* Links display dynamically inside mobile Sidebar (Visible only when smaller than desktop breakpoint) */}
        <div className="lg:hidden block mt-3">
          <ul className="flex flex-col gap-4 text-sm font-semibold tracking-wider">
            {NavUtils.links.map((item, id) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(openIndex === id ? null : id)}
                  className="w-full text-left py-2 px-3 font-bold text-slate-800 dark:text-slate-200 rounded-lg flex flex-row justify-between items-center hover:text-[#60a5fa] dark:hover:text-[#60a5fa] active:bg-[#2563eb]/20 active:scale-98 transition-all duration-200"
                >
                  {item.toUpperCase()}
                  <span>
                    {openIndex === id ? <FaAngleDown /> : <FaAngleRight />}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
    </div>
  );
};

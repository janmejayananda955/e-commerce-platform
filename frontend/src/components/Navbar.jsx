import React, { useState } from "react";
import { NavUtils } from "../utils/navUtils";
import { IoSearch, IoMoonOutline, IoSunnyOutline } from "react-icons/io5";
import { HiOutlineBars3 } from "react-icons/hi2";
import { Sidebar } from "./Sidebar";
import { Dropdown } from "./ui/dropdown";
import { useTheme } from "../theme/useTheme";
const Navbar = () => {
  const [sidebar, setSidebar] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const navIcons = NavUtils.navIcons;
  const ProfileIcon = navIcons.profile.icon;

  return (
    <>
      <div
        className="relative m-2 sm:mx-5 backdrop-blur-md flex justify-between items-center px-6 border
       border-white/25 shadow-[0_4px_20px_0_rgba(0,0,0,0.1)] rounded-full h-14 z-40 "
      >
        {/* Left Side: Menu Trigger & Brand Logo */}
        <div className="flex items-center font-black gap-3">
          <button
            onClick={() => setSidebar(!sidebar)}
            className="lg:hidden block text-2xl transition-colors focus:outline-none p-1"
            aria-label="Toggle navigation drawer"
          >
            <HiOutlineBars3 />
          </button>

          <a
            href="#"
            className="text-3xl flex flex-row items-center justify-center tracking-tight pb-1"
          >
            <span className="text-[#60a5fa]">L</span>
            <span>ogo</span>
          </a>
        </div>

        {/* Center-Left Side: Dynamic Horizontal Nav Links (Hidden automatically on smaller screens) */}
        <div className="hidden lg:flex items-center">
          <ul className="flex items-center gap-6 text-[.8rem] font-semibold tracking-wider">
            {NavUtils.links.map((item, id) => (
              <li key={id}>
                <a
                  href="#"
                  className="hover:text-[#60a5fa]  transition-colors duration-200"
                >
                  {item.toUpperCase()}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Center-Right Side: Searchbar Wrapper Container */}
        <div
          className="md:flex items-center gap-2 px-4 py-1.5 border rounded-full w-60 transition-all duration-200 shadow-sm dark:shadow-lg/20
          hidden
          "
        >
          <IoSearch className=" text-lg shrink-0" />
          <input
            type="text"
            placeholder="Search for product"
            className="w-full bg-transparent text-sm border-none outline-none focus:outline-none focus:ring-0 p-0"
          />
        </div>

        {/* Right Side: Utility Action Controls */}
        <div className="flex items-center gap-5 ">
          {/* Profile Control */}
          <div
            title={navIcons.profile.name}
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
            className="hidden sm:flex flex-col items-center justify-center group relative"
          >
            <span className="text-sm group-hover:text-[#60a5fa] transition-colors duration-200">
              <ProfileIcon />
            </span>
            <span className="text-[10px] font-medium tracking-wide mt-0.5">
              {navIcons.profile.name}
            </span>
            
            <Dropdown isOpen={showDropdown} />
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex flex-col items-center justify-center cursor-pointer group focus:outline-none"
            title="Toggle Theme"
          >
            <span className="text-sm group-hover:text-[#60a5fa] transition-colors duration-200">
              {theme === "dark" ? <IoSunnyOutline /> : <IoMoonOutline />}
            </span>
            <span className="text-[10px] font-medium tracking-wide mt-0.5">
              THEME
            </span>
          </button>
          {/* Wishlist & Bag Anchors */}
          {["wishlist", "bag"].map((key) => {
            const { icon: Icon, name } = navIcons[key];
            return (
              <a
                href="#"
                key={key}
                title={name}
                className={`${key === "wishlist" ? "hidden sm:flex" : "flex"} flex-col items-center justify-center cursor-pointer group`}
              >
                <span className="text-sm group-hover:text-[#60a5fa] transition-colors duration-200">
                  <Icon />
                </span>
                <span className="text-[10px] font-medium tracking-wide mt-0.5">
                  {name}
                </span>
              </a>
            );
          })}
        </div>
      </div>
      <div className="flex">
        {/* Center-Right Side: Searchbar Wrapper Container */}
        <div
          className="flex items-center gap-2 px-4 py-1.5 mx-2 sm:mx-5 border rounded-full w-screen transition-all duration-200 md:hidden shadow-sm dark:shadow-lg/20
          "
        >
          <IoSearch className=" text-lg shrink-0" />
          <input
            type="text"
            placeholder="Search for product"
            className="w-full bg-transparent text-sm border-none outline-none focus:outline-none focus:ring-0 p-0"
          />
        </div>
      </div>
      {/* Render Slideout Overlay Menu Safely */}
      <Sidebar isOpen={sidebar} onClose={() => setSidebar(false)} />

      {/* Background Dimmer Overlay when Sidebar is open */}
      {sidebar && (
        <div
          className="fixed lg:hidden inset-0 bg-black/20 backdrop-blur-xs z-40 transition-opacity"
          onClick={() => setSidebar(false)}
        />
      )}
    </>
  );
};

export default Navbar;

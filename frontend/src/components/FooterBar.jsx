import React from "react";
import {
  IoGridOutline,
  IoHeartOutline,
  IoPersonOutline,
} from "react-icons/io5";
const footerLinks = [
  { icon: <IoGridOutline />, label: "Home" },
  { icon: <IoHeartOutline />, label: "Wishlist" },
  { icon: <IoPersonOutline />, label: "Profile" },
];

const FooterBar = () => {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-black/10 border-t border-black/10 dark:border-white/10 sm:hidden transition-colors duration-300"
      aria-label="Bottom navigation"
    >
      <div className="grid grid-cols-3">
        {footerLinks.map((link, index) => (
          <a
            key={index}
            href="#"
            className="flex flex-col items-center justify-center py-3 text-[1rem] text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-[#60a5fa] transition-colors"
          >
            <span>{link.icon}</span>
            <span className="mt-1 font-medium">{link.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
};

export default FooterBar;

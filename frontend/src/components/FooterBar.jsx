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
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-black/10 sm:hidden"
      aria-label="Bottom navigation"
    >
      <div className="grid grid-cols-3">
        {footerLinks.map((link, index) => (
          <a
            key={index}
            href="#"
            className="flex flex-col items-center justify-center py-3 text-[1rem]  hover:text-blue-600 transition-colors"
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

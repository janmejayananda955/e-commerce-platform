export const profileMenuData = [
  // Section 1: Welcome & Auth
  { type: "header", text: "Welcome" },
  { type: "subtext", text: "To access account and manage orders" },
  { type: "button", text: "Login / Signup", action: "AUTH" },
  
  { type: "divider" },

  // Section 2: Core User Actions
  { type: "link", text: "Orders", path: "/my/orders" },
  { type: "link", text: "Wishlist", path: "/my/wishlist" },
  { type: "link", text: "Gift Cards", path: "/gift-cards" },
  { type: "link", text: "Contact Us", path: "/contact-us" },

  { type: "divider" },

  // Section 3: Accounts & Saved Details
  { type: "link", text: "Myntra Credit", path: "/my/credit" },
  { type: "link", text: "Coupons", path: "/my/coupons" },
  { type: "link", text: "Saved Cards", path: "/my/saved-cards" },
  { type: "link", text: "Saved VPA", path: "/my/vpa" },
  { type: "link", text: "Saved Addresses", path: "/my/addresses" }
];

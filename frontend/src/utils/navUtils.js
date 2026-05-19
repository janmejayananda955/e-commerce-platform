import { IoBag, IoHeart, IoPerson } from "react-icons/io5";

export const NavUtils = {
  links: ["all", "men", "woman", "kids", "footware"],
  navIcons: {
    profile: {
      icon: IoPerson,
      name: "Profile",
    },
    wishlist: {
      icon: IoHeart,
      name: "Wishlist",
    },
    bag: {
      icon: IoBag,
      name: "Cart",
    },
  },
};


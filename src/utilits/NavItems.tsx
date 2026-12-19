import { categoresiList } from "../api/categoryApi";

export const menuList = [
  {
    title: "Home",
    link: "/",
  },
  {
    title: "Shop",
    link: "/shop",
    subMenu: categoresiList,
  },

  {
    title: "About",
    link: "/about",
  },
  {
    title: "Blogs",
    link: "/blog",
  },
  { 
    title: "Contact us",
    link: "/contact",
  },
];

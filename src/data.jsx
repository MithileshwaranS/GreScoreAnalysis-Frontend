import {
    FaHome,
    FaUser,
    FaCog,
    FaEnvelope,
    FaBell,
    FaChartLine,
    FaCalendar,
    FaBook,
    FaFile,
    FaSearch,
    FaHeart,
    FaStar,
    FaQuestionCircle,
  } from "react-icons/fa";
  
  import { Link } from "react-router-dom";

  export const menuItems = [
    { icon: <FaHome />, text: "Home", path: "/dashboard/home" },
    { icon: <FaUser />, text: "Profile", path: "/dashboard/profile" },
    // { icon: <FaCog />, text: "Settings", path: "/dashboard/settings" },
    // { icon: <FaEnvelope />, text: "Messages", path: "/dashboard/messages" },
    // { icon: <FaBell />, text: "Notifications", path: "/dashboard/notifications" },
    { icon: <FaChartLine />, text: "Analytics", path: "analytics" },
    // { icon: <FaCalendar />, text: "Calendar", path: "/calendar" },
    // { icon: <FaBook />, text: "Library", path: "/library" },
    // { icon: <FaFile />, text: "Documents", path: "/documents" },
    // { icon: <FaSearch />, text: "Search", path: "/search" },
    // { icon: <FaHeart />, text: "Favorites", path: "/favorites" },
    // { icon: <FaStar />, text: "Starred", path: "/starred" },
    // { icon: <FaQuestionCircle />, text: "Help", path: "/help" },
  ];
  
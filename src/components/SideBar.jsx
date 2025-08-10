import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaBars } from "react-icons/fa";
import { menuItems } from "../data";
import NavItem from "./NavItem";
import { Tooltip } from "react-tooltip";
import { Outlet } from "react-router-dom";

function SideBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <motion.div
        initial={{ width: 60 }}
        animate={{ width: isOpen ? 240 : 60 }}
        transition={{ duration: 0.4 }}
        className="bg-gray-900 text-white p-4 flex flex-col gap-6 h-screen"
      >
        {/* Bars Icon */}
        <button className="text-xl mb-4" onClick={() => setIsOpen((prev) => !prev)}>
          <FaBars />
        </button>

        {/* Menu Items */}
        <nav className={`flex flex-col gap-11 h-full overflow-y-auto ${!isOpen && "no-scrollbar"}`}>
          {menuItems.map((item, index) => (
            <NavItem key={index} icon={item.icon} text={item.text} path={item.path} isOpen={isOpen} />
          ))}
        </nav>
      </motion.div>

      {/* Tooltip for collapsed sidebar */}
      {!isOpen && <Tooltip id="sidebar-tooltip" offset={40} />}

      {/* Content Area */}
      <div className="flex-1 h-screen bg-gray-50 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
}

export default SideBar;

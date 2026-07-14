import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Share2,
  Code2,
  BarChart3,
  Info
} from "lucide-react";

export default function Sidebar() {
  const menu = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "Input Graph", icon: Share2, path: "/input" },
    { name: "Algorithms", icon: Code2, path: "/algorithms" },
    { name: "Results", icon: BarChart3, path: "/results" },
    { name: "About Project", icon: Info, path: "/about" }
  ];

  return (
    <div className="w-64 h-screen p-4 bg-gradient-to-b from-[#020617] to-[#020617]/80 border-r border-white/10 flex flex-col justify-between">

      {/* TOP */}
      <div>
        {/* LOGO */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-cyan-500/20 text-cyan-400 text-xl">
            ⚡
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">HSPS</h1>
            <p className="text-xs text-gray-400">Hybrid System</p>
          </div>
        </div>

        {/* MENU */}
        <div className="space-y-2">
          {menu.map((item, index) => (
            <NavLink key={index} to={item.path}>
              {({ isActive }) => (
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer
                    ${isActive
                      ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 shadow-lg shadow-cyan-500/20"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                >
                  <item.icon size={18} />
                  <span>{item.name}</span>
                </motion.div>
              )}
            </NavLink>
          ))}
        </div>
      </div>

      {/* BOTTOM CARD */}
      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-4">
        <p className="text-sm text-gray-400 mb-3">Algorithm Powered</p>

        <div className="flex gap-2">
          <span className="w-3 h-3 bg-cyan-400 rounded-full"></span>
          <span className="w-3 h-3 bg-orange-400 rounded-full"></span>
          <span className="w-3 h-3 bg-purple-400 rounded-full"></span>
        </div>
      </div>

    </div>
  );
}
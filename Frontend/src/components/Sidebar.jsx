import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  PlusCircle,
  CalendarDays,
  ListTodo,
  Settings,
  HelpCircle,
} from "lucide-react";

const Sidebar = () => {
  const location = useLocation();

  const navigation = [
    {
      name: "Dashboard",
      path: "/",
      icon: <LayoutDashboard className="w-5 h-5" />,
    },
    {
      name: "Add Event",
      path: "/add-event",
      icon: <PlusCircle className="w-5 h-5" />,
    },
    {
      name: "My Events",
      path: "/my-events",
      icon: <ListTodo className="w-5 h-5" />,
    },
    {
      name: "Calendar",
      path: "/calendar",
      icon: <CalendarDays className="w-5 h-5" />,
    },
  ];

  const bottomNavigation = [
    {
      name: "Settings",
      path: "/settings",
      icon: <Settings className="w-5 h-5" />,
    },
    {
      name: "Help",
      path: "/help",
      icon: <HelpCircle className="w-5 h-5" />,
    },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 border-r border-slate-800/50">
      <div className="flex-1 py-6">
        <nav className="px-3 space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative ${
                  isActive
                    ? "bg-gradient-to-r from-blue-500/20 to-violet-500/20 text-blue-400"
                    : "text-slate-400 hover:text-blue-400 hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-violet-500/10"
                }`}
              >
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-violet-500/10 rounded-xl" />
                )}
                <div
                  className={`relative ${
                    isActive
                      ? "text-blue-400"
                      : "text-slate-400 group-hover:text-blue-400"
                  }`}
                >
                  {item.icon}
                </div>
                <span className="text-sm font-medium relative">
                  {item.name}
                </span>
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-blue-500 to-violet-500 rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Navigation */}
      <div className="p-3 border-t border-slate-800/50">
        <nav className="space-y-1">
          {bottomNavigation.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative ${
                  isActive
                    ? "bg-gradient-to-r from-blue-500/20 to-violet-500/20 text-blue-400"
                    : "text-slate-400 hover:text-blue-400 hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-violet-500/10"
                }`}
              >
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-violet-500/10 rounded-xl" />
                )}
                <div
                  className={`relative ${
                    isActive
                      ? "text-blue-400"
                      : "text-slate-400 group-hover:text-blue-400"
                  }`}
                >
                  {item.icon}
                </div>
                <span className="text-sm font-medium relative">
                  {item.name}
                </span>
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-blue-500 to-violet-500 rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;

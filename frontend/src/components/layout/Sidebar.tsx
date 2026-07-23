import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  Bookmark,
  FileText,
  FolderOpen,
  User,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Jobs",
    path: "/jobs",
    icon: Briefcase,
  },
  {
    name: "Saved Jobs",
    path: "/saved-jobs",
    icon: Bookmark,
  },
  {
    name: "Applications",
    path: "/applications",
    icon: FolderOpen,
  },
  {
    name: "Resume Generator",
    path: "/resume-generator",
    icon: FileText,
  },
  {
    name: "Profile",
    path: "/profile",
    icon: User,
  },
];

const Sidebar = () => {
  return (
    <aside className="w-64 h-screen bg-white border-r shadow-sm fixed left-0 top-0">
      <div className="p-6 border-b">
        <h1 className="text-2xl font-bold text-blue-600">
          CareerPilot AI
        </h1>
      </div>

      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
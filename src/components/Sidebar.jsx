import { NavLink } from "react-router-dom";
import { LayoutDashboard, FolderKanban, CheckSquare, Users, Settings } from "lucide-react";

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
      isActive
        ? "bg-blue-100 text-blue-600 font-semibold"
        : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
    }`;

  return (
    <div className="w-64 bg-white border-r p-5 flex flex-col">
      <h1 className="text-2xl font-bold mb-10">StackPilot</h1>

      <nav className="flex flex-col gap-2">
        <NavLink to="/" className={linkClass}>
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink to="/projects" className={linkClass}>
          <FolderKanban size={18} />
          Projects
        </NavLink>

        <NavLink to="/tasks" className={linkClass}>
          <CheckSquare size={18} />
          Tasks
        </NavLink>

        <NavLink to="/team" className={linkClass}>
          <Users size={18} />
          Team
        </NavLink>

        <NavLink to="/settings" className={linkClass}>
          <Settings size={18} />
          Settings
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
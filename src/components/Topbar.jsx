import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 bg-white shadow-md p-5">
      <h1 className="text-2xl font-bold mb-8">StackPilot</h1>

      <nav className="flex flex-col gap-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-blue-600 font-semibold"
              : "text-gray-600 hover:text-blue-600"
          }
        >
          Dashboard
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
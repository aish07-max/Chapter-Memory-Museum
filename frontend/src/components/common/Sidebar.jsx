import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  BarChart3,
  PenSquare,
  Clock3,
  LogOut,
} from "lucide-react";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const links = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Timeline",
      path: "/timeline",
      icon: <CalendarDays size={20} />,
    },
    {
      name: "Scrapbook",
      path: "/scrapbook",
      icon: <BookOpen size={20} />,
    },
    {
      name: "Analytics",
      path: "/analytics",
      icon: <BarChart3 size={20} />,
    },
    {
      name: "Story",
      path: "/story",
      icon: <PenSquare size={20} />,
    },
    {
      name: "Time Capsule",
      path: "/capsule",
      icon: <Clock3 size={20} />,
    },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-slate-900 border-r border-slate-800 flex flex-col">

      <div className="text-4xl font-bold text-cyan-400 p-8">
        📖 Chapter
      </div>

      <nav className="flex-1 px-4">

        {links.map((item) => (

          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-5 py-4 rounded-xl mb-2 transition
            ${
              location.pathname === item.path
                ? "bg-cyan-500 text-white"
                : "hover:bg-slate-800"
            }`}
          >
            {item.icon}
            {item.name}
          </Link>

        ))}

      </nav>

      <div className="p-5">

        <button
          onClick={logout}
          className="w-full bg-red-500 hover:bg-red-600 rounded-xl py-3 font-bold flex justify-center items-center gap-2"
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;
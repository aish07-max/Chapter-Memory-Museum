import { Outlet } from "react-router-dom";
import Sidebar from "../components/common/Sidebar";

function MainLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white flex">

      <Sidebar />

      <main className="ml-72 w-full p-10">
        <Outlet />
      </main>

    </div>
  );
}

export default MainLayout;
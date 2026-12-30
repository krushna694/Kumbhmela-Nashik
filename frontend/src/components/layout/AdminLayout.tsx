import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, CalendarDays, MapPin, LogOut } from "lucide-react";

function AdminLayout() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="hidden w-64 shrink-0 bg-gray-950 text-white md:block">
        <div className="border-b border-gray-800 px-6 py-6">
          <h1 className="text-xl font-bold">Kumbhmela Admin</h1>
          <p className="mt-1 text-xs text-gray-400">Management Portal</p>
        </div>

        <nav className="space-y-2 p-4">
          <NavLink
            to="/admin"
            end
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm hover:bg-gray-800"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/events"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm hover:bg-gray-800"
          >
            <CalendarDays size={18} />
            Events
          </NavLink>

          <NavLink
            to="/admin/places"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm hover:bg-gray-800"
          >
            <MapPin size={18} />
            Places
          </NavLink>
        </nav>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b bg-white px-6 py-4">
          <h2 className="font-semibold text-gray-800">Administration</h2>

          <button
            type="button"
            onClick={() => navigate("/admin/login")}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-red-600"
          >
            <LogOut size={17} />
            Login screen
          </button>
        </header>

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;

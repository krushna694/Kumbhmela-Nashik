import { CalendarDays, MapPin, Megaphone, Image } from "lucide-react";

const modules = [
  {
    title: "Events",
    description: "Manage events and schedules.",
    icon: CalendarDays,
  },
  { title: "Places", description: "Manage important locations.", icon: MapPin },
  {
    title: "Announcements",
    description: "Manage public announcements.",
    icon: Megaphone,
  },
  {
    title: "Media",
    description: "Manage website images and media.",
    icon: Image,
  },
];

function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>

      <p className="mt-2 text-gray-600">
        Manage public information displayed on the Kumbhmela Nashik portal.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {modules.map((module) => {
          const Icon = module.icon;

          return (
            <div
              key={module.title}
              className="rounded-xl border border-gray-200 bg-white p-6"
            >
              <Icon size={26} className="text-orange-600" />

              <h2 className="mt-4 font-semibold text-gray-900">
                {module.title}
              </h2>

              <p className="mt-2 text-sm text-gray-600">{module.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AdminDashboardPage;

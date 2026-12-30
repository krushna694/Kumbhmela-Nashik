import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Compass,
  BookOpen,
} from "lucide-react";

const quickLinks = [
  {
    title: "Kumbh Places",
    description: "Explore important Kumbh locations and visitor facilities.",
    path: "/places",
    icon: MapPin,
  },
  {
    title: "Nearby Attractions",
    description:
      "Discover temples, forts, nature spots and sightseeing destinations.",
    path: "/attractions",
    icon: Compass,
  },
  {
    title: "Events",
    description: "Explore Kumbh-related events and programmes.",
    path: "/events",
    icon: CalendarDays,
  },
  {
    title: "Visitor Guide",
    description: "Find useful information to plan your visit.",
    path: "/visitor-guide",
    icon: BookOpen,
  },
];

function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-orange-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-950 via-orange-900/95 to-orange-800/70" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-32">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-orange-300">
              Faith • Culture • Tradition
            </p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Experience the
              <span className="block text-orange-300">Spirit of Kumbh</span>
              in Nashik
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-orange-100">
              Discover Nashik and Trimbakeshwar through a digital visitor
              information platform covering important places, attractions,
              events and visitor facilities.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/places"
                className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-400"
              >
                Explore Kumbh Places
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/visitor-guide"
                className="rounded-lg border border-orange-200/50 px-6 py-3 font-semibold text-white hover:bg-white/10"
              >
                Visitor Guide
              </Link>
            </div>
          </div>

          <div className="flex min-h-72 items-center justify-center rounded-3xl border border-orange-300/20 bg-white/5 p-10 backdrop-blur-sm">
            <div className="text-center">
              <MapPin size={54} className="mx-auto text-orange-300" />
              <h2 className="mt-5 text-2xl font-semibold">
                Nashik – Trimbakeshwar
              </h2>
              <p className="mt-2 text-orange-200">Maharashtra, India</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="font-semibold uppercase tracking-widest text-orange-600">
            Explore the Portal
          </p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900">
            Everything You Need to Know
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            Explore useful information and discover the important destinations
            and experiences around Nashik and Trimbakeshwar.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className="group rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <Icon size={24} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-600">
                  Explore <ArrowRight size={16} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default HomePage;

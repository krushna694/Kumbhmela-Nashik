import { Compass } from "lucide-react";

function AttractionsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 text-orange-600">
        <Compass size={28} />
        <span className="font-semibold uppercase tracking-widest">
          Discover Nashik
        </span>
      </div>

      <h1 className="mt-4 text-4xl font-bold text-gray-900">
        Nearby Attractions
      </h1>

      <p className="mt-5 max-w-2xl leading-7 text-gray-600">
        Discover temples, forts, rivers, waterfalls, nature destinations and
        other sightseeing locations around Nashik.
      </p>

      <div className="mt-10 rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-12 text-center">
        <p className="font-medium text-gray-700">
          Attraction listings will appear here.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Attraction information will be loaded from the backend.
        </p>
      </div>
    </section>
  );
}

export default AttractionsPage;

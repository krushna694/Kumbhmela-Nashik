import { CalendarDays } from "lucide-react";

function EventsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 text-orange-600">
        <CalendarDays size={28} />
        <span className="font-semibold uppercase tracking-widest">
          What's Happening
        </span>
      </div>

      <h1 className="mt-4 text-4xl font-bold text-gray-900">
        Events and Programmes
      </h1>

      <p className="mt-5 max-w-2xl leading-7 text-gray-600">
        Find information about Kumbh-related events, cultural programmes and
        officially announced schedules.
      </p>

      <div className="mt-10 rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-12 text-center">
        <p className="font-medium text-gray-700">
          Published events will appear here.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Event dates and schedules will come from verified content.
        </p>
      </div>
    </section>
  );
}

export default EventsPage;

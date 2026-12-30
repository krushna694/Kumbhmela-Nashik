import { BookOpen, Bus, Hotel, Hospital, ShieldCheck } from "lucide-react";

const sections = [
  {
    title: "Transportation",
    description: "Travel and transport information.",
    icon: Bus,
  },
  {
    title: "Accommodation",
    description: "Visitor accommodation information.",
    icon: Hotel,
  },
  {
    title: "Medical Facilities",
    description: "Information about medical facilities.",
    icon: Hospital,
  },
  {
    title: "Police Directory",
    description: "Police station and contact directory.",
    icon: ShieldCheck,
  },
];

function VisitorGuidePage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 text-orange-600">
        <BookOpen size={28} />
        <span className="font-semibold uppercase tracking-widest">
          Plan Your Visit
        </span>
      </div>

      <h1 className="mt-4 text-4xl font-bold text-gray-900">Visitor Guide</h1>

      <p className="mt-5 max-w-2xl leading-7 text-gray-600">
        Access useful information about travel, accommodation and visitor
        facilities in the Nashik region.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <div
              key={section.title}
              className="rounded-xl border border-gray-200 p-6"
            >
              <Icon size={28} className="text-orange-600" />
              <h2 className="mt-4 font-semibold text-gray-900">
                {section.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                {section.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default VisitorGuidePage;

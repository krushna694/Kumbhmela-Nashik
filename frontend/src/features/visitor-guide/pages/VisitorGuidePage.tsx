import {
  BookOpen,
  Bus,
  Hotel,
  Hospital,
  ShieldCheck,
  MapPin,
  Info,
  ArrowRight,
  Navigation,
  ClipboardList,
  Clock,
} from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "Transportation",
    description:
      "Explore general travel information and transportation options for reaching Nashik and Trimbakeshwar.",
    icon: Bus,
    label: "Travel Information",
  },
  {
    title: "Accommodation",
    description:
      "Find information about accommodation options and stay arrangements in the Nashik region.",
    icon: Hotel,
    label: "Stay Information",
  },
  {
    title: "Medical Facilities",
    description:
      "Access information about hospitals, healthcare facilities and medical services in the region.",
    icon: Hospital,
    label: "Healthcare Directory",
  },
  {
    title: "Police Directory",
    description:
      "Find verified police station information and publicly available contact details.",
    icon: ShieldCheck,
    label: "Public Directory",
  },
];

const visitorTips = [
  {
    icon: ClipboardList,
    title: "Plan Ahead",
    description:
      "Review available travel and accommodation information before beginning your journey.",
  },
  {
    icon: Navigation,
    title: "Know Your Destination",
    description:
      "Check destination locations and route information before travelling.",
  },
  {
    icon: Clock,
    title: "Check Official Updates",
    description:
      "Look for verified announcements about arrangements, access and visitor guidance.",
  },
];

function VisitorGuidePage() {
  return (
    <main className="min-h-screen bg-[#fffaf4]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-100 via-[#fff7ed] to-amber-50">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-orange-200/40 blur-3xl" />

        <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/70 px-4 py-2 text-sm font-semibold text-orange-700">
              <BookOpen size={17} />
              PLAN YOUR VISIT
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
              Your Guide to
              <span className="block text-orange-600">Nashik Kumbh 2027</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-stone-600 sm:text-lg">
              Prepare for your visit to Nashik and Trimbakeshwar with useful
              information about transportation, accommodation, healthcare
              facilities and important public directories.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#visitor-information"
                className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
              >
                Explore Visitor Information
                <ArrowRight size={17} />
              </a>

              <Link
                to="/places"
                className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-6 py-3 text-sm font-bold text-orange-700 transition hover:bg-orange-50"
              >
                Explore Kumbh Places
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
              Visitor Information
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-stone-900 sm:text-4xl">
              Everything you need to prepare for your journey
            </h2>

            <p className="mt-5 leading-8 text-stone-600">
              Visiting Nashik during Kumbh Mela requires proper planning.
              Understanding available travel options, accommodation, healthcare
              facilities and public services can help visitors prepare for their
              journey.
            </p>

            <p className="mt-4 leading-8 text-stone-600">
              This guide brings important visitor information together in one
              place. Directory details will be added after verification from
              reliable sources.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-700 via-orange-600 to-amber-500 p-8 text-white sm:p-10">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border-[25px] border-white/10" />

            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                <MapPin size={30} />
              </div>

              <h3 className="mt-7 text-2xl font-bold">
                Explore Nashik & Trimbakeshwar
              </h3>

              <p className="mt-4 text-sm leading-7 text-orange-50">
                Discover important religious destinations, cultural heritage and
                visitor information across the Nashik region.
              </p>

              <Link
                to="/attractions"
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-orange-100"
              >
                Discover Nearby Attractions
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Information Categories */}
      <section
        id="visitor-information"
        className="border-y border-orange-100 bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
              Essential Directories
            </p>

            <h2 className="mt-3 text-3xl font-bold text-stone-900">
              Visitor Facilities & Services
            </h2>

            <p className="mt-4 leading-7 text-stone-600">
              Explore the main information categories designed to help visitors
              prepare for their stay in Nashik.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {sections.map((section, index) => {
              const Icon = section.icon;

              return (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                  }}
                  className="group rounded-2xl border border-orange-100 bg-[#fffaf4] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-700 transition group-hover:bg-orange-600 group-hover:text-white">
                      <Icon size={27} />
                    </div>

                    <span className="rounded-full bg-orange-100/70 px-3 py-1.5 text-xs font-semibold text-orange-700">
                      {section.label}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-stone-900">
                    {section.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-stone-600">
                    {section.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 border-t border-orange-100 pt-5 text-sm font-semibold text-orange-700">
                    Information directory
                    <ArrowRight size={16} />
                  </div>
                </motion.div>
              );
            })}
          </div>

          <p className="mt-7 text-center text-xs leading-6 text-stone-500">
            Detailed listings and contact information will be published after
            verification.
          </p>
        </div>
      </section>

      {/* Visitor Tips */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="mb-10 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
            Before You Travel
          </p>

          <h2 className="mt-3 text-3xl font-bold text-stone-900">
            Helpful Visitor Guidance
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {visitorTips.map((tip, index) => {
            const Icon = tip.icon;

            return (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                className="rounded-2xl border border-orange-100 bg-white p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                  <Icon size={24} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-stone-900">
                  {tip.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-stone-600">
                  {tip.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Information Notice */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10">
        <div className="rounded-3xl border border-orange-200 bg-orange-50 p-7 sm:p-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
              <Info size={25} />
            </div>

            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-orange-700">
                Information & Verification
              </p>

              <h2 className="mt-2 text-2xl font-bold text-stone-900">
                Reliable information matters
              </h2>

              <p className="mt-3 max-w-3xl leading-8 text-stone-600">
                Visitor arrangements and public facility details may change.
                Information published in this portal should be checked against
                official or verified sources. Contact details, addresses and
                service information will be included only after verification.
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-orange-700">
                <ShieldCheck size={16} />
                Verified visitor information
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10">
        <div className="rounded-3xl bg-gradient-to-r from-orange-700 to-orange-500 px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Discover the spiritual heritage of Nashik
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-orange-50 sm:text-base">
            Explore temples, historic places and cultural destinations across
            Nashik and neighbouring regions.
          </p>

          <Link
            to="/attractions"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold !text-orange-700 transition hover:bg-orange-50"
          >
            Explore Attractions
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default VisitorGuidePage;

import {
  CalendarDays,
  Church,
  BookOpen,
  Music2,
  Users,
  BellRing,
  Info,
  ArrowRight,
} from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

const activityCategories = [
  {
    icon: Church,
    title: "Religious Ceremonies",
    description:
      "Traditional worship, sacred rituals and religious observances associated with Kumbh Mela.",
  },
  {
    icon: BookOpen,
    title: "Spiritual Discourses",
    description:
      "Opportunities to learn from spiritual teachings, discussions and religious gatherings.",
  },
  {
    icon: Music2,
    title: "Cultural Activities",
    description:
      "Traditional devotional music, bhajans, kirtans and cultural expressions.",
  },
  {
    icon: Users,
    title: "Community Gatherings",
    description:
      "Gatherings that bring pilgrims, visitors and communities together during the festival.",
  },
];

function EventsPage() {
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
              <CalendarDays size={17} />
              KUMBH MELA PROGRAMME
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
              Events & <span className="text-orange-600">Activities</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-stone-600 sm:text-lg">
              Explore the religious, spiritual and cultural activities
              associated with Nashik Kumbh Mela 2027. Stay informed as
              officially verified programme details become available.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
              About the Programme
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-stone-900 sm:text-4xl">
              Experience the spiritual and cultural atmosphere of Kumbh
            </h2>

            <p className="mt-5 leading-8 text-stone-600">
              Nashik Kumbh Mela is a major religious gathering where pilgrims
              and visitors come together for spiritual observances and
              traditional activities. The programme may include religious
              ceremonies, spiritual gatherings, devotional music and cultural
              activities.
            </p>

            <p className="mt-4 leading-8 text-stone-600">
              Detailed event information will be published on this portal after
              it is officially announced and verified.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-700 via-orange-600 to-amber-500 p-8 text-white sm:p-10">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border-[25px] border-white/10" />

            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                <CalendarDays size={30} />
              </div>

              <h3 className="mt-7 text-2xl font-bold">Stay Updated</h3>

              <p className="mt-4 text-sm leading-7 text-orange-50">
                Official event announcements, programme schedules and
                participation information will be made available here as
                verified details are released.
              </p>

              <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-white/90">
                <BellRing size={17} />
                Official information will be updated here
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Activity Categories */}
      <section className="border-y border-orange-100 bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
              What to Explore
            </p>

            <h2 className="mt-3 text-3xl font-bold text-stone-900">
              Activities & Experiences
            </h2>

            <p className="mt-4 leading-7 text-stone-600">
              Discover some of the traditional activity categories associated
              with the Kumbh Mela experience.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {activityCategories.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <motion.div
                  key={activity.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                  }}
                  className="rounded-2xl border border-orange-100 bg-[#fffaf4] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-stone-900">
                    {activity.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-stone-600">
                    {activity.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <p className="mt-6 text-center text-xs text-stone-500">
            These are general activity categories, not a confirmed event
            schedule.
          </p>
        </div>
      </section>

      {/* Official Announcement */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="rounded-3xl border border-orange-200 bg-orange-50 p-7 sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
              <Info size={25} />
            </div>

            <div className="flex-1">
              <p className="text-sm font-bold uppercase tracking-wider text-orange-700">
                Programme Announcement
              </p>

              <h2 className="mt-2 text-2xl font-bold text-stone-900">
                Official event schedule is awaited
              </h2>

              <p className="mt-3 max-w-3xl leading-8 text-stone-600">
                The detailed programme, event dates, timings and venue
                information will be displayed once officially announced and
                verified. Please refer to official announcements before planning
                your participation.
              </p>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-orange-700">
                <CalendarDays size={16} />
                Schedule information pending verification
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visitor CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10">
        <div className="rounded-3xl bg-gradient-to-r from-orange-700 to-orange-500 px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Planning your Kumbh visit?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-orange-50 sm:text-base">
            Explore important destinations and visitor information to prepare
            for your journey to Nashik.
          </p>

          <Link
            to="/visitor-guide"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold !text-orange-700 transition hover:bg-orange-50"
          >
            <span>Explore Visitor Guide</span>
            <ArrowRight size={17} className="text-orange-700" />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default EventsPage;

import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Compass,
  Landmark,
  MapPin,
  Mountain,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";

import Reveal from "../../../components/ui/Reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "../../../components/ui/StaggerContainer";

const heritageItems = [
  {
    title: "Spiritual Heritage",
    description:
      "Nashik and Trimbakeshwar are known for their sacred places, religious traditions and spiritual importance.",
    icon: Landmark,
  },
  {
    title: "Cultural Traditions",
    description:
      "The region reflects a rich cultural environment shaped by religious practices, festivals and community traditions.",
    icon: Sparkles,
  },
  {
    title: "Historic Landmarks",
    description:
      "Explore temples, ghats and heritage locations that contribute to the historical identity of the region.",
    icon: BookOpen,
  },
  {
    title: "Regional Experiences",
    description:
      "Discover the natural landscapes and destinations surrounding Nashik and Trimbakeshwar.",
    icon: Mountain,
  },
];

const kumbhTraditions = [
  {
    number: "01",
    title: "Sacred Bathing Traditions",
    description:
      "The Kumbh Mela is associated with sacred bathing rituals and the spiritual significance of holy rivers.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Religious Gatherings",
    description:
      "The occasion brings together devotees, religious leaders and spiritual communities.",
    icon: Landmark,
  },
  {
    number: "03",
    title: "Cultural Activities",
    description:
      "Religious ceremonies, cultural programmes and traditional practices form an important part of the Kumbh experience.",
    icon: CalendarDays,
  },
];

function AboutPage() {
  return (
    <main className="overflow-hidden bg-white">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#C65D00] text-white">
        <motion.div
          aria-hidden="true"
          animate={{
            x: [0, -35, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 -top-48 h-[550px] w-[550px] rounded-full bg-orange-300/20 blur-3xl"
        />

        <div className="absolute inset-0 bg-gradient-to-br from-[#7C2D12]/50 via-transparent to-[#F28C00]/30" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:px-10 lg:py-28">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-100 backdrop-blur-md"
            >
              <Sparkles size={15} />
              Discover the Tradition
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
            >
              About
              <span className="block text-amber-200">Nashik Kumbh</span>
              Mela.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-7 max-w-xl text-base leading-8 text-orange-50 sm:text-lg"
            >
              Discover the spiritual heritage, cultural traditions and
              destinations of Nashik and Trimbakeshwar through an informative
              digital platform.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Link
                to="/places"
                className="group inline-flex min-h-12 items-center gap-3 rounded-xl bg-white px-6 py-3 font-bold !text-[#9A3412] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-amber-100 hover:!text-[#7C2D12]"
              >
                Explore Kumbh Places
                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/visitor-guide"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/50 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <BookOpen size={18} />
                Visitor Guide
              </Link>
            </motion.div>
          </div>

          {/* HERO IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.2,
              ease: "easeOut",
            }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="overflow-hidden rounded-[2rem] border border-white/30 bg-white/10 p-3 shadow-2xl backdrop-blur-md">
              <div className="relative overflow-hidden rounded-[1.5rem]">
                <img
                  src="/images/places/trimbakeshwar-temple.webp"
                  alt="Trimbakeshwar Temple near Nashik"
                  className="h-[320px] w-full object-cover sm:h-[420px]"
                  fetchPriority="high"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                    <MapPin size={14} />
                    Trimbakeshwar, Nashik
                  </span>

                  <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                    A Heritage of Faith
                  </h2>

                  <p className="mt-2 text-sm text-orange-100">
                    Spiritual and cultural identity of the region.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-amber-300 via-orange-400 to-yellow-200" />
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#FFF9F2] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <Reveal direction="right">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-800">
                <BookOpen size={14} />
                Introduction
              </span>

              <h2 className="mt-6 text-3xl font-extrabold leading-tight text-stone-900 sm:text-4xl lg:text-5xl">
                Understanding the
                <span className="block text-orange-600">
                  Nashik Kumbh Mela.
                </span>
              </h2>

              <div className="mt-6 space-y-5 text-base leading-8 text-stone-600">
                <p>
                  Nashik and Trimbakeshwar hold an important place in India's
                  spiritual and cultural landscape. The region is associated
                  with the Kumbh Mela, one of the major religious gatherings in
                  the Hindu tradition.
                </p>

                <p>
                  The Kumbh Mela brings together devotees, saints, religious
                  communities and visitors in an environment of faith, tradition
                  and spiritual activities.
                </p>

                <p>
                  The Nashik–Trimbakeshwar region offers visitors an opportunity
                  to explore sacred destinations, historic landmarks and the
                  cultural identity of Maharashtra.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal direction="left">
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] shadow-xl">
                <img
                  src="/images/places/ramkund.webp"
                  alt="Ramkund on the banks of the Godavari River in Nashik"
                  loading="lazy"
                  decoding="async"
                  className="h-[300px] w-full object-cover sm:h-[400px]"
                />
              </div>

              <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-orange-100 bg-white p-5 shadow-xl sm:left-8 sm:right-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                    <MapPin size={24} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-orange-700">
                      Explore the region
                    </p>
                    <h3 className="mt-1 font-bold text-stone-900">
                      Nashik and Trimbakeshwar
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SPIRITUAL AND CULTURAL SIGNIFICANCE */}
      <section className="bg-white px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
                Faith · Heritage · Culture
              </span>

              <h2 className="mt-5 text-3xl font-extrabold text-stone-900 sm:text-4xl lg:text-5xl">
                The significance of
                <span className="block text-orange-600">
                  Nashik and Trimbakeshwar.
                </span>
              </h2>

              <p className="mt-5 leading-8 text-stone-600">
                Explore the different aspects that contribute to the spiritual,
                historical and cultural identity of the region.
              </p>
            </div>
          </Reveal>

          <StaggerContainer
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            staggerDelay={0.12}
          >
            {heritageItems.map((item) => {
              const Icon = item.icon;

              return (
                <StaggerItem key={item.title}>
                  <motion.article
                    whileHover={{ y: -7 }}
                    transition={{ duration: 0.3 }}
                    className="h-full rounded-3xl border border-orange-100 bg-[#FFF9F2] p-7 shadow-sm transition-shadow hover:shadow-xl hover:shadow-orange-900/10"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-700">
                      <Icon size={27} strokeWidth={1.8} />
                    </div>

                    <h3 className="mt-7 text-xl font-bold text-stone-900">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-stone-600">
                      {item.description}
                    </p>
                  </motion.article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* KUMBH TRADITIONS */}
      <section className="relative overflow-hidden bg-[#FFF7ED] px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <Reveal direction="right">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-800">
                <Sparkles size={14} />
                Kumbh Traditions
              </span>

              <h2 className="mt-6 text-3xl font-extrabold leading-tight text-stone-900 sm:text-4xl lg:text-5xl">
                A celebration of
                <span className="block text-orange-600">
                  faith and tradition.
                </span>
              </h2>

              <p className="mt-6 leading-8 text-stone-600">
                The Kumbh Mela represents a gathering of spiritual communities
                and devotees. Its traditions bring together religious practices,
                sacred rituals and cultural experiences.
              </p>

              <div className="mt-9 space-y-5">
                {kumbhTraditions.map((tradition) => {
                  const Icon = tradition.icon;

                  return (
                    <div
                      key={tradition.number}
                      className="flex gap-4 rounded-2xl border border-orange-100 bg-white p-5 shadow-sm transition hover:shadow-md"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                        <Icon size={23} />
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-orange-600">
                            {tradition.number}
                          </span>

                          <h3 className="font-bold text-stone-900">
                            {tradition.title}
                          </h3>
                        </div>

                        <p className="mt-2 text-sm leading-6 text-stone-600">
                          {tradition.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal direction="left">
            <div className="relative overflow-hidden rounded-[2rem] border border-orange-100 bg-white p-3 shadow-xl">
              <img
                src="/images/attractions/pandavleni-caves.webp"
                alt="Historic Pandavleni rock-cut caves in Nashik"
                loading="lazy"
                decoding="async"
                className="h-[350px] w-full rounded-[1.5rem] object-cover sm:h-[500px]"
              />

              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/30 bg-stone-950/65 p-5 text-white backdrop-blur-md">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-200">
                  Regional heritage
                </p>

                <h3 className="mt-2 text-xl font-bold">
                  Discover the heritage of Nashik
                </h3>

                <p className="mt-2 text-sm leading-6 text-stone-200">
                  Explore historic and cultural destinations across the region.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* REGION DISCOVERY */}
      <section className="bg-white px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-12 text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
                Explore the surroundings
              </span>

              <h2 className="mt-5 text-3xl font-extrabold text-stone-900 sm:text-4xl">
                Discover more around Nashik
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-8 text-stone-600">
                Beyond its spiritual destinations, the region offers historical
                landmarks and natural places worth exploring.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-7 md:grid-cols-2">
            <Reveal direction="right">
              <Link
                to="/places"
                className="group relative block overflow-hidden rounded-[2rem] bg-stone-900"
              >
                <img
                  src="/images/places/trimbakeshwar-temple.webp"
                  alt="Trimbakeshwar Temple"
                  loading="lazy"
                  decoding="async"
                  className="h-[280px] w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-90 sm:h-[340px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7 text-white sm:p-9">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-200">
                    Spiritual destinations
                  </span>

                  <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                    Kumbh Places
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-6 text-stone-200">
                    Explore important pilgrimage locations and sacred places in
                    the region.
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 font-bold text-amber-200">
                    Explore places
                    <ArrowUpRight
                      size={19}
                      className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>

            <Reveal direction="left">
              <Link
                to="/attractions"
                className="group relative block overflow-hidden rounded-[2rem] bg-stone-900"
              >
                <img
                  src="/images/attractions/anjaneri-hills.webp"
                  alt="Anjaneri Hills near Nashik"
                  loading="lazy"
                  decoding="async"
                  className="h-[280px] w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-90 sm:h-[340px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7 text-white sm:p-9">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-200">
                    Tourism and nature
                  </span>

                  <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                    Nearby Attractions
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-6 text-stone-200">
                    Discover scenic landscapes, historical landmarks and
                    regional attractions.
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 font-bold text-amber-200">
                    Discover attractions
                    <ArrowUpRight
                      size={19}
                      className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#A84300] via-[#D96B00] to-[#F28C00] px-5 py-20 text-white sm:px-8">
        <motion.div
          aria-hidden="true"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-24 -top-36 h-96 w-96 rounded-full border border-white/20"
        />

        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <Sparkles className="mx-auto mb-5 text-amber-200" size={34} />

            <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Plan your journey through
              <span className="block text-amber-200">
                Nashik and Trimbakeshwar.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-orange-50">
              Explore important places, discover nearby attractions and access
              useful visitor information through Kumbhmela Nashik.
            </p>

            <Link
              to="/visitor-guide"
              className="group mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-white px-7 py-3.5 font-bold !text-[#9A3412] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-amber-100 hover:!text-[#7C2D12]"
            >
              Explore Visitor Guide
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;

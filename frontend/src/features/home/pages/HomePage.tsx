import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Compass,
  MapPin,
  Navigation,
  Sparkles,
  Landmark,
  Mountain,
  Route,
  ShieldCheck,
} from "lucide-react";
import { motion } from "motion/react";

import Reveal from "../../../components/ui/Reveal";
import DestinationCard from "../../../components/ui/DestinationCard";
import {
  StaggerContainer,
  StaggerItem,
} from "../../../components/ui/StaggerContainer";

const exploreItems = [
  {
    title: "Kumbh Places",
    description:
      "Explore important pilgrimage locations, sacred ghats and public facilities.",
    path: "/places",
    icon: Landmark,
    number: "01",
    accent: "bg-orange-100 text-orange-700",
  },
  {
    title: "Nearby Attractions",
    description:
      "Discover temples, forts, nature destinations and sightseeing locations.",
    path: "/attractions",
    icon: Mountain,
    number: "02",
    accent: "bg-amber-100 text-amber-700",
  },
  {
    title: "Events & Programmes",
    description:
      "Explore published Kumbh events, cultural programmes and schedules.",
    path: "/events",
    icon: CalendarDays,
    number: "03",
    accent: "bg-orange-100 text-orange-700",
  },
  {
    title: "Visitor Guide",
    description:
      "Find useful information about transport, accommodation and facilities.",
    path: "/visitor-guide",
    icon: BookOpen,
    number: "04",
    accent: "bg-yellow-100 text-yellow-700",
  },
];

const featuredDestinations = [
  {
    title: "Trimbakeshwar Temple",
    description:
      "Explore the historic Jyotirlinga temple, an important spiritual destination near Nashik.",
    image: "/images/places/trimbakeshwar-temple.webp",
    location: "Trimbakeshwar, Nashik",
    category: "Sacred Destination",
    path: "/places",
  },
  {
    title: "Ramkund",
    description:
      "Discover the sacred bathing ghat situated along the banks of the Godavari River.",
    image: "/images/places/ramkund.webp",
    location: "Panchavati, Nashik",
    category: "Sacred Ghat",
    path: "/places",
  },
  {
    title: "Pandavleni Caves",
    description:
      "Explore ancient rock-cut Buddhist caves known for their historical and architectural significance.",
    image: "/images/attractions/pandavleni-caves.webp",
    location: "Nashik",
    category: "Historical Heritage",
    path: "/attractions",
  },
  {
    title: "Anjaneri Hills",
    description:
      "Discover a scenic hill destination offering natural landscapes and trekking opportunities.",
    image: "/images/attractions/anjaneri-hills.webp",
    location: "Near Trimbakeshwar",
    category: "Nature & Adventure",
    path: "/attractions",
  },
];

const visitorServices = [
  {
    title: "Transportation",
    description: "Travel information and transport guidance.",
    icon: Route,
  },
  {
    title: "Accommodation",
    description: "Information to help plan your stay.",
    icon: Navigation,
  },
  {
    title: "Medical Facilities",
    description: "Find listed medical facilities and information.",
    icon: ShieldCheck,
  },
  {
    title: "Police Directory",
    description: "Access listed police facilities and contact information.",
    icon: MapPin,
  },
];

function HomePage() {
  return (
    <div className="overflow-hidden bg-white">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#C65D00] text-white">
        {/* Animated background */}
        <motion.div
          aria-hidden="true"
          className="absolute -right-40 -top-48 h-[600px] w-[600px] rounded-full bg-orange-300/20 blur-3xl"
          animate={{
            x: [0, -45, 0],
            y: [0, 40, 0],
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          aria-hidden="true"
          className="absolute -bottom-56 -left-40 h-[500px] w-[500px] rounded-full bg-amber-400/20 blur-3xl"
          animate={{
            x: [0, 55, 0],
            y: [0, -35, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-br from-[#7C2D12]/50 via-transparent to-[#F28C00]/30" />

        {/* Hero content */}
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:px-10 lg:py-32">
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-100 backdrop-blur-md"
            >
              <Sparkles size={15} />
              Faith · Culture · Tradition
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15 }}
              className="max-w-2xl text-5xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl"
            >
              Discover the
              <span className="block bg-gradient-to-r from-amber-200 via-yellow-100 to-orange-100 bg-clip-text text-transparent">
                Spirit of Kumbh
              </span>
              in Nashik.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="mt-7 max-w-xl text-base leading-8 text-orange-50 sm:text-lg"
            >
              Discover sacred destinations, explore nearby attractions, find
              visitor facilities and plan your journey through Nashik and
              Trimbakeshwar.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Link
                to="/places"
                className="group inline-flex min-h-12 items-center gap-3 rounded-xl bg-white px-6 py-3 font-bold !text-[#9A3412] shadow-xl shadow-orange-950/20 transition duration-300 hover:-translate-y-1 hover:bg-amber-100 hover:!text-[#7C2D12] hover:shadow-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Explore Kumbh Places
                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/visitor-guide"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/60 bg-white/10 px-6 py-3 font-semibold !text-white backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <BookOpen size={18} />
                Visitor Guide
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 1 }}
              className="mt-12 flex items-center gap-3 text-sm text-orange-100"
            >
              <span className="h-px w-12 bg-orange-200/70" />
              Explore Nashik · Discover Trimbakeshwar
            </motion.div>
          </div>

          {/* Hero visual panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, x: 35 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{
              duration: 1,
              delay: 0.25,
              ease: "easeOut",
            }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/30 bg-gradient-to-br from-orange-300/25 via-white/10 to-orange-950/30 p-5 shadow-2xl shadow-orange-950/30 backdrop-blur-xl sm:p-7">
              <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border border-white/10" />
              <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full border border-white/10" />

              <div className="relative flex min-h-[330px] flex-col justify-between overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-[#8A390D] via-[#B45309] to-[#EA8500] p-7 sm:p-9">
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 45,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-dashed border-amber-100/30"
                />

                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-white/20 bg-white/15 text-amber-100 shadow-xl backdrop-blur-md"
                >
                  <MapPin size={42} strokeWidth={1.5} />
                </motion.div>

                <div className="relative mt-12">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-100">
                    Explore the region
                  </p>

                  <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                    Nashik –
                    <span className="block text-amber-200">Trimbakeshwar</span>
                  </h2>

                  <p className="mt-3 text-sm text-orange-100">
                    Maharashtra, India
                  </p>
                </div>

                <div className="relative mt-9 flex items-center justify-between border-t border-white/20 pt-5">
                  <span className="text-sm text-orange-100">
                    Discover. Explore. Experience.
                  </span>
                  <Compass size={25} className="text-amber-200" />
                </div>
              </div>
            </div>

            {/* Floating information chip */}
            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-5 -left-3 rounded-2xl border border-orange-100 bg-white px-5 py-4 text-stone-800 shadow-xl sm:-left-8"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                  <Compass size={21} />
                </div>

                <div>
                  <p className="text-xs text-stone-500">
                    Your journey starts here
                  </p>
                  <p className="font-bold">Explore the Kumbh region</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-amber-300 via-orange-400 to-yellow-200" />
      </section>

      {/* EXPLORE PORTAL */}
      <section className="relative bg-[#FFF9F2] px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-14 text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-800">
                <Sparkles size={14} />
                Explore the portal
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
                Everything you need,
                <span className="block text-orange-600">all in one place.</span>
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-stone-600">
                Find useful information for your visit and discover the
                important destinations and experiences around Nashik and
                Trimbakeshwar.
              </p>
            </div>
          </Reveal>

          <StaggerContainer
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            staggerDelay={0.13}
          >
            {exploreItems.map((item) => {
              const Icon = item.icon;

              return (
                <StaggerItem key={item.path}>
                  <Link
                    to={item.path}
                    className="group relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-3xl border border-orange-100 bg-white p-7 shadow-sm transition duration-500 hover:-translate-y-3 hover:border-orange-300 hover:shadow-2xl hover:shadow-orange-900/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-600"
                  >
                    <span className="absolute right-6 top-6 text-xs font-bold tracking-widest text-stone-300">
                      {item.number}
                    </span>

                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.accent} transition duration-500 group-hover:rotate-6 group-hover:scale-110`}
                    >
                      <Icon size={27} strokeWidth={1.8} />
                    </div>

                    <h3 className="mt-7 text-xl font-bold text-stone-900">
                      {item.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-7 text-stone-600">
                      {item.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-5 text-sm font-bold text-orange-700">
                      Explore section
                      <ArrowUpRight
                        size={19}
                        className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>

                    <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-orange-500 to-amber-300 transition-all duration-500 group-hover:w-full" />
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* FEATURED DESTINATIONS */}
      <section className="relative overflow-hidden bg-[#FFF9F2] px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-14 text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-800">
                <Compass size={14} />
                Explore Nashik
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
                Discover featured
                <span className="block text-orange-600">destinations.</span>
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-stone-600">
                From sacred pilgrimage sites to historical landmarks and scenic
                landscapes, discover destinations across Nashik and
                Trimbakeshwar.
              </p>
            </div>
          </Reveal>

          <StaggerContainer
            className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4"
            staggerDelay={0.12}
          >
            {featuredDestinations.map((destination) => (
              <StaggerItem key={destination.title}>
                <DestinationCard {...destination} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal>
            <div className="mt-12 text-center">
              <Link
                to="/attractions"
                className="group inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-6 py-3 font-bold text-orange-700 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-400 hover:bg-orange-50 hover:shadow-lg"
              >
                Explore all destinations
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* DESTINATION DISCOVERY STRIP */}
      <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <Reveal direction="right">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
                Discover the region
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-stone-900 sm:text-4xl lg:text-5xl">
                More than a
                <span className="block text-orange-600">destination.</span>
                An experience.
              </h2>

              <p className="mt-6 max-w-xl leading-8 text-stone-600">
                Nashik and Trimbakeshwar offer a rich combination of spiritual
                heritage, cultural traditions and natural destinations. Use this
                portal to explore the region and prepare for your visit.
              </p>

              <Link
                to="/attractions"
                className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-orange-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-orange-600/20 transition duration-300 hover:-translate-y-1 hover:bg-orange-700 hover:shadow-xl"
              >
                Discover Attractions
                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal direction="left">
            <div className="relative overflow-hidden rounded-[2rem] border border-orange-100 bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 p-7 sm:p-10">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-orange-300/40"
              />

              <div className="relative grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white bg-white/85 p-6 shadow-sm backdrop-blur-sm">
                  <Landmark className="text-orange-600" size={30} />
                  <h3 className="mt-5 font-bold text-stone-900">
                    Spiritual Heritage
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    Discover sacred places and cultural heritage.
                  </p>
                </div>

                <div className="rounded-2xl border border-white bg-white/85 p-6 shadow-sm backdrop-blur-sm sm:translate-y-8">
                  <Mountain className="text-orange-600" size={30} />
                  <h3 className="mt-5 font-bold text-stone-900">
                    Nature & Tourism
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    Explore the region's natural destinations.
                  </p>
                </div>

                <div className="rounded-2xl border border-white bg-white/85 p-6 shadow-sm backdrop-blur-sm">
                  <CalendarDays className="text-orange-600" size={30} />
                  <h3 className="mt-5 font-bold text-stone-900">
                    Cultural Events
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    Find published events and programmes.
                  </p>
                </div>

                <div className="rounded-2xl border border-white bg-white/85 p-6 shadow-sm backdrop-blur-sm sm:translate-y-8">
                  <BookOpen className="text-orange-600" size={30} />
                  <h3 className="mt-5 font-bold text-stone-900">
                    Visitor Information
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    Access practical information for your visit.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* VISITOR FACILITIES */}
      <section className="bg-[#FFF7ED] px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-12">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
                Plan your visit
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-stone-900 sm:text-4xl">
                Helpful visitor information
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-stone-600">
                Access organized information about important visitor services
                and facilities in the region.
              </p>
            </div>
          </Reveal>

          <StaggerContainer
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            staggerDelay={0.12}
          >
            {visitorServices.map((service) => {
              const Icon = service.icon;

              return (
                <StaggerItem key={service.title}>
                  <Link
                    to="/visitor-guide"
                    className="group flex min-h-[190px] flex-col rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-300 hover:shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-700 transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                        <Icon size={23} />
                      </div>

                      <ArrowUpRight
                        size={20}
                        className="text-stone-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orange-600"
                      />
                    </div>

                    <h3 className="mt-6 font-bold text-stone-900">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-stone-600">
                      {service.description}
                    </p>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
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
              Begin exploring Nashik
              <span className="block text-amber-200">and Trimbakeshwar.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-orange-50">
              Explore destinations, discover visitor information and prepare for
              your journey through the Kumbh region.
            </p>

            <Link
              to="/places"
              className="group mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-white px-7 py-3.5 font-bold !text-[#9A3412] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-amber-100 hover:!text-[#7C2D12]"
            >
              Start Exploring
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default HomePage;

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Landmark,
  MapPin,
  Navigation,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { motion } from "motion/react";

import Reveal from "../../../components/ui/Reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "../../../components/ui/StaggerContainer";

type PlaceCategory = "Temple" | "Sacred Ghat";

interface Place {
  id: number;
  name: string;
  category: PlaceCategory;
  location: string;
  description: string;
  image: string;
  alt: string;
  mapQuery: string;
}

const places: Place[] = [
  {
    id: 1,
    name: "Trimbakeshwar Temple",
    category: "Temple",
    location: "Trimbakeshwar, Nashik",
    description:
      "Explore the historic Trimbakeshwar Jyotirlinga temple, an important spiritual destination in the Nashik region.",
    image: "/images/places/trimbakeshwar-temple.webp",
    alt: "Trimbakeshwar Temple near Nashik",
    mapQuery: "Trimbakeshwar Temple, Trimbak, Maharashtra, India",
  },
  {
    id: 2,
    name: "Ramkund",
    category: "Sacred Ghat",
    location: "Panchavati, Nashik",
    description:
      "Discover Ramkund, a well-known sacred bathing ghat situated along the banks of the Godavari River.",
    image: "/images/places/ramkund.webp",
    alt: "Ramkund sacred ghat in Nashik",
    mapQuery: "Ramkund, Panchavati, Nashik, Maharashtra, India",
  },
];

const categories = ["All Places", "Temple", "Sacred Ghat"] as const;

type CategoryFilter = (typeof categories)[number];

function PlacesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All Places");

  const filteredPlaces = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return places.filter((place) => {
      const matchesCategory =
        selectedCategory === "All Places" ||
        place.category === selectedCategory;

      const matchesSearch =
        !normalizedQuery ||
        place.name.toLowerCase().includes(normalizedQuery) ||
        place.location.toLowerCase().includes(normalizedQuery) ||
        place.description.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All Places");
  };

  return (
    <main className="overflow-hidden bg-white">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#C65D00] text-white">
        <motion.div
          aria-hidden="true"
          animate={{
            x: [0, -35, 0],
            y: [0, 30, 0],
            scale: [1, 1.12, 1],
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
              Explore Sacred Destinations
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
            >
              Discover
              <span className="block text-amber-200">Kumbh Places</span>
              in Nashik.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-7 max-w-xl text-base leading-8 text-orange-50 sm:text-lg"
            >
              Explore important temples, sacred ghats and pilgrimage
              destinations across Nashik and Trimbakeshwar.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <a
                href="#places-list"
                className="group inline-flex min-h-12 items-center gap-3 rounded-xl bg-white px-6 py-3 font-bold !text-[#9A3412] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-amber-100 hover:!text-[#7C2D12]"
              >
                Discover Places
                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <Link
                to="/visitor-guide"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/50 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Navigation size={18} />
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
                  alt="Trimbakeshwar Temple"
                  fetchPriority="high"
                  className="h-[300px] w-full object-cover sm:h-[400px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                    <MapPin size={14} />
                    Trimbakeshwar, Nashik
                  </span>

                  <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                    Sacred Heritage
                  </h2>

                  <p className="mt-2 text-sm text-orange-100">
                    Discover the important destinations of the region.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-amber-300 via-orange-400 to-yellow-200" />
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#FFF9F2] px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-800">
                <Landmark size={14} />
                Pilgrimage Destinations
              </span>

              <h2 className="mt-5 text-3xl font-extrabold text-stone-900 sm:text-4xl">
                Explore important places
                <span className="block text-orange-600">
                  across the Kumbh region.
                </span>
              </h2>

              <p className="mt-5 leading-8 text-stone-600">
                Find information about important religious destinations and
                sacred locations in Nashik and Trimbakeshwar. Discover their
                locations and plan your visit.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PLACES DIRECTORY */}
      <section
        id="places-list"
        className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
                Destination Directory
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-stone-900 sm:text-4xl">
                Find your destination
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-stone-600">
                Search and filter the listed destinations to find places of
                interest.
              </p>
            </div>
          </Reveal>

          {/* SEARCH AND FILTERS */}
          <div className="mb-10 rounded-3xl border border-orange-100 bg-[#FFF9F2] p-5 sm:p-7">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-md">
                <Search
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                />

                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search places or locations..."
                  aria-label="Search destinations"
                  className="h-12 w-full rounded-xl border border-orange-100 bg-white pl-12 pr-4 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => {
                  const isActive = selectedCategory === category;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      aria-pressed={isActive}
                      className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition duration-200 ${
                        isActive
                          ? "bg-orange-600 text-white shadow-md shadow-orange-600/20"
                          : "border border-orange-100 bg-white text-stone-600 hover:border-orange-300 hover:text-orange-700"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-orange-100 pt-5">
              <p className="text-sm text-stone-600">
                Showing{" "}
                <span className="font-bold text-stone-900">
                  {filteredPlaces.length}
                </span>{" "}
                {filteredPlaces.length === 1 ? "destination" : "destinations"}
              </p>

              {(searchQuery || selectedCategory !== "All Places") && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-orange-700 transition hover:text-orange-900"
                >
                  <X size={16} />
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* DESTINATION CARDS */}
          {filteredPlaces.length > 0 ? (
            <StaggerContainer
              className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
              staggerDelay={0.12}
            >
              {filteredPlaces.map((place) => (
                <StaggerItem key={place.id}>
                  <motion.article
                    whileHover={{ y: -7 }}
                    transition={{ duration: 0.3 }}
                    className="group h-full overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-orange-900/10"
                  >
                    <div className="relative aspect-[16/11] overflow-hidden bg-orange-100">
                      <img
                        src={place.image}
                        alt={place.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/65 via-transparent to-transparent" />

                      <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/95 px-3 py-1.5 text-xs font-bold text-orange-800 backdrop-blur-md">
                        {place.category}
                      </span>

                      <div className="absolute bottom-4 left-4 flex items-center gap-2 text-sm font-medium text-white">
                        <MapPin size={15} />
                        {place.location}
                      </div>
                    </div>

                    <div className="flex h-full flex-col p-6">
                      <h3 className="text-xl font-bold text-stone-900 transition-colors group-hover:text-orange-700">
                        {place.name}
                      </h3>

                      <p className="mt-3 flex-1 text-sm leading-7 text-stone-600">
                        {place.description}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-5">
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-bold text-orange-700 transition hover:text-orange-900"
                        >
                          <Navigation size={16} />
                          View on Map
                        </a>

                        <ArrowUpRight
                          size={19}
                          className="text-stone-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orange-600"
                        />
                      </div>
                    </div>
                  </motion.article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          ) : (
            <div className="rounded-3xl border border-dashed border-orange-200 bg-[#FFF9F2] px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-orange-700">
                <Search size={28} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-stone-900">
                No destinations found
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-stone-600">
                We couldn't find any destinations matching your search. Try a
                different search term or category.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
              >
                Clear filters
                <ArrowRight size={17} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* MAP INFORMATION */}
      <section className="bg-[#FFF7ED] px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <Reveal direction="right">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-800">
                <MapPin size={14} />
                Location Guidance
              </span>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight text-stone-900 sm:text-4xl">
                Find important
                <span className="block text-orange-600">
                  destinations with ease.
                </span>
              </h2>

              <p className="mt-5 leading-8 text-stone-600">
                Explore the listed destinations and use the map links to view
                their locations and plan your journey.
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Nashik+Trimbakeshwar+Maharashtra"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-orange-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-orange-600/20 transition duration-300 hover:-translate-y-1 hover:bg-orange-700"
              >
                Explore Region on Google Maps
                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>
          </Reveal>

          <Reveal direction="left">
            <div className="relative overflow-hidden rounded-[2rem] border border-orange-100 bg-white p-7 shadow-sm sm:p-9">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-orange-200" />

              <div className="relative space-y-5">
                <div className="flex items-center gap-4 rounded-2xl border border-orange-100 bg-[#FFF9F2] p-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                    <Landmark size={24} />
                  </div>

                  <div>
                    <h3 className="font-bold text-stone-900">
                      Trimbakeshwar Temple
                    </h3>
                    <p className="mt-1 text-sm text-stone-500">
                      Trimbakeshwar, Nashik
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-orange-100 bg-[#FFF9F2] p-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                    <MapPin size={24} />
                  </div>

                  <div>
                    <h3 className="font-bold text-stone-900">Ramkund</h3>
                    <p className="mt-1 text-sm text-stone-500">
                      Panchavati, Nashik
                    </p>
                  </div>
                </div>

                <p className="border-t border-orange-100 pt-5 text-xs leading-6 text-stone-500">
                  Map destinations are provided for visitor guidance. Check
                  current local conditions and travel information before your
                  visit.
                </p>
              </div>
            </div>
          </Reveal>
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
              Continue exploring
              <span className="block text-amber-200">the Kumbh region.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-orange-50">
              Discover nearby attractions and find useful information to prepare
              for your journey through Nashik.
            </p>

            <Link
              to="/attractions"
              className="group mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-white px-7 py-3.5 font-bold !text-[#9A3412] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-amber-100 hover:!text-[#7C2D12]"
            >
              Explore Nearby Attractions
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

export default PlacesPage;

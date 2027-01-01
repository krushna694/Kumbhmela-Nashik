import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Compass,
  MapPin,
  ArrowUpRight,
  Mountain,
  Landmark,
  Waves,
  Trees,
  Church,
  X,
  SlidersHorizontal,
} from "lucide-react";
import { motion } from "motion/react";

import { attractions } from "../data/attractions";
import type { AttractionCategory } from "../types/attraction.types";

type Category = "All" | AttractionCategory;

const categories: Category[] = [
  "All",
  "Temples",
  "Forts",
  "Caves & Heritage",
  "Nature",
  "Waterfalls",
  "Museums",
  "Wildlife",
];

const categoryIcons: Record<AttractionCategory, typeof Church> = {
  Temples: Church,
  Forts: Landmark,
  "Caves & Heritage": Landmark,
  Nature: Trees,
  Waterfalls: Waves,
  Museums: Landmark,
  Wildlife: Trees,
};

function AttractionsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [district, setDistrict] = useState("All");

  const districts = useMemo(
    () => ["All", ...new Set(attractions.map((item) => item.district))],
    [],
  );

  const filteredAttractions = useMemo(() => {
    const query = search.trim().toLowerCase();

    return attractions.filter((item) => {
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.district.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);

      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;

      const matchesDistrict = district === "All" || item.district === district;

      return matchesSearch && matchesCategory && matchesDistrict;
    });
  }, [search, activeCategory, district]);

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setDistrict("All");
  };

  return (
    <main className="min-h-screen bg-[#fffaf4]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-100 via-[#fff7ed] to-amber-50">
        <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-orange-200/40 blur-3xl" />

        <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/70 px-4 py-2 text-sm font-semibold text-orange-700">
              <Compass size={17} />
              DISCOVER NASHIK & BEYOND
            </div>

            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
              Explore the heritage,
              <span className="block text-orange-600">
                culture & nature of Maharashtra.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-stone-600 sm:text-lg">
              Discover sacred temples, historic forts, ancient caves, beautiful
              landscapes and cultural destinations around Nashik and
              neighbouring districts.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-stone-600">
              <span className="rounded-full bg-white/80 px-4 py-2">
                Temples & Heritage
              </span>

              <span className="rounded-full bg-white/80 px-4 py-2">
                Forts & Trekking
              </span>

              <span className="rounded-full bg-white/80 px-4 py-2">
                Nature & Wildlife
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-orange-600">
                Find your destination
              </p>

              <h2 className="mt-1 text-2xl font-bold text-stone-900">
                Explore Attractions
              </h2>
            </div>

            <div className="flex w-full flex-col gap-3 sm:flex-row lg:max-w-2xl">
              <div className="relative flex-1">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                />

                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search temples, forts, places..."
                  aria-label="Search attractions"
                  className="w-full rounded-xl border border-stone-200 bg-stone-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <div className="relative sm:w-56">
                <SlidersHorizontal
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                />

                <select
                  value={district}
                  onChange={(event) => setDistrict(event.target.value)}
                  aria-label="Filter by district"
                  className="w-full appearance-none rounded-xl border border-stone-200 bg-stone-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                >
                  {districts.map((item) => (
                    <option key={item} value={item}>
                      {item === "All" ? "All districts" : item}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Category Filters */}
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeCategory === category
                    ? "bg-orange-600 text-white shadow-sm"
                    : "border border-stone-200 bg-white text-stone-600 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Attraction Listings */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-orange-600">
              DESTINATIONS TO DISCOVER
            </p>

            <h2 className="mt-2 text-2xl font-bold text-stone-900 sm:text-3xl">
              Explore places around you
            </h2>

            <p className="mt-2 text-sm text-stone-500">
              Showing {filteredAttractions.length} destinations
            </p>
          </div>

          {(search || activeCategory !== "All" || district !== "All") && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-orange-700 transition hover:bg-orange-50"
            >
              <X size={16} />
              Clear filters
            </button>
          )}
        </div>

        {filteredAttractions.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredAttractions.map((item, index) => {
              const Icon = categoryIcons[item.category];

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.4,
                    delay: (index % 3) * 0.07,
                  }}
                  className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <Link
                    to={`/attractions/${item.slug}`}
                    aria-label={`Explore ${item.name}`}
                    className="block h-full"
                  >
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden bg-gradient-to-br from-orange-100 via-amber-50 to-stone-100">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Icon
                            size={64}
                            strokeWidth={1.2}
                            className="text-orange-400"
                          />
                        </div>
                      )}

                      <div className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-orange-700 shadow-sm">
                        {item.category}
                      </div>

                      {item.featured && (
                        <div className="absolute right-4 top-4 rounded-full bg-orange-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
                          Featured
                        </div>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-5">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-stone-500">
                        <MapPin size={14} className="text-orange-600" />
                        {item.location}, {item.district}
                      </div>

                      <h3 className="mt-3 text-xl font-bold text-stone-900">
                        {item.name}
                      </h3>

                      <p className="mt-3 min-h-20 text-sm leading-7 text-stone-600">
                        {item.description}
                      </p>

                      <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4 text-sm font-semibold text-orange-700">
                        <span>Explore destination</span>

                        <ArrowUpRight
                          size={18}
                          className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </div>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-orange-200 bg-white px-6 py-16 text-center">
            <Compass size={42} className="mx-auto text-orange-400" />

            <h3 className="mt-4 text-xl font-bold text-stone-900">
              No attractions found
            </h3>

            <p className="mt-2 text-sm text-stone-500">
              Try another search term or change your filters.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>

      {/* Discovery CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-orange-700 to-orange-500 px-6 py-12 text-center text-white sm:px-12">
          <Mountain size={35} className="mx-auto text-orange-100" />

          <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
            Discover more of Maharashtra
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-orange-50 sm:text-base">
            From ancient temples and historic forts to scenic landscapes and
            cultural heritage, explore the destinations surrounding Nashik.
          </p>
        </div>
      </section>
    </main>
  );
}

export default AttractionsPage;

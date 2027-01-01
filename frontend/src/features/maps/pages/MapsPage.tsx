import { useMemo, useState } from "react";
import {
  Search,
  MapPin,
  Compass,
  Mountain,
  Landmark,
  Trees,
  Church,
  X,
  Navigation,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "motion/react";

import GoogleMap from "../components/GoogleMap";
import { attractionMapLocations } from "../data/mapLocations";
import type { MapLocation, MapLocationCategory } from "../types/map.types";

type CategoryFilter = "ALL" | MapLocationCategory;

const categoryFilters: {
  label: string;
  value: CategoryFilter;
}[] = [
  { label: "All Places", value: "ALL" },
  { label: "Temples", value: "TEMPLE" },
  { label: "Forts", value: "FORT" },
  { label: "Caves & Heritage", value: "CAVES_HERITAGE" },
  { label: "Nature", value: "NATURE" },
  { label: "Waterfalls", value: "WATERFALL" },
  { label: "Museums", value: "MUSEUM" },
  { label: "Wildlife", value: "WILDLIFE" },
];

const categoryIcons: Record<MapLocationCategory, typeof Church> = {
  TEMPLE: Church,
  FORT: Landmark,
  CAVES_HERITAGE: Landmark,
  NATURE: Trees,
  WATERFALL: Trees,
  MUSEUM: Landmark,
  WILDLIFE: Trees,
};

function MapsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("ALL");
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(
    null,
  );

  const filteredLocations = useMemo(() => {
    const query = search.trim().toLowerCase();

    return attractionMapLocations.filter((location) => {
      const matchesSearch =
        !query ||
        location.name.toLowerCase().includes(query) ||
        location.location.toLowerCase().includes(query) ||
        location.district.toLowerCase().includes(query);

      const matchesCategory =
        activeCategory === "ALL" || location.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("ALL");
    setSelectedLocation(null);
  };

  const handleSelectLocation = (location: MapLocation) => {
    setSelectedLocation(location);
  };

  return (
    <main className="min-h-screen bg-[#fffaf4]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-100 via-[#fff7ed] to-amber-50">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-orange-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/70 px-4 py-2 text-sm font-semibold text-orange-700">
              <Compass size={17} />
              EXPLORE WITH MAPS
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
              Discover places
              <span className="block text-orange-600">around Nashik.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-stone-600 sm:text-lg">
              Explore temples, forts, heritage sites, nature destinations and
              other important places through an interactive map.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Map and controls */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        {/* Search and category filters */}
        <div className="mb-6 rounded-3xl border border-orange-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-orange-600">
                Find a destination
              </p>

              <h2 className="mt-1 text-2xl font-bold text-stone-900">
                Explore on Map
              </h2>

              <p className="mt-2 text-sm text-stone-500">
                {filteredLocations.length} mapped destinations
              </p>
            </div>

            <div className="relative w-full lg:max-w-xl">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setSelectedLocation(null);
                }}
                placeholder="Search destination or location..."
                aria-label="Search mapped destinations"
                className="w-full rounded-xl border border-stone-200 bg-stone-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {categoryFilters.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => {
                  setActiveCategory(category.value);
                  setSelectedLocation(null);
                }}
                aria-pressed={activeCategory === category.value}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  activeCategory === category.value
                    ? "bg-orange-600 text-white"
                    : "border border-stone-200 bg-white text-stone-600 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
                }`}
              >
                {category.label}
              </button>
            ))}

            {(search || activeCategory !== "ALL") && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-orange-700 hover:bg-orange-50"
              >
                <X size={15} />
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Map and destination list */}
        <div className="grid gap-6 lg:grid-cols-[1fr_350px]">
          {/* Google Map */}
          <div className="min-h-[450px] overflow-hidden rounded-3xl border border-orange-100 bg-white p-2 shadow-sm lg:min-h-[650px]">
            <GoogleMap
              locations={filteredLocations}
              onMarkerSelect={handleSelectLocation}
            />
          </div>

          {/* Destination list */}
          <aside className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Mapped destinations
              </p>

              <h2 className="mt-2 text-xl font-bold text-stone-900">
                Explore Locations
              </h2>
            </div>

            <div className="max-h-[550px] space-y-3 overflow-y-auto pr-1">
              {filteredLocations.length > 0 ? (
                filteredLocations.map((location) => {
                  const Icon = categoryIcons[location.category];

                  const isSelected = selectedLocation?.id === location.id;

                  return (
                    <button
                      key={location.id}
                      type="button"
                      onClick={() => handleSelectLocation(location)}
                      className={`w-full rounded-2xl border p-4 text-left transition ${
                        isSelected
                          ? "border-orange-400 bg-orange-50"
                          : "border-stone-100 bg-stone-50 hover:border-orange-200 hover:bg-orange-50/50"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                          <Icon size={20} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold text-stone-900">
                            {location.name}
                          </h3>

                          <p className="mt-1 flex items-center gap-1 text-xs text-stone-500">
                            <MapPin size={12} />
                            {location.location}, {location.district}
                          </p>

                          <span className="mt-2 inline-block text-xs font-semibold text-orange-700">
                            {location.category.replaceAll("_", " ")}
                          </span>
                        </div>

                        <ArrowUpRight
                          size={17}
                          className="shrink-0 text-orange-600"
                        />
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="py-12 text-center">
                  <Mountain size={35} className="mx-auto text-orange-400" />

                  <h3 className="mt-4 font-bold text-stone-900">
                    No locations found
                  </h3>

                  <p className="mt-2 text-sm text-stone-500">
                    Try changing your search or category.
                  </p>

                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-4 text-sm font-bold text-orange-700"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>

            {selectedLocation?.directionsUrl && (
              <a
                href={selectedLocation.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
              >
                <Navigation size={17} />
                Get Directions
              </a>
            )}
          </aside>
        </div>
      </section>
    </main>
  );
}

export default MapsPage;

import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  Compass,
  ExternalLink,
  MapPin,
  Mountain,
  Navigation,
  ShieldCheck,
  Trees,
} from "lucide-react";
import { motion } from "motion/react";

import { attractions } from "../data/attractions";
import type { Attraction } from "../types/attraction.types";

const categoryIcons: Record<string, typeof Compass> = {
  Temples: Compass,
  Forts: Mountain,
  "Caves & Heritage": Compass,
  Nature: Trees,
  Waterfalls: Trees,
  Museums: Compass,
  Wildlife: Trees,
};

function getMapsUrl(attraction: Attraction) {
  const query =
    attraction.latitude && attraction.longitude
      ? `${attraction.latitude},${attraction.longitude}`
      : `${attraction.name}, ${attraction.location}, ${attraction.district}`;

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export default function AttractionDetailsPage() {
  const { slug } = useParams<{ slug: string }>();

  const attraction = useMemo(
    () => attractions.find((item) => item.slug === slug),
    [slug],
  );

  const relatedAttractions = useMemo(() => {
    if (!attraction) return [];

    return attractions
      .filter(
        (item) =>
          item.id !== attraction.id &&
          (item.district === attraction.district ||
            item.category === attraction.category),
      )
      .slice(0, 3);
  }, [attraction]);

  if (!attraction) {
    return (
      <main className="min-h-[70vh] bg-orange-50 px-5 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-orange-100 text-orange-700">
            <MapPin size={36} />
          </div>

          <h1 className="text-3xl font-bold text-stone-900">
            Attraction Not Found
          </h1>

          <p className="mt-4 text-stone-600">
            The destination you are looking for may have moved or may not be
            available in our directory.
          </p>

          <Link
            to="/attractions"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700"
          >
            <ArrowLeft size={18} />
            Explore Attractions
          </Link>
        </div>
      </main>
    );
  }

  const CategoryIcon = categoryIcons[attraction.category] ?? Compass;
  const mapsUrl = getMapsUrl(attraction);

  const images = [
    ...new Set(
      [attraction.image, ...(attraction.gallery ?? [])].filter(
        (image): image is string => Boolean(image),
      ),
    ),
  ];

  return (
    <main className="min-h-screen bg-orange-50/40">
      {/* Breadcrumb and back navigation */}
      <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 lg:px-10">
        <Link
          to="/attractions"
          className="inline-flex items-center gap-2 text-sm font-semibold text-stone-600 transition hover:text-orange-700"
        >
          <ArrowLeft size={17} />
          Back to Attractions
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-medium text-stone-500">
          <Link to="/" className="hover:text-orange-700">
            Home
          </Link>
          <span>/</span>
          <Link to="/attractions" className="hover:text-orange-700">
            Nearby Attractions
          </Link>
          <span>/</span>
          <span className="text-orange-700">{attraction.name}</span>
        </div>
      </section>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-8 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[2rem] bg-stone-900"
        >
          <div className="absolute inset-0">
            {images.length > 0 ? (
              <img
                src={images[0]}
                alt={attraction.name}
                className="h-full w-full object-cover opacity-55"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-gradient-to-br from-orange-950 via-stone-900 to-orange-800">
                <CategoryIcon
                  size={100}
                  strokeWidth={1}
                  className="text-orange-200/30"
                />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-950/65 to-stone-950/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 to-transparent" />
          </div>

          <div className="relative flex min-h-[380px] items-end px-7 py-10 sm:min-h-[460px] sm:px-12 sm:py-14 lg:px-16">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/30 bg-orange-500/15 px-4 py-2 text-xs font-semibold text-orange-100 backdrop-blur">
                <CategoryIcon size={15} />
                {attraction.category}
              </span>

              <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                {attraction.name}
              </h1>

              <p className="mt-4 flex items-center gap-2 text-sm text-orange-100 sm:text-base">
                <MapPin size={18} />
                {attraction.location}, {attraction.district}
              </p>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-stone-200 sm:text-base">
                {attraction.description}
              </p>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                <Navigation size={17} />
                Explore on Google Maps
                <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Main content */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-[1fr_340px] lg:px-10">
        <div className="space-y-10">
          {/* Overview */}
          <section>
            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
                Destination Overview
              </p>
              <h2 className="mt-2 text-2xl font-bold text-stone-900 sm:text-3xl">
                Discover {attraction.name}
              </h2>
            </div>

            <p className="text-base leading-8 text-stone-600">
              {attraction.description}
            </p>
          </section>

          {/* Gallery */}
          <section>
            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
                Visual Experience
              </p>
              <h2 className="mt-2 text-2xl font-bold text-stone-900">
                Destination Gallery
              </h2>
            </div>

            {images.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {images.map((image, index) => (
                  <div
                    key={image}
                    className={`overflow-hidden rounded-2xl bg-orange-100 ${
                      index === 0 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${attraction.name} - gallery image ${index + 1}`}
                      className={`w-full object-cover transition duration-500 hover:scale-[1.03] ${
                        index === 0 ? "h-72 sm:h-[380px]" : "h-56"
                      }`}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-orange-200 bg-orange-100/60 px-6 text-center">
                <CategoryIcon size={40} className="text-orange-500" />
                <p className="mt-4 font-semibold text-stone-800">
                  Gallery images coming soon
                </p>
                <p className="mt-2 max-w-md text-sm text-stone-600">
                  Images for this destination will be added after verification.
                </p>
              </div>
            )}
          </section>

          {/* History */}
          {attraction.history && (
            <section>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
                Background
              </p>
              <h2 className="mt-2 text-2xl font-bold text-stone-900">
                History
              </h2>
              <p className="mt-4 whitespace-pre-line text-base leading-8 text-stone-600">
                {attraction.history}
              </p>
            </section>
          )}

          {/* Cultural significance */}
          {attraction.culturalSignificance && (
            <section className="rounded-3xl border border-orange-100 bg-white p-7 shadow-sm sm:p-9">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                  <ShieldCheck size={22} />
                </div>
                <h2 className="text-xl font-bold text-stone-900">
                  Cultural Significance
                </h2>
              </div>

              <p className="mt-5 whitespace-pre-line leading-8 text-stone-600">
                {attraction.culturalSignificance}
              </p>
            </section>
          )}
        </div>

        {/* Visitor information */}
        <aside className="space-y-6">
          <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-700">
              Plan Your Visit
            </p>

            <h2 className="mt-2 text-xl font-bold text-stone-900">
              Visitor Information
            </h2>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-orange-100 p-2.5 text-orange-700">
                  <MapPin size={19} />
                </div>
                <div>
                  <p className="text-xs font-medium text-stone-500">Location</p>
                  <p className="mt-1 text-sm font-semibold text-stone-800">
                    {attraction.location}
                  </p>
                  <p className="text-sm text-stone-500">
                    {attraction.district}
                  </p>
                </div>
              </div>

              {attraction.bestTimeToVisit && (
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-orange-100 p-2.5 text-orange-700">
                    <CalendarDays size={19} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-stone-500">
                      Best Time to Visit
                    </p>
                    <p className="mt-1 text-sm font-semibold text-stone-800">
                      {attraction.bestTimeToVisit}
                    </p>
                  </div>
                </div>
              )}

              {attraction.estimatedVisitDuration && (
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-orange-100 p-2.5 text-orange-700">
                    <Clock3 size={19} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-stone-500">
                      Estimated Visit Duration
                    </p>
                    <p className="mt-1 text-sm font-semibold text-stone-800">
                      {attraction.estimatedVisitDuration}
                    </p>
                  </div>
                </div>
              )}

              {attraction.difficulty && (
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-orange-100 p-2.5 text-orange-700">
                    <Mountain size={19} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-stone-500">
                      Difficulty
                    </p>
                    <p className="mt-1 text-sm font-semibold text-stone-800">
                      {attraction.difficulty}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
            >
              <Navigation size={17} />
              Get Directions
            </a>
          </div>

          <div className="rounded-3xl bg-stone-900 p-6 text-white">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/20 text-orange-300">
              <ShieldCheck size={22} />
            </div>

            <h3 className="mt-4 text-lg font-bold">Travel Responsibly</h3>
            <p className="mt-2 text-sm leading-7 text-stone-300">
              Respect local traditions, follow site rules, keep the surroundings
              clean, and check local conditions before travelling.
            </p>
          </div>
        </aside>
      </section>

      {/* Related attractions */}
      {relatedAttractions.length > 0 && (
        <section className="border-t border-orange-100 bg-white py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
                  Continue Exploring
                </p>
                <h2 className="mt-2 text-2xl font-bold text-stone-900 sm:text-3xl">
                  More Places to Discover
                </h2>
              </div>

              <Link
                to="/attractions"
                className="inline-flex items-center gap-2 text-sm font-bold text-orange-700 hover:text-orange-900"
              >
                View All
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedAttractions.map((item) => {
                const RelatedIcon = categoryIcons[item.category] ?? Compass;

                return (
                  <Link
                    key={item.id}
                    to={`/attractions/${item.slug}`}
                    className="group overflow-hidden rounded-2xl border border-orange-100 bg-orange-50/50 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative h-48 overflow-hidden bg-orange-100">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <RelatedIcon size={48} className="text-orange-400" />
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      <p className="text-xs font-semibold text-orange-700">
                        {item.category}
                      </p>
                      <h3 className="mt-2 text-lg font-bold text-stone-900">
                        {item.name}
                      </h3>
                      <p className="mt-2 flex items-center gap-1 text-sm text-stone-500">
                        <MapPin size={14} />
                        {item.location}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-orange-700">
                        Explore Destination
                        <ArrowRight
                          size={16}
                          className="transition group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

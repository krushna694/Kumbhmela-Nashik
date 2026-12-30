import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";
import { motion } from "motion/react";

interface DestinationCardProps {
  title: string;
  description: string;
  image: string;
  location?: string;
  path: string;
  category?: string;
}

function DestinationCard({
  title,
  description,
  image,
  location = "Nashik, Maharashtra",
  path,
  category = "Discover",
}: DestinationCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group h-full overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-orange-900/10"
    >
      <Link
        to={path}
        className="block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
      >
        <div className="relative aspect-[16/11] overflow-hidden bg-orange-100">
          <img
            src={image}
            alt={title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />

          <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/90 px-3 py-1.5 text-xs font-bold text-orange-800 backdrop-blur-md">
            {category}
          </span>

          <div className="absolute bottom-4 left-4 flex items-center gap-2 text-sm font-medium text-white">
            <MapPin size={15} />
            {location}
          </div>

          <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-orange-700 shadow-lg transition-all duration-300 group-hover:rotate-45 group-hover:bg-orange-500 group-hover:text-white">
            <ArrowUpRight size={20} />
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold text-stone-900 transition-colors group-hover:text-orange-700">
            {title}
          </h3>

          <p className="mt-3 text-sm leading-7 text-stone-600">{description}</p>

          <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-700">
            Explore destination
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

export default DestinationCard;

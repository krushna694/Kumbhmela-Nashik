import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";

function PublicFooter() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3 sm:px-6 lg:px-8">
        <div>
          <h2 className="mb-4 text-xl font-bold text-white">
            Kumbhmela Nashik
          </h2>
          <p className="max-w-sm text-sm leading-7 text-gray-400">
            Your information guide to Nashik and Trimbakeshwar Kumbh Mela,
            including important places, attractions, events and visitor
            facilities.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm">
            <Link to="/about" className="hover:text-orange-400">
              About Kumbh
            </Link>
            <Link to="/places" className="hover:text-orange-400">
              Kumbh Places
            </Link>
            <Link to="/attractions" className="hover:text-orange-400">
              Attractions
            </Link>
            <Link to="/events" className="hover:text-orange-400">
              Events
            </Link>
            <Link to="/visitor-guide" className="hover:text-orange-400">
              Visitor Guide
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">Location</h3>
          <p className="flex items-start gap-2 text-sm leading-7 text-gray-400">
            <MapPin size={19} className="mt-1 shrink-0 text-orange-500" />
            Nashik – Trimbakeshwar, Maharashtra, India
          </p>
        </div>
      </div>

      <div className="border-t border-gray-800 px-4 py-5 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Kumbhmela Nashik. All rights reserved.
      </div>
    </footer>
  );
}

export default PublicFooter;

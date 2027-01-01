import { attractions } from "../../attractions/data/attractions";
import type { MapLocation, MapLocationCategory } from "../types/map.types";

function getMapCategory(category: string): MapLocationCategory {
  switch (category) {
    case "Temples":
      return "TEMPLE";

    case "Forts":
      return "FORT";

    case "Caves & Heritage":
      return "CAVES_HERITAGE";

    case "Nature":
      return "NATURE";

    case "Waterfalls":
      return "WATERFALL";

    case "Museums":
      return "MUSEUM";

    case "Wildlife":
      return "WILDLIFE";

    default:
      throw new Error(`Unsupported attraction category: ${category}`);
  }
}

// Convert existing attraction records into map locations.
// Attractions without coordinates are excluded.
export const attractionMapLocations: MapLocation[] = attractions
  .filter(
    (attraction) =>
      typeof attraction.latitude === "number" &&
      typeof attraction.longitude === "number",
  )
  .map((attraction) => ({
    id: attraction.id,
    name: attraction.name,
    slug: attraction.slug,
    category: getMapCategory(attraction.category),
    description: attraction.description,
    location: attraction.location,
    district: attraction.district,
    latitude: attraction.latitude!,
    longitude: attraction.longitude!,
    featured: attraction.featured ?? false,
    directionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${attraction.name}, ${attraction.location}, ${attraction.district}, Maharashtra`,
    )}`,
  }));

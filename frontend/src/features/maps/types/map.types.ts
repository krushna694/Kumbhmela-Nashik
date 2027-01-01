export type MapLocationCategory =
  | "TEMPLE"
  | "FORT"
  | "CAVES_HERITAGE"
  | "NATURE"
  | "WATERFALL"
  | "MUSEUM"
  | "WILDLIFE";

export type MapLocation = {
  id: number;
  name: string;
  slug: string;
  category: MapLocationCategory;
  description: string;
  location: string;
  district: string;
  latitude: number;
  longitude: number;
  featured?: boolean;
  directionsUrl?: string;
};

export type MapCategoryFilter = {
  label: string;
  value: MapLocationCategory | "ALL";
};

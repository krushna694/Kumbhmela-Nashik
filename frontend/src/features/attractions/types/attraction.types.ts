export type AttractionCategory =
  | "Temples"
  | "Forts"
  | "Caves & Heritage"
  | "Nature"
  | "Waterfalls"
  | "Museums"
  | "Wildlife";

export type Attraction = {
  id: number;
  slug: string;
  name: string;
  location: string;
  district: string;
  category: AttractionCategory;
  description: string;
  image?: string;
  gallery?: string[];
  featured?: boolean;
  history?: string;
  culturalSignificance?: string;
  bestTimeToVisit?: string;
  estimatedVisitDuration?: string;
  difficulty?: "Easy" | "Moderate" | "Difficult";
  latitude?: number;
  longitude?: number;
};

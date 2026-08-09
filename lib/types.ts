export type LocationName =
  | "Karimnagar"
  | "Srisailam"
  | "Hyderabad"
  | "Rajahmundry"
  | "South Africa";

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  location: LocationName;
  year: string;
  description: string;
  imageUrl: string;
}

export interface LocationData {
  name: LocationName;
  images: string[];
}

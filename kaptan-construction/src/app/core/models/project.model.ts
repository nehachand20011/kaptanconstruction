export type ProjectCategory =
  | 'commercial'
  | 'residential'
  | 'infrastructure'
  | 'roads'
  | 'bridges'
  | 'industrial'
  | 'other';

export type ProjectStatus = 'ongoing' | 'completed' | 'upcoming';

export interface Project {
  id: string;
  slug: string;
  name: string;
  location: string;
  category: ProjectCategory;
  status: ProjectStatus;
  completionYear?: number;
  description: string;
  shortDescription: string;
  imageUrl: string;
  images: string[];
  client: string;
  area?: string;
  value?: string;
  features: string[];
}

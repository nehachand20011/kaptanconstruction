export type GalleryCategory = 'all' | 'projects' | 'construction' | 'equipment' | 'team' | 'events';

export interface GalleryItem {
  id: string;
  imageUrl: string;
  thumbnailUrl: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  alt: string;
}

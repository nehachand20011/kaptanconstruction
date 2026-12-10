export interface Equipment {
  id: string;
  name: string;
  type: string;
  description: string;
  imageUrl: string;
  specifications: Record<string, string>;
}

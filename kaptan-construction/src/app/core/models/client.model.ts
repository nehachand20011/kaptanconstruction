export interface Client {
  id: string;
  name: string;
  logoUrl: string;
  industry: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientRole: string;
  companyName: string;
  content: string;
  avatarUrl: string;
  rating: number;
}

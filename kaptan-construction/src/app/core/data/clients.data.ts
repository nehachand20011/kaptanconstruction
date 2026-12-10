import { Client, Testimonial } from '../models';

export const CLIENTS: Client[] = [
  { id: '1', name: 'Meridian Development Group', logoUrl: '', industry: 'Real Estate Development' },
  { id: '2', name: 'Istanbul Metropolitan Municipality', logoUrl: '', industry: 'Government' },
  { id: '3', name: 'TurkProperty Holdings', logoUrl: '', industry: 'Real Estate' },
  { id: '4', name: 'General Directorate of Highways', logoUrl: '', industry: 'Government' },
  { id: '5', name: 'Izmir Metropolitan Municipality', logoUrl: '', industry: 'Government' },
  { id: '6', name: 'Anatolian Tourism Group', logoUrl: '', industry: 'Hospitality' },
  { id: '7', name: 'Bursa Industrial Corp', logoUrl: '', industry: 'Industrial' },
  { id: '8', name: 'Akdeniz Real Estate', logoUrl: '', industry: 'Real Estate' },
  { id: '9', name: 'Ministry of Transport', logoUrl: '', industry: 'Government' },
  { id: '10', name: 'Ege Energy Systems', logoUrl: '', industry: 'Energy' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    clientName: 'Ahmet Yilmaz',
    clientRole: 'CEO',
    companyName: 'Meridian Development Group',
    content:
      'Kaptan Construction delivered our flagship residential tower on time and within budget. Their professionalism, attention to detail, and commitment to quality made them the ideal partner for this landmark project.',
    avatarUrl: '',
    rating: 5,
  },
  {
    id: '2',
    clientName: 'Elif Kaya',
    clientRole: 'Project Director',
    companyName: 'Istanbul Metropolitan Municipality',
    content:
      'Working with Kaptan Construction on the bridge expansion project was a seamless experience. Their engineering expertise and ability to manage complex infrastructure challenges was impressive.',
    avatarUrl: '',
    rating: 5,
  },
  {
    id: '3',
    clientName: 'Murat Demir',
    clientRole: 'Managing Director',
    companyName: 'TurkProperty Holdings',
    content:
      'The Ankara Business Park project exceeded our expectations. Kaptan Construction delivered a LEED Gold certified complex that sets new standards for commercial construction in the region.',
    avatarUrl: '',
    rating: 5,
  },
  {
    id: '4',
    clientName: 'Selin Arslan',
    clientRole: 'Head of Operations',
    companyName: 'Bursa Industrial Corp',
    content:
      'Kaptan Construction demonstrated exceptional capability in constructing our logistics hub. Their understanding of industrial requirements and modern construction techniques made the project a success.',
    avatarUrl: '',
    rating: 5,
  },
];

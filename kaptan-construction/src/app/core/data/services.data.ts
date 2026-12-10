import { Service } from '../models';

export const SERVICES: Service[] = [
  {
    id: '1',
    slug: 'building-construction',
    title: 'Building Construction',
    shortDescription: 'End-to-end building construction from foundation to finishing.',
    description:
      'We deliver complete building construction services, managing every phase from site preparation and foundation work through structural framing, MEP installation, and interior finishing. Our experienced teams handle residential, commercial, and institutional projects with precision and quality.',
    icon: 'building',
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=600&fit=crop',
    benefits: ['Single point of responsibility', 'Quality-controlled construction', 'On-time delivery', 'Cost-effective solutions'],
    features: ['Foundation & Structural Work', 'MEP Installation', 'Interior Finishing', 'Quality Assurance'],
  },
  {
    id: '2',
    slug: 'road-construction',
    title: 'Road Construction',
    shortDescription: 'Highway and road infrastructure built to last.',
    description:
      'From local roads to major highways, we construct durable, well-engineered road networks. Our expertise includes earthworks, pavement design, drainage systems, and road furniture installation using modern equipment and techniques.',
    icon: 'road',
    imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&h=600&fit=crop',
    benefits: ['Durable infrastructure', 'Advanced pavement technology', 'Environmental compliance', 'Minimal traffic disruption'],
    features: ['Highway Construction', 'Asphalt & Concrete Pavements', 'Drainage Systems', 'Road Marking & Signage'],
  },
  {
    id: '3',
    slug: 'bridge-construction',
    title: 'Bridge Construction',
    shortDescription: 'Engineering bridges that connect communities.',
    description:
      'We design and build bridges across various scales and complexities, from pedestrian bridges to major vehicular crossings. Our team handles structural engineering, seismic design, and innovative construction methodologies.',
    icon: 'bridge',
    imageUrl: 'https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?w=800&h=600&fit=crop',
    benefits: ['Structural expertise', 'Seismic resilience', 'Innovative engineering', 'Long-lasting design'],
    features: ['Structural Engineering', 'Seismic Retrofitting', 'Suspension & Cable-Stayed', 'Bridge Rehabilitation'],
  },
  {
    id: '4',
    slug: 'infrastructure-development',
    title: 'Infrastructure Development',
    shortDescription: 'Large-scale infrastructure for growing communities.',
    description:
      'We undertake comprehensive infrastructure projects including water supply, sewage systems, stormwater management, and urban development. Our integrated approach ensures sustainable and resilient infrastructure solutions.',
    icon: 'infrastructure',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
    benefits: ['Holistic planning', 'Sustainable design', 'Regulatory compliance', 'Future-ready infrastructure'],
    features: ['Water Supply Systems', 'Sewage & Drainage', 'Urban Development', 'Utility Networks'],
  },
  {
    id: '5',
    slug: 'commercial-construction',
    title: 'Commercial Construction',
    shortDescription: 'Building spaces that drive business success.',
    description:
      'Our commercial construction services cover office buildings, retail centers, hospitality projects, and mixed-use developments. We create functional, attractive commercial spaces that meet modern business requirements.',
    icon: 'commercial',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    benefits: ['Business-focused design', 'Modern amenities', 'Energy efficiency', 'Brand-aligned spaces'],
    features: ['Office Buildings', 'Retail Complexes', 'Hotels & Hospitality', 'Mixed-Use Developments'],
  },
  {
    id: '6',
    slug: 'residential-construction',
    title: 'Residential Construction',
    shortDescription: 'Creating homes and communities that last.',
    description:
      'From individual luxury homes to large residential communities, we build living spaces with attention to comfort, aesthetics, and durability. Our residential projects range from apartments to gated communities.',
    icon: 'residential',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
    benefits: ['Quality living spaces', 'Custom design options', 'Modern amenities', 'Community-focused planning'],
    features: ['Luxury Homes', 'Apartment Complexes', 'Gated Communities', 'Interior Design'],
  },
  {
    id: '7',
    slug: 'renovation',
    title: 'Renovation & Restoration',
    shortDescription: 'Revitalizing existing structures with modern standards.',
    description:
      'We specialize in renovation and restoration projects that breathe new life into existing buildings. Whether upgrading structural integrity, modernizing interiors, or restoring historical features, we preserve value while enhancing performance.',
    icon: 'renovation',
    imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=600&fit=crop',
    benefits: ['Cost-effective upgrades', 'Heritage preservation', 'Modern compliance', 'Minimal disruption'],
    features: ['Structural Upgrades', 'Interior Renovation', 'Heritage Restoration', 'Seismic Strengthening'],
  },
  {
    id: '8',
    slug: 'project-management',
    title: 'Project Management',
    shortDescription: 'Expert oversight from concept to completion.',
    description:
      'Our project management services ensure your construction project is delivered on time, within budget, and to the highest quality standards. We provide end-to-end oversight including planning, procurement, scheduling, and quality control.',
    icon: 'management',
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
    benefits: ['Professional oversight', 'Budget control', 'Risk management', 'Quality assurance'],
    features: ['Project Planning', 'Cost Management', 'Quality Control', 'Risk Assessment'],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

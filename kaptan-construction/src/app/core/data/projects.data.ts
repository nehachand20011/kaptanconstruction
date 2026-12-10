import { Project } from '../models';

export const PROJECTS: Project[] = [
  {
    id: '1',
    slug: 'skyline-tower-residence',
    name: 'Skyline Tower Residence',
    location: 'Istanbul, Turkey',
    category: 'residential',
    status: 'completed',
    completionYear: 2024,
    description:
      'A 42-story luxury residential tower featuring modern architectural design, smart home systems, and premium finishes. The project includes 280 residential units, underground parking, and landscaped communal areas.',
    shortDescription: 'A 42-story luxury residential tower with 280 units and premium amenities.',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
    images: [],
    client: 'Meridian Development Group',
    area: '85,000 m²',
    value: '$120M',
    features: ['Smart Home Systems', 'Underground Parking', 'Rooftop Garden', 'Infinity Pool'],
  },
  {
    id: '2',
    slug: 'bosphorus-bridge-expansion',
    name: 'Bosphorus Bridge Expansion',
    location: 'Istanbul, Turkey',
    category: 'bridges',
    status: 'completed',
    completionYear: 2023,
    description:
      'Major expansion project enhancing the structural capacity and traffic flow of a critical bridge connection. Included seismic retrofitting, lane expansion, and intelligent traffic management systems.',
    shortDescription: 'Structural expansion and seismic retrofitting of a critical bridge connection.',
    imageUrl: 'https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?w=800&h=600&fit=crop',
    images: [],
    client: 'Istanbul Metropolitan Municipality',
    area: '2,400 m span',
    value: '$85M',
    features: ['Seismic Retrofitting', 'Lane Expansion', 'Smart Traffic Systems'],
  },
  {
    id: '3',
    slug: 'ankara-business-park',
    name: 'Ankara Business Park',
    location: 'Ankara, Turkey',
    category: 'commercial',
    status: 'completed',
    completionYear: 2024,
    description:
      'A premium commercial complex comprising three interconnected office towers, retail spaces, and a conference center. LEED Gold certified with sustainable building practices throughout.',
    shortDescription: 'LEED Gold certified commercial complex with three office towers.',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    images: [],
    client: 'TurkProperty Holdings',
    area: '120,000 m²',
    value: '$200M',
    features: ['LEED Gold Certified', 'Smart Building Systems', 'Conference Center', 'Retail Complex'],
  },
  {
    id: '4',
    slug: 'marmara-highway-project',
    name: 'Marmara Highway Project',
    location: 'Kocaeli, Turkey',
    category: 'roads',
    status: 'completed',
    completionYear: 2023,
    description:
      'Construction of a 48 km highway segment including tunnels, overpasses, and service areas. Featured advanced pavement technology and environmental mitigation measures.',
    shortDescription: '48 km highway construction with tunnels and advanced pavement technology.',
    imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&h=600&fit=crop',
    images: [],
    client: 'General Directorate of Highways',
    area: '48 km',
    value: '$350M',
    features: ['Tunnel Construction', 'Smart Highway Systems', 'Environmental Mitigation'],
  },
  {
    id: '5',
    slug: 'izmir-waterfront-development',
    name: 'Izmir Waterfront Development',
    location: 'Izmir, Turkey',
    category: 'infrastructure',
    status: 'ongoing',
    description:
      'Large-scale waterfront redevelopment including promenades, marina facilities, public parks, and mixed-use buildings. Transforming 3 km of coastline into a vibrant urban destination.',
    shortDescription: 'Waterfront redevelopment transforming 3 km of coastline.',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
    images: [],
    client: 'Izmir Metropolitan Municipality',
    area: '3 km coastline',
    value: '$180M',
    features: ['Marina Facilities', 'Public Parks', 'Mixed-Use Development', 'Promenades'],
  },
  {
    id: '6',
    slug: 'cappadocia-hotel-complex',
    name: 'Cappadocia Hotel Complex',
    location: 'Nevsehir, Turkey',
    category: 'commercial',
    status: 'completed',
    completionYear: 2024,
    description:
      'Boutique hotel complex featuring 120 rooms designed to harmonize with the unique geological landscape. Includes spa facilities, restaurants, and underground event spaces.',
    shortDescription: 'Boutique hotel complex harmonizing with unique geological landscape.',
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
    images: [],
    client: 'Anatolian Tourism Group',
    area: '25,000 m²',
    value: '$45M',
    features: ['Spa Facilities', 'Underground Event Spaces', 'Heritage Design', 'Eco-Friendly Construction'],
  },
  {
    id: '7',
    slug: 'industrial-zone-logistics',
    name: 'Industrial Zone Logistics Hub',
    location: 'Bursa, Turkey',
    category: 'industrial',
    status: 'ongoing',
    description:
      'State-of-the-art logistics center spanning 60,000 m² with automated warehousing, cold storage facilities, and multi-modal transport connections.',
    shortDescription: '60,000 m² logistics center with automated warehousing.',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
    images: [],
    client: 'Bursa Industrial Corp',
    area: '60,000 m²',
    value: '$95M',
    features: ['Automated Warehousing', 'Cold Storage', 'Multi-Modal Transport', 'Solar Power Integration'],
  },
  {
    id: '8',
    slug: 'antalya-residential-community',
    name: 'Antalya Residential Community',
    location: 'Antalya, Turkey',
    category: 'residential',
    status: 'completed',
    completionYear: 2025,
    description:
      'Modern residential community with 450 units across 8 buildings, featuring communal gardens, sports facilities, and a community center.',
    shortDescription: '450-unit residential community with modern amenities.',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
    images: [],
    client: 'Akdeniz Real Estate',
    area: '95,000 m²',
    value: '$110M',
    features: ['Communal Gardens', 'Sports Facilities', 'Community Center', 'Solar Panels'],
  },
  {
    id: '9',
    slug: 'izmir-istanbul-motorway',
    name: 'Izmir-Istanbul Motorway Section',
    location: 'Balikesir, Turkey',
    category: 'roads',
    status: 'ongoing',
    description:
      'Major motorway section including 4-lane divided highway with toll plazas, rest areas, and ecological corridors for wildlife passage.',
    shortDescription: 'Major motorway section with wildlife corridors and toll infrastructure.',
    imageUrl: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=800&h=600&fit=crop',
    images: [],
    client: 'Ministry of Transport',
    area: '65 km',
    value: '$420M',
    features: ['Wildlife Corridors', 'Toll Plazas', 'Smart Monitoring', 'Service Areas'],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: string): Project[] {
  if (category === 'all') return PROJECTS;
  return PROJECTS.filter((p) => p.category === category);
}

export function getProjectsByStatus(status: string): Project[] {
  if (status === 'all') return PROJECTS;
  return PROJECTS.filter((p) => p.status === status);
}

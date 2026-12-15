import devWaterfront from '../assets/images/dev-waterfront.jpg';
import propApartment from '../assets/images/prop-apartment.jpg';
import propVillaCoastal from '../assets/images/prop-villa-coastal.jpg';
import propVillaHillside from '../assets/images/prop-villa-hillside.jpg';
import propPenthouse from '../assets/images/prop-penthouse.jpg';
import heroVilla from '../assets/images/hero-villa.jpg';

export const developments = [
  {
    id: 'dev-1',
    name: 'Azure Horizon Residences',
    location: 'Miami Beach, FL',
    status: 'Upcoming',
    startingPrice: 2450000,
    completion: 'Q4 2027',
    units: '48 Sky Residences',
    architect: 'Studio Vance & Partners',
    image: devWaterfront,
    description:
      'Sculpted twin waterfront towers connected by landscaped sky bridges, featuring private marina slips and wellness spas.',
    highlights: ['Private Yacht Marina', 'Skyline Infinity Deck', '24/7 Concierge', 'LEED Gold Certified'],
  },
  {
    id: 'dev-2',
    name: 'The Limestone Pavilion',
    location: 'Beverly Hills, CA',
    status: 'Ongoing',
    startingPrice: 4100000,
    completion: 'Q2 2027',
    units: '14 Bespoke Villas',
    architect: 'Atelier Nord',
    image: heroVilla,
    description:
      'Gated enclave of cantilevered travertine and glass villas nestled in serene hillside gardens minutes from Rodeo Drive.',
    highlights: ['Gated Private Drive', 'Zero-Edge Lap Pools', 'Smart Climate Glass', 'Subterranean Garages'],
  },
  {
    id: 'dev-3',
    name: 'Solstice Glass Terraces',
    location: 'Tribeca, New York',
    status: 'Ongoing',
    startingPrice: 3250000,
    completion: 'Q1 2027',
    units: '32 Loft & Penthouse Suites',
    architect: 'Keller Architectural Group',
    image: propApartment,
    description:
      'Boutique urban sanctuary offering rounded wrap-around terraces, private elevator foyers, and curated art galleries.',
    highlights: ['Private Keyed Elevators', 'Rooftop Conservatory', 'Acoustic Triple Glazing', 'Wine Cellar Vault'],
  },
  {
    id: 'dev-4',
    name: 'Maris Cliffside Estates',
    location: 'Malibu, CA',
    status: 'Upcoming',
    startingPrice: 6800000,
    completion: 'Q3 2028',
    units: '8 Oceanfront Estates',
    architect: 'Studio Marina',
    image: propVillaCoastal,
    description:
      'Ultra-low-density coastal sanctuary perched above the Pacific, engineered for seamless indoor-outdoor entertaining.',
    highlights: ['Direct Cove Access', 'Cantilevered Sun Decks', 'Solar Microgrid', 'Private Wellness Pavilions'],
  },
  {
    id: 'dev-5',
    name: 'Belmont Crest Villas',
    location: 'Scottsdale, AZ',
    status: 'Completed',
    startingPrice: 1950000,
    completion: 'Ready for Occupancy',
    units: '22 Desert Modern Homes',
    architect: 'Solis Architecture',
    image: propVillaHillside,
    description:
      'Completed masterwork blending crisp white concrete overhangs with panoramic mountain views and shaded courtyard pools.',
    highlights: ['Immediate Move-In', 'Private Pickleball Club', 'Outdoor Summer Kitchens', 'Smart Home Automation'],
  },
  {
    id: 'dev-6',
    name: 'One Beacon Sky Club',
    location: 'Downtown Austin, TX',
    status: 'Completed',
    startingPrice: 1650000,
    completion: 'Ready for Occupancy',
    units: '64 Luxury Condominiums',
    architect: 'Meridian Design Studio',
    image: propPenthouse,
    description:
      'Move-in ready architectural tower crowning the waterfront district with a residents-only plunge pool lounge and fitness club.',
    highlights: ['Panoramic Rooftop Lounge', 'EV Charging Bays', 'Co-Working Conservatory', 'Concierge Valet'],
  },
];

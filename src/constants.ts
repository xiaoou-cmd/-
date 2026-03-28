export interface ArchiveCase {
  id: string;
  title: string;
  location: string;
  date: string;
  coordinates: string;
  description: string;
  imageUrl: string;
  tags: string[];
  status: 'STABLE' | 'EVOLVING' | 'CRITICAL';
}

export const ARCHIVE_DATA: ArchiveCase[] = [
  {
    id: '001',
    title: 'Cracked Conduit Moss',
    location: 'Industrial District, Sector 4',
    date: '2024.05.12',
    coordinates: '31.2304° N, 121.4737° E',
    description: 'A burst iron pipe has become a permanent hydration source for a dense colony of Bryophyta. The oxidation of the metal provides a mineral-rich substrate.',
    imageUrl: 'https://images.unsplash.com/photo-1545167622-3a6ac756aff4?auto=format&fit=crop&q=80&w=800',
    tags: ['Oxidation', 'Hydration', 'Bryophyta'],
    status: 'STABLE'
  },
  {
    id: '002',
    title: 'Fence-Bound Ivy',
    location: 'Residential Alley, Lane 12',
    date: '2024.06.20',
    coordinates: '31.2155° N, 121.4321° E',
    description: 'Hedera helix has completely integrated with a collapsed chain-link fence. The metal mesh now acts as a structural skeleton for the vertical forest.',
    imageUrl: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&q=80&w=800',
    tags: ['Structural Integration', 'Verticality', 'Hedera'],
    status: 'EVOLVING'
  },
  {
    id: '003',
    title: 'Asphalt Fern Colony',
    location: 'Abandoned Parking Lot B',
    date: '2024.08.05',
    coordinates: '31.2567° N, 121.5123° E',
    description: 'Pteridophyta emerging from deep fissures in aged asphalt. The subterranean moisture trapped beneath the heat-absorbing surface creates a micro-greenhouse.',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800',
    tags: ['Fissure', 'Heat Absorption', 'Pteridophyta'],
    status: 'EVOLVING'
  },
  {
    id: '004',
    title: 'Brickwork Succulents',
    location: 'Old Town, North Gate',
    date: '2024.09.15',
    coordinates: '31.2012° N, 121.4988° E',
    description: 'Sedum varieties colonizing the mortar gaps of a crumbling 19th-century brick wall. The porous nature of the old bricks retains essential moisture.',
    imageUrl: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&q=80&w=800',
    tags: ['Masonry', 'Porous', 'Sedum'],
    status: 'STABLE'
  },
  {
    id: '005',
    title: 'Concrete Rebar Vines',
    location: 'Demolition Site, Block 7',
    date: '2024.11.02',
    coordinates: '31.2789° N, 121.4567° E',
    description: 'Exposed steel reinforcement bars from a partially demolished pillar being reclaimed by Parthenocissus tricuspidata.',
    imageUrl: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=800',
    tags: ['Reinforcement', 'Reclamation', 'Vitaceae'],
    status: 'CRITICAL'
  }
];

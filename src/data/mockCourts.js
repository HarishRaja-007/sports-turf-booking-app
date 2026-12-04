/**
 * Mock catalog of sports turfs, badminton courts, and cricket nets.
 *
 * In a production app, this data would come from a backend database (REST/GraphQL).
 * Storing it here lets us build and test our entire booking workflow locally
 * before wiring up a real server.
 */

export const mockCourts = [
  {
    id: 'turf-fb-01',
    title: 'Skyline 5v5 Rooftop Turf',
    sport: 'Football',
    durationMinutes: 60,
    pricePerHour: 1400,
    surface: 'FIFA-Grade 50mm Artificial Grass',
    location: 'Indiranagar, Bengaluru',
    image:
      'https://images.unsplash.com/photo-1570498839593-e565b39455fc?auto=format&fit=crop&w=1000&q=80',
    description:
      'Floodlit rooftop 5-a-side football arena with shock-absorbing underlay, high-grip turf, and dugouts for squads.',
  },
  {
    id: 'turf-fb-02',
    title: 'Arena 7v7 Championship Pitch',
    sport: 'Football',
    durationMinutes: 60,
    pricePerHour: 1800,
    surface: 'Pro-Turf Hybrid Astro',
    location: 'Bandra West, Mumbai',
    image:
      'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1000&q=80',
    description:
      'Full-width 7v7 football ground equipped with FIFA-standard goalposts, anti-glare LED floodlights, and chilled drinking water.',
  },
  {
    id: 'court-bm-01',
    title: 'SmashZone Indoor Court A',
    sport: 'Badminton',
    durationMinutes: 60,
    pricePerHour: 600,
    surface: 'BWF-Approved Yonex Synthetic Mat',
    location: 'Koramangala, Bengaluru',
    image:
      'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1000&q=80',
    description:
      'Cushioned synthetic badminton court laid over sprung teakwood flooring with glare-free overhead lighting and zero wind drift.',
  },
  {
    id: 'court-bm-02',
    title: 'Apex Teakwood Badminton Hall',
    sport: 'Badminton',
    durationMinutes: 60,
    pricePerHour: 750,
    surface: 'Shock-Absorbing Maple Hardwood',
    location: 'Jubilee Hills, Hyderabad',
    image:
      'https://images.unsplash.com/photo-1564226803039-3e220a95321f?auto=format&fit=crop&w=1000&q=80',
    description:
      'Air-cooled indoor badminton court built for fast footwork and singles or doubles matches, with racket rentals available on-site.',
  },
  {
    id: 'net-cr-01',
    title: 'Pavilion Pro Box Cricket Turf',
    sport: 'Cricket',
    durationMinutes: 60,
    pricePerHour: 1200,
    surface: 'High-Density Coir & Astro Pitch',
    location: 'Andheri West, Mumbai',
    image:
      'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1000&q=80',
    description:
      'Enclosed high-net box cricket arena ideal for 8v8 corporate or weekend matches, featuring true bounce and digital scoreboard mounts.',
  },
  {
    id: 'net-cr-02',
    title: 'Yorker Academy Bowling Nets',
    sport: 'Cricket',
    durationMinutes: 60,
    pricePerHour: 900,
    surface: 'True-Bounce Synthetic Turf Strip',
    location: 'Viman Nagar, Pune',
    image:
      'https://images.unsplash.com/photo-1675693303492-9a5bc898bf94?auto=format&fit=crop&w=1000&q=80',
    description:
      'Dedicated 22-yard practice lanes with full-run-up space for pace bowlers, optional bowling machine support, and night floodlights.',
  },
];

export default mockCourts;

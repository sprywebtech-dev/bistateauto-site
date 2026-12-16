// Business facts, navigation and repeated content for the whole site.
// Edit here and every page, the header, the footer and the JSON-LD schema update together.

export const SITE_URL = 'https://bistateauto.com';
export const NAME = 'Bi-State Auto Service Center';
export const HOURS = 'Monday–Friday 7:30am–5:30pm';

export const FACEBOOK = 'https://www.facebook.com/bistateautoservicecenter/';
export const YOUTUBE = 'https://www.youtube.com/channel/UCfcRXp-qXD_-gsZ-oGvCJRg';
export const GOOGLE_MAP = 'https://www.google.com/maps?cid=3224428835915812124';
export const GOOGLE_REVIEW =
  'https://www.google.com/maps/place/Bi-State+Auto+Service+Center/@41.5743913,-90.5457733,17z/data=!3m1!4b1!4m5!3m4!1s0x87e235c737950077:0x2cbf78f14849cd1c!8m2!3d41.5743913!4d-90.5435846';

export type LocationKey = 'davenport' | 'moline';

export interface Location {
  city: string;
  state: string;
  label: string;
  street: string;
  zip: string;
  tel: string;
  e164: string;
  lat: number;
  lng: number;
  /** URL path of the location page (with slashes). */
  page: string;
  map: string;
  embed: string;
  photo: string;
  staff: string;
}

export const LOCATIONS: Record<LocationKey, Location> = {
  davenport: {
    city: 'Davenport',
    state: 'IA',
    label: 'Davenport, IA',
    street: '2209 E. 53rd St.',
    zip: '52807',
    tel: '(563) 355-5171',
    e164: '+15633555171',
    lat: 41.5743913,
    lng: -90.5435846,
    page: '/auto-repair-services-davenport-ia/',
    map: GOOGLE_MAP,
    embed:
      'https://maps.google.com/maps?sll=41.57447,-90.543628&sspn=0.0061641,0.0109864&cid=3224428835915812124&q=Bi-State+Auto+Service+Center&ie=UTF8&hq=&hnear=&ll=41.57447,-90.543628&spn=0.006295,0.006295&t=m&iwloc=A&output=embed',
    photo: 'loc-davenport.jpg',
    staff: 'Clint Hardesty, Service Manager',
  },
  moline: {
    city: 'Moline',
    state: 'IL',
    label: 'Moline, IL',
    street: '1849 15th St. Place',
    zip: '61265',
    tel: '(309) 736-2059',
    e164: '+13097362059',
    lat: 41.493408,
    lng: -90.514037,
    page: '/auto-repair-servicess-moline-il/',
    map: 'https://www.google.com/maps/search/?api=1&query=Bi-State+Auto+Service+1849+15th+St+Place+Moline+IL+61265',
    embed:
      'https://maps.google.com/maps?f=q&source=s_q&hl=en&geocode=&q=1849+15th+St.+Place+Moline,+IL+61265+&aq=&ie=UTF8&hq=&hnear=1849+15th+St+Pl,+Moline,+Illinois+61265&t=m&z=14&iwloc=A&ll=41.493408,-90.514037&output=embed',
    photo: 'loc-moline.jpg',
    staff: 'Jeff Lingafelter, Store Manager',
  },
};

export const DAVENPORT = LOCATIONS.davenport;
export const MOLINE = LOCATIONS.moline;

/** Cities named in the schema's areaServed. */
export const AREAS = ['Davenport, IA', 'Bettendorf, IA', 'Moline, IL', 'East Moline, IL', 'Rock Island, IL'];

export interface Service {
  /** URL path (with slashes). */
  href: string;
  /** Label in the menu, footer and lists. */
  label: string;
  /** Card title on the home page (services without one are left off the home grid). */
  cardTitle?: string;
  cardImage?: string;
  cardText?: string;
}

export const SERVICES: Service[] = [
  { href: '/oil-changes-and-tune/', label: 'Oil Changes', cardTitle: 'Oil Changes & Tune-Ups', cardImage: 'svc-oil-changes.jpg', cardText: 'Quality oil and filters plus a full multi-point check.' },
  { href: '/tune-up/', label: 'Vehicle Maintenance & Tune-Ups' },
  { href: '/brakes/', label: 'Brakes', cardTitle: 'Brakes', cardImage: 'brakes.jpg', cardText: 'Pads, rotors, drums and all anti-lock (ABS) systems.' },
  { href: '/mufflers/', label: 'Mufflers & Exhaust Systems', cardTitle: 'Mufflers & Exhaust', cardImage: 'svc-muffler-exhaust.jpg', cardText: 'Lifetime muffler warranty and custom dual exhaust.' },
  { href: '/shocks-and-struts/', label: 'Shocks & Struts', cardTitle: 'Shocks & Struts', cardImage: 'svc-struts-shocks.jpg', cardText: 'Restore a smooth, controlled, safe ride.' },
  { href: '/computerized-diagonistics/', label: 'Computerized Diagnostics & Electrical', cardTitle: 'Computerized Diagnostics', cardImage: 'diagonostics.jpg', cardText: 'Check engine light? We find the real problem.' },
  { href: '/wheel-alignment/', label: 'Steering, Suspension & Alignments', cardTitle: 'Steering, Suspension & Alignment', cardImage: 'svc-suspension-alignment.jpg', cardText: 'Full inspection before every alignment.' },
  { href: '/air-conditioning/', label: 'Air Conditioning', cardTitle: 'Air Conditioning Service & Repair', cardImage: 'AC-service.jpg', cardText: 'Honest A/C diagnosis and budget-friendly repairs.' },
  { href: '/engine-tranmission/', label: 'Engine / Transmission', cardTitle: 'Engine & Transmission', cardImage: 'engine.jpg', cardText: 'Remanufactured JASPER engines and transmissions.' },
];

export const NAV = [
  { href: '/fleet-maintainence/', label: 'Fleet Maintenance' },
  { href: '/testimonials/', label: 'Testimonials' },
  { href: '/service-history/', label: 'Service History' },
  { href: '/all-coupons/', label: 'Coupons' },
  { href: '/about-us/', label: 'About Us' },
];

export const TEAM = [
  {
    photo: 'heath-pacha.jpg', name: 'Heath Pacha', title: 'Service Advisor', location: 'Davenport',
    bio: 'Heath has more than 25 years of experience as a Service Advisor and is a graduate of WyoTech. Stop in to see Heath at our Davenport location today!',
  },
  {
    photo: 'cierra-avila.jpg', name: 'Cierra Avila', title: 'Office Manager', location: 'Davenport',
    bio: 'Cierra has over 7 years of experience as a Service Writer at 2 different dealerships before joining Bi-State. She is very knowledgeable when it comes to vehicle repairs and maintenance. She is great with customers and takes the time to explain recommended repairs, answer questions, and make sure the customer fully understands what their vehicle needs. Call or stop in to see Cierra at our Davenport location today!',
  },
  {
    photo: 'clint-hardesty.jpg', name: 'Clint Hardesty', title: 'Service Manager', location: 'Davenport',
    bio: 'Clint is a graduate of WyoTech and brings over 25 years of experience in the automotive industry, and has been with Bi-State for 15 years! Known for being knowledgeable, hardworking and friendly, Clint takes pride in helping customers and making sure their vehicles are in good hands. Stop in to see Clint at our Davenport location today!',
  },
  {
    photo: 'jeff-lingafelter.jpg', name: 'Jeff Lingafelter', title: 'Store Manager', location: 'Moline',
    bio: 'Jeff brings over 35 years of experience in the automotive industry. With decades of industry knowledge and experience, he is dedicated to helping customers and making sure their automotive needs are taken care of. Call or stop in to see Jeff at our Moline location today!',
  },
];

export const QUOTES = [
  { text: 'WONDERFUL technicians to work on my vehicle. I use them for ALL my automobile needs.', author: 'Rosie Whiting' },
  { text: 'Key word here is honesty. It’s hard to come by in this particular industry…', author: 'Manny Kardaras' },
  { text: 'Very knowledgeable, honest, helpful staff. Recommend them to everyone.', author: 'Amber Starling Jacks' },
  { text: 'I was a mechanic for 10 years… Now, I always take my vehicles to Bi-State.', author: 'Jamie Hoffman' },
];

/** Logo file stem → brand name. Logos without a file show the name instead. */
export const BRANDS: [string, string][] = [
  ['raybestos', 'Raybestos'], ['wagner', 'Wagner'], ['dynomax', 'Dynomax'], ['walker', 'Walker'], ['flowmaster', 'Flowmaster'],
  ['magnaflow', 'MagnaFlow'], ['michelin', 'Michelin'], ['cooper', 'Cooper'], ['hankook', 'Hankook'], ['toyo', 'Toyo Tires'],
  ['good-year', 'Goodyear'], ['bridgestone', 'Bridgestone'], ['dunlop', 'Dunlop'], ['bf-goodrich', 'BFGoodrich'],
  ['continental', 'Continental'], ['yokohoma', 'Yokohama'], ['monroe', 'Monroe'], ['moog', 'MOOG'], ['bilstien', 'Bilstein'],
  ['rancho', 'Rancho'], ['gabriel', 'Gabriel'],
];

export const FLEET_LOGOS = ['cribbs', 'dave', 'gabrilson', 'lift-system', 'precision', 'rkdixon', 'siefers'];

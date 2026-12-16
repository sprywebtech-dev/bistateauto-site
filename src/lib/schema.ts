// JSON-LD for every page: the organization, both shops (AutoRepair), the website, the page and its breadcrumbs.
import { SITE_URL, NAME, LOCATIONS, AREAS, FACEBOOK, YOUTUBE, GOOGLE_MAP, type LocationKey } from '../data/site';

export interface Crumb {
  name: string;
  href: string;
}

const LOGO = `${SITE_URL}/logo.png`;
const areaServed = AREAS.map((name) => ({ '@type': 'City', name }));
const businessId = (key: LocationKey) => `${SITE_URL}${LOCATIONS[key].page}#business`;

function shop(key: LocationKey) {
  const L = LOCATIONS[key];
  return {
    '@type': 'AutoRepair',
    '@id': businessId(key),
    name: `${NAME} - ${L.city}`,
    url: SITE_URL + L.page,
    image: LOGO,
    logo: LOGO,
    telephone: L.e164,
    address: { '@type': 'PostalAddress', streetAddress: L.street, addressLocality: L.city, addressRegion: L.state, postalCode: L.zip, addressCountry: 'US' },
    geo: { '@type': 'GeoCoordinates', latitude: L.lat, longitude: L.lng },
    hasMap: L.map,
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:30', closes: '17:30' },
    ],
    paymentAccepted: 'Visa, MasterCard, Discover',
    areaServed,
    parentOrganization: { '@id': `${SITE_URL}/#org` },
    sameAs: [FACEBOOK, YOUTUBE],
  };
}

/** Service schema for a service page. */
export function serviceSchema(path: string, name: string, description: string) {
  return {
    '@type': 'Service',
    '@id': `${SITE_URL}${path}#service`,
    name,
    serviceType: name,
    description,
    url: SITE_URL + path,
    provider: [{ '@id': businessId('davenport') }, { '@id': businessId('moline') }],
    areaServed,
  };
}

export function pageSchema(opts: { path: string; title: string; description: string; crumbs: Crumb[]; extra?: object[] }) {
  const canonical = SITE_URL + opts.path;
  const graph: object[] = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#org`,
      name: NAME,
      alternateName: ['Bi-State Auto', 'Bi-State Muffler and Brake'],
      url: `${SITE_URL}/`,
      logo: LOGO,
      foundingDate: '1978',
      slogan: 'Take it to Bi-State',
      sameAs: [FACEBOOK, YOUTUBE, GOOGLE_MAP],
      subOrganization: [{ '@id': businessId('davenport') }, { '@id': businessId('moline') }],
    },
    shop('davenport'),
    shop('moline'),
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: NAME, publisher: { '@id': `${SITE_URL}/#org` } },
    {
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: opts.title,
      description: opts.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#org` },
      breadcrumb: { '@id': `${canonical}#breadcrumb` },
      inLanguage: 'en-US',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: [{ name: 'Home', href: '/' }, ...opts.crumbs].map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: SITE_URL + c.href,
      })),
    },
    ...(opts.extra ?? []),
  ];
  return { '@context': 'https://schema.org', '@graph': graph };
}

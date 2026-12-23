// Business facts in schema.org form, for search engines and AI assistants.
// Only state what the pages themselves say, and never name a client.
import { PACKAGES, type Package } from './aiSavings'
import { CONTACT_EMAIL, LINKEDIN_URL, SITE_URL } from './site'

const ORGANIZATION_ID = `${SITE_URL}/#organization`
const PERSON_ID = `${SITE_URL}/#sergey`

export const homeStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: 'Adanac Alpine Advisory',
      legalName: 'Adanac Alpine Advisory Inc.',
      url: SITE_URL,
      logo: `${SITE_URL}/brand/adanac-mark-navy-clear.svg`,
      email: CONTACT_EMAIL,
      description: 'Digital banking business analysis and consulting for credit unions, banks and FinTechs.',
      address: { '@type': 'PostalAddress', addressRegion: 'BC', addressCountry: 'CA' },
      founder: { '@id': PERSON_ID },
      knowsAbout: ['VeriPark VeriChannel', 'Backbase', 'Salesforce Financial Services Cloud', 'Digital banking'],
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Sergey Pochikovskiy',
      image: `${SITE_URL}/images/sergey-headshot.jpg`,
      sameAs: [LINKEDIN_URL],
      worksFor: { '@id': ORGANIZATION_ID },
      knowsLanguage: ['en', 'ru'],
      alumniOf: ['UBC Sauder School of Business', 'Belarus State University of Economics'].map((name) => ({
        '@type': 'CollegeOrUniversity',
        name,
      })),
      hasCredential: [
        'Project Management Professional (PMP)',
        'Certified Business Analysis Professional (CBAP)',
        'Certified Scrum Product Owner (CSPO)',
        'Backbase Certified Consultant',
        'Salesforce Certified Administrator',
      ].map((name) => ({ '@type': 'EducationalOccupationalCredential', name })),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Adanac Alpine Advisory',
      url: SITE_URL,
      publisher: { '@id': ORGANIZATION_ID },
    },
  ],
}

const offer = (p: Package) => ({
  '@type': 'Offer',
  name: p.name,
  description: p.items.join('. '),
  priceSpecification: {
    '@type': 'PriceSpecification',
    priceCurrency: 'CAD',
    valueAddedTaxIncluded: false,
    ...(p.fromPrice ? { minPrice: p.price } : { price: p.price }),
  },
})

export const aiSetupStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'AI assistant setup for small businesses',
  serviceType: 'AI assistant setup and training',
  url: `${SITE_URL}/ai-savings`,
  areaServed: { '@type': 'AdministrativeArea', name: 'British Columbia, Canada' },
  provider: { '@type': 'Organization', '@id': ORGANIZATION_ID, name: 'Adanac Alpine Advisory', url: SITE_URL },
  offers: PACKAGES.map(offer),
}

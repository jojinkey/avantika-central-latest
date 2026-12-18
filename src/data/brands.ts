import type { AccountId, CompanyId, CompanyMeta } from './types'

export const COMPANIES: Record<CompanyId, CompanyMeta> = {
  basque: {
    id: 'basque',
    name: 'Basque',
    type: 'Restaurant · Venue · Bar',
    city: 'Dehradun · est. 1924',
    instagramUsername: '@experiencebasque',
    instagramUrl: 'https://instagram.com/experiencebasque',
  },
  kampai: {
    id: 'kampai',
    name: 'Kampai',
    type: 'Experiential Dining',
    city: 'Instagram-led · Japanese Izakaya',
    instagramUsername: '@experiencekampai',
    instagramUrl: 'https://instagram.com/experiencekampai',
  },
  elan: {
    id: 'elan',
    name: 'Embassy Elan',
    type: 'Heritage Dining',
    city: 'Gurugram · Elan Epic',
    instagramUsername: '@theembassyindia',
    instagramUrl: 'https://instagram.com/theembassyindia',
  },
  vasantkunj: {
    id: 'vasantkunj',
    name: 'Embassy Vasant Kunj',
    type: 'Heritage Dining',
    city: 'Delhi · Promenade Mall',
    instagramUsername: '@theembassyindia',
    instagramUrl: 'https://instagram.com/theembassyindia',
  },
  embassyC: {
    id: 'embassyC',
    name: 'Embassy Catering',
    type: 'Luxury Catering · est. 1948',
    city: 'Delhi NCR + Dehradun',
    instagramUsername: '@the_embassycatering',
    instagramUrl: 'https://instagram.com/the_embassycatering',
  },
}

export const accountOf = (c: CompanyId): AccountId => (c === 'elan' || c === 'vasantkunj' ? 'embassyR' : c)

import { useFounderData } from './useFounderData'
import { ratingViews } from '../data/founder'
import { isEmbassyRestaurant } from '../data/feeds'
import { useMemo } from 'react'
import { COMPANIES, accountOf } from '../data/brands'
import type { CompanyId } from '../data/types'
import { outletFor, summarize } from '../data/sheet'
import type { FinanceSummary } from '../data/sheet'
import { useSheet } from '../context/SheetContext'

export const BRAND_IDS: CompanyId[] = ['basque', 'kampai', 'elan', 'vasantkunj', 'embassyC']

export interface BrandStats {
  id: CompanyId
  name: string
  type: string
  city: string
  hasFinance: boolean
  today: FinanceSummary | null
  month: FinanceSummary | null
  followers?: number
  posts?: number
  rating?: number
  reviews?: number
}

/** Real numbers only: finance from the sheet, marketing from the sheet. Nothing is estimated. */
export function useBrandStats(): BrandStats[] {
  const { days, marketingData } = useSheet()
  const { data: founder } = useFounderData()
  return useMemo(
    () =>
      BRAND_IDS.map((id) => {
        const outlet = outletFor(id)
        const mk = marketingData[accountOf(id)]
        // Each Embassy restaurant has its own Google listing; only the Instagram account is shared.
        const own = isEmbassyRestaurant(id) ? ratingViews(founder.ratings, id)[0] : undefined
        return {
          id,
          name: COMPANIES[id].name,
          type: COMPANIES[id].type,
          city: COMPANIES[id].city,
          hasFinance: !!outlet,
          today: outlet ? summarize(days, outlet, 'today') : null,
          month: outlet ? summarize(days, outlet, 'this_month') : null,
          followers: mk?.instagramFollowers,
          posts: mk?.instagramPosts,
          rating: isEmbassyRestaurant(id) ? own?.latest : mk?.googleRating,
          reviews: isEmbassyRestaurant(id) ? own?.count : mk?.googleReviewCount,
        }
      }),
    [days, marketingData, founder],
  )
}

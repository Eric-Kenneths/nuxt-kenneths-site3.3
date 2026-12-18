import { apiRequest } from '@/api/apiClient'

// Location page content in Salon-API-10 (WebsiteController). Anonymous and read-only.
export function locationPageRepo() {
  const config = useRuntimeConfig()
  const baseUrl = `${config.public.salonApiBaseUrl}/Website`

  // Everything one location page shows: address, content, hours, rating, reviews and team.
  // An unknown route answers 404.
  async function getLocationPage(routeName) {
    return await apiRequest(
      `${baseUrl}/Locations/${encodeURIComponent(String(routeName).trim())}`,
      { method: 'GET' },
      'locationPageRepo.getLocationPage',
    )
  }

  // Google rating and review count for every location, for the locations list page.
  // Returns [{ locationCode, rating, reviews, reviewUrl }].
  async function getLocationRatings() {
    return await apiRequest(
      `${baseUrl}/LocationRatings`,
      { method: 'GET' },
      'locationPageRepo.getLocationRatings',
    )
  }

  return { getLocationPage, getLocationRatings }
}

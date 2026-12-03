import { apiRequest } from '@/api/apiClient'

// Google Maps directions link per location in Salon-API-10 (MarketingController). Anonymous and read-only.
export function locationDirectionsRepo() {
  const config = useRuntimeConfig()
  const baseUrl = `${config.public.salonApiBaseUrl}/Marketing`

  // Returns { locationCode, directionsUrl }. A location without a URL answers 404.
  async function getDirections(locationCode) {
    return await apiRequest(
      `${baseUrl}/SocialMedia/ForWeb/${encodeURIComponent(String(locationCode).trim())}`,
      { method: 'GET' },
      'locationDirectionsRepo.getDirections',
    )
  }

  return { getDirections }
}

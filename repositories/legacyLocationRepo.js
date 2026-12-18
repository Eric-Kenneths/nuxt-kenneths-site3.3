import { apiRequest } from '@/api/apiClient'

// Kenneths-API-9 location lookup. Legacy: remove when the technicians-at-other-locations list moves to Salon-API-10.
export function legacyLocationRepo() {
  const config = useRuntimeConfig()
  const baseUrl = `${config.public.legacyApiBaseUrl}/khsds`

  // Returns { techniciansOtherLocationViewModels: [{ employeeAlias, locationDescription }] }.
  async function getTechniciansOtherLocation(baseLocationCode) {
    return await apiRequest(
      `${baseUrl}/TechniciansOtherLocation/${encodeURIComponent(String(baseLocationCode).trim())}`,
      { method: 'GET' },
      'legacyLocationRepo.getTechniciansOtherLocation',
    )
  }

  return { getTechniciansOtherLocation }
}

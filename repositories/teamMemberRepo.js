import { apiRequest } from '@/api/apiClient'

// Team member profiles and their reviews in Salon-API-10 (MarketingController). Anonymous and read-only.
export function teamMemberRepo() {
  const config = useRuntimeConfig()
  const baseUrl = `${config.public.salonApiBaseUrl}/Marketing`

  // The Our Team page: { teamMembers: [...], leadership: [...] }. Each item is
  // { employeeCode, nickName, title, locationCode, locationDescription, citySlug, photoName };
  // photoName is never empty (the API supplies the placeholder). Leadership has no profile page.
  async function getTeamMembers() {
    return await apiRequest(
      `${baseUrl}/TeamMembers`,
      { method: 'GET' },
      'teamMemberRepo.getTeamMembers',
    )
  }

  // Returns { employeeCode, nickName, technicianTypeDescription, photoName, instagramUserName,
  // locationCode, locationDescription, bioDescription, ownershipInActionText, htmlReview,
  // htmlTitle, htmlMetaDescription }. An unknown location or alias answers 404.
  async function getProfile(locationCode, alias) {
    return await apiRequest(
      `${baseUrl}/TeamMembers/Profile/${encodeURIComponent(String(locationCode).trim())}/${encodeURIComponent(String(alias).trim())}`,
      { method: 'GET' },
      'teamMemberRepo.getProfile',
    )
  }

  // Returns [{ socialReviewId, reviewer, rating, reviewComment, reviewCreatedUtc, technicianPublishUtc }],
  // best rating first.
  async function getReviews(employeeCode, lowestRating, numberOfReviews) {
    return await apiRequest(
      `${baseUrl}/SocialReviews/Employee/${encodeURIComponent(String(employeeCode).trim())}/${lowestRating}/${numberOfReviews}`,
      { method: 'GET' },
      'teamMemberRepo.getReviews',
    )
  }

  return { getTeamMembers, getProfile, getReviews }
}

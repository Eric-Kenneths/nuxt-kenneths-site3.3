import { defineStore } from 'pinia'
import { teamMemberRepo } from '@/repositories/teamMemberRepo'
import { legacyLocationRepo } from '@/repositories/legacyLocationRepo'

// Reviews shown on a profile: 4.5 stars and up, at most 3.
const LOWEST_REVIEW_RATING = 4.5
const NUMBER_OF_REVIEWS = 3

export const useTeamMemberProfileStore = defineStore('teamMemberProfile', {
  state: () => ({
    // Profile from Salon-API-10 (see teamMemberRepo.getProfile).
    profile: null,
    reviews: [],
    // Description of the location this team member works at while their own is remodeling, or ''.
    // Legacy: Kenneths-API-9 TechniciansOtherLocation; Salon does not hold this.
    otherLocationDescription: '',
    loading: false,
    errorMessage: '',
  }),

  actions: {
    // A missing profile throws an error with status 404; the page decides how to show it.
    // Reviews and the other-location lookup never fail the page: without them it shows the
    // latest-review fallback and no remodel note.
    async loadProfile(locationCode, alias, otherLocationBaseCode = '') {
      // Repositories read runtimeConfig, which is only available before the first await.
      const repo = teamMemberRepo()
      const locationRepo = otherLocationBaseCode ? legacyLocationRepo() : null

      this.loading = true
      this.errorMessage = ''
      this.profile = null
      this.reviews = []
      this.otherLocationDescription = ''
      try {
        this.profile = await repo.getProfile(locationCode, alias)
      } catch (error) {
        this.errorMessage = error.message
        throw error
      } finally {
        this.loading = false
      }

      try {
        this.reviews = (await repo.getReviews(this.profile.employeeCode, LOWEST_REVIEW_RATING, NUMBER_OF_REVIEWS)) ?? []
      } catch (error) {
        this.reviews = []
        this.errorMessage = error.message
      }

      if (locationRepo) {
        try {
          const data = await locationRepo.getTechniciansOtherLocation(otherLocationBaseCode)
          const nickName = String(this.profile.nickName ?? '').trim().toLowerCase()
          const match = (data?.techniciansOtherLocationViewModels ?? [])
            .find((t) => String(t.employeeAlias ?? '').trim().toLowerCase() === nickName)
          this.otherLocationDescription = match?.locationDescription?.trim() ?? ''
        } catch (error) {
          this.otherLocationDescription = ''
          this.errorMessage = error.message
        }
      }

      return this.profile
    },
  },
})

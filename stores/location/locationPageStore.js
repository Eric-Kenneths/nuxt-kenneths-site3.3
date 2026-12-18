import { defineStore } from 'pinia'
import { locationPageRepo } from '@/repositories/locationPageRepo'

export const useLocationPageStore = defineStore('locationPage', {
  state: () => ({
    // Location page by route name, e.g. { polaris: { ... } }
    pages: {},
    // Google ratings for the locations list page: [{ locationCode, rating, reviews, reviewUrl }]
    ratings: [],
    loading: false,
    errorMessage: '',
  }),

  actions: {
    async loadLocationPage(routeName) {
      // Repositories read runtimeConfig, which is only available before the first await.
      const repo = locationPageRepo()

      this.loading = true
      this.errorMessage = ''
      try {
        this.pages[routeName] = await repo.getLocationPage(routeName)
        return this.pages[routeName]
      } catch (error) {
        this.errorMessage = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async loadLocationRatings() {
      const repo = locationPageRepo()

      this.errorMessage = ''
      try {
        this.ratings = (await repo.getLocationRatings()) ?? []
        return this.ratings
      } catch (error) {
        this.errorMessage = error.message
        throw error
      }
    },
  },
})

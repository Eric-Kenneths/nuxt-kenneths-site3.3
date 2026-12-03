import { defineStore } from 'pinia'
import { locationDirectionsRepo } from '@/repositories/locationDirectionsRepo'

export const useLocationDirectionsStore = defineStore('locationDirections', {
  state: () => ({
    // Directions URL by location code, e.g. { NG: 'https://maps.app.goo.gl/...' }
    directionsUrls: {},
    loading: false,
    errorMessage: '',
  }),

  getters: {
    directionsUrlFor: (state) => (locationCode) => state.directionsUrls[locationCode] ?? null,
  },

  actions: {
    // Pages fall back to the URL the legacy call returned when this fails (e.g. no URL loaded for the location).
    async loadDirections(locationCode) {
      // Repositories read runtimeConfig, which is only available before the first await.
      const repo = locationDirectionsRepo()

      this.loading = true
      this.errorMessage = ''
      try {
        const response = await repo.getDirections(locationCode)
        this.directionsUrls[locationCode] = response?.directionsUrl ?? null
        return this.directionsUrls[locationCode]
      } catch (error) {
        this.errorMessage = error.message
        throw error
      } finally {
        this.loading = false
      }
    },
  },
})

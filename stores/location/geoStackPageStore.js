import { defineStore } from 'pinia'
import { geoStackPageRepo } from '@/repositories/geoStackPageRepo'

export const useGeoStackPageStore = defineStore('geoStackPage', {
  state: () => ({
    pages: [],
    // { geoStackPage, location, gmbUrl, locationRoute, extendedDescription, locationServices } from Salon-API-10
    page: null,
    loading: false,
    errorMessage: '',
  }),

  actions: {
    async loadGeoStackPages() {
      this.loading = true
      this.errorMessage = ''
      try {
        // The API returns full HTML for every page; keep only the fields the link lists need so the
        // server-rendered payload stays small.
        const pages = await geoStackPageRepo().getGeoStackPages()
        this.pages = pages.map(({ geoStackPageId, locationRoute, pointOfInterestRoute, locationCode, placeName, title, createdUtc, updatedUtc }) => ({
          geoStackPageId, locationRoute, pointOfInterestRoute, locationCode, placeName, title, createdUtc, updatedUtc,
        }))
      } catch (error) {
        this.errorMessage = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    // A missing page throws an error with status 404; the page decides how to show it.
    async loadGeoStackPage(pointOfInterestRoute) {
      // Repositories read runtimeConfig, which is only available before the first await.
      const pageRepo = geoStackPageRepo()

      this.loading = true
      this.errorMessage = ''
      this.page = null
      try {
        this.page = await pageRepo.getGeoStackPage(pointOfInterestRoute)
      } catch (error) {
        this.errorMessage = error.message
        throw error
      } finally {
        this.loading = false
      }
    },
  },
})

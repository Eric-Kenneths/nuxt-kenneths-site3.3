import { defineStore } from 'pinia'
import { legacyLocationRepo } from '@/repositories/legacyLocationRepo'

// Spa technicians working at other locations while a base location is closed or remodeling.
// Legacy: backed by Kenneths-API-9 until locations move to Salon-API-10.
export const useTechniciansOtherLocationStore = defineStore('techniciansOtherLocation', {
  state: () => ({
    technicians: [],
    visible: false,
    loading: false,
    errorMessage: '',
  }),

  actions: {
    async loadTechnicians(baseLocationCode) {
      this.loading = true
      this.errorMessage = ''
      try {
        const data = await legacyLocationRepo().getTechniciansOtherLocation(baseLocationCode)
        this.technicians = data?.techniciansOtherLocationViewModels ?? []
      } catch (error) {
        this.technicians = []
        this.errorMessage = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    // Loads the list, then opens the dialog. On failure the dialog stays closed.
    async show(baseLocationCode) {
      await this.loadTechnicians(baseLocationCode)
      this.visible = true
    },

    hide() {
      this.visible = false
    },
  },
})

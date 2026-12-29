import { defineStore } from 'pinia'
import { teamMemberRepo } from '@/repositories/teamMemberRepo'

// The Our Team page: team members (each links to a profile page) and leadership (no profile page).
export const useTeamMemberListStore = defineStore('teamMemberList', {
  state: () => ({
    teamMembers: [],
    leadership: [],
    loading: false,
    errorMessage: '',
  }),

  actions: {
    async loadTeamMembers() {
      // Repositories read runtimeConfig, which is only available before the first await.
      const repo = teamMemberRepo()

      this.loading = true
      this.errorMessage = ''
      try {
        const data = await repo.getTeamMembers()
        this.teamMembers = data?.teamMembers ?? []
        this.leadership = data?.leadership ?? []
        return data
      } catch (error) {
        this.errorMessage = error.message
        throw error
      } finally {
        this.loading = false
      }
    },
  },
})

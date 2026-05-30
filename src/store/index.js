import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    currentUser: null,
    scheduleList: []
  }),

  actions: {
    setUser(user) {
      this.currentUser = user
      if (user) {
        sessionStorage.setItem('loginUser', user.username)
        this.loadSchedule()
      }
    },

    clearUser() {
      this.currentUser = null
      this.scheduleList = []
      sessionStorage.removeItem('loginUser')
    },

    loadSchedule() {
      if (this.currentUser) {
        const key = `scheduleList_${this.currentUser.username}`
        const savedSchedule = localStorage.getItem(key)
        this.scheduleList = savedSchedule ? JSON.parse(savedSchedule) : []
      }
    },

    saveSchedule() {
      if (this.currentUser) {
        const key = `scheduleList_${this.currentUser.username}`
        localStorage.setItem(key, JSON.stringify(this.scheduleList))
      }
    },

    addSchedule(schedule) {
      this.scheduleList.push({
        id: Date.now(),
        content: schedule.content,
        status: schedule.status || 'pending'
      })
      this.saveSchedule()
    },

    updateSchedule(id, updatedData) {
      const index = this.scheduleList.findIndex(item => item.id === id)
      if (index !== -1) {
        this.scheduleList[index] = { ...this.scheduleList[index], ...updatedData }
        this.saveSchedule()
      }
    },

    deleteSchedule(id) {
      this.scheduleList = this.scheduleList.filter(item => item.id !== id)
      this.saveSchedule()
    },

    toggleStatus(id) {
      const schedule = this.scheduleList.find(item => item.id === id)
      if (schedule) {
        schedule.status = schedule.status === 'completed' ? 'pending' : 'completed'
        this.saveSchedule()
      }
    }
  }
})

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isAuthenticated: false
  }),

  actions: {
    login() {
      this.isAuthenticated = true
    },

    logout() {
      this.isAuthenticated = false
    },

    checkAuth() {
      this.isAuthenticated = sessionStorage.getItem('loginUser') !== null
    }
  }
})
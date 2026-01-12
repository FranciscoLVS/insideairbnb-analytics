import { defineStore } from 'pinia'

const SIDEBAR_KEY = 'sidebarOpen'

export const useUIStore = defineStore('ui', {
    state: () => ({
        sidebarOpen: true
    }),

    actions: {
        // Inicializar estado a partir do localStorage
        initFromStorage() {
            try {
                const savedState = localStorage.getItem(SIDEBAR_KEY)
                if (savedState !== null) {
                    this.sidebarOpen = savedState === 'true'
                }
            } catch (error) {
                console.error('Erro ao restaurar estado UI:', error)
            }
        },

        // Toggle do sidebar
        toggleSidebar() {
            this.sidebarOpen = !this.sidebarOpen
            localStorage.setItem(SIDEBAR_KEY, this.sidebarOpen.toString())
        },

        // Definir estado do sidebar
        setSidebar(open) {
            this.sidebarOpen = open
            localStorage.setItem(SIDEBAR_KEY, open.toString())
        }
    }
})

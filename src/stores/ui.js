/**
 * @fileoverview Store Pinia para gestão do estado da interface do utilizador.
 * 
 * Este store é responsável por:
 * - Controlar a visibilidade do sidebar/menu de navegação
 * - Persistir preferências de UI no localStorage
 * - Gerir estados visuais globais da aplicação
 * 
 * @module stores/ui
 */

import { defineStore } from 'pinia'

// ============================================================================
// CONSTANTES
// ============================================================================

/** Chave para persistir estado do sidebar */
const SIDEBAR_KEY = 'sidebarOpen'

// ============================================================================
// DEFINIÇÃO DO STORE
// ============================================================================

/**
 * Store para gestão do estado da interface.
 * 
 * Controla elementos visuais globais como o sidebar,
 * persistindo as preferências do utilizador.
 * 
 * @example
 * ```javascript
 * import { useUIStore } from '@/stores/ui.js'
 * 
 * const uiStore = useUIStore()
 * uiStore.toggleSidebar() // Alterna visibilidade do sidebar
 * ```
 */
export const useUIStore = defineStore('ui', {
    /**
     * Estado inicial do store
     * @returns {Object} Estado com sidebarOpen
     */
    state: () => ({
        /** @type {boolean} Controla se o sidebar está visível */
        sidebarOpen: true
    }),

    actions: {
        /**
         * Inicializa o estado a partir do localStorage.
         * Restaura as preferências de UI guardadas anteriormente.
         * 
         * @returns {void}
         */
        initFromStorage() {
            try {
                const savedState = localStorage.getItem(SIDEBAR_KEY)
                if (savedState !== null) {
                    this.sidebarOpen = savedState === 'true'
                }
            } catch (error) {
                console.error('[UIStore] Erro ao restaurar estado UI:', error)
            }
        },

        /**
         * Alterna a visibilidade do sidebar.
         * O novo estado é persistido automaticamente no localStorage.
         * 
         * @returns {void}
         */
        toggleSidebar() {
            this.sidebarOpen = !this.sidebarOpen
            localStorage.setItem(SIDEBAR_KEY, this.sidebarOpen.toString())
        },

        /**
         * Define explicitamente o estado do sidebar.
         * 
         * @param {boolean} open - True para mostrar, false para esconder
         * @returns {void}
         */
        setSidebar(open) {
            this.sidebarOpen = open
            localStorage.setItem(SIDEBAR_KEY, open.toString())
        }
    }
})

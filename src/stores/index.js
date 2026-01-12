/**
 * @fileoverview Ponto de entrada central para todas as stores Pinia.
 * 
 * Este módulo exporta todas as stores da aplicação para facilitar imports.
 * 
 * @module stores
 * 
 * @example
 * ```javascript
 * import { useAuthStore, useUIStore, useDataStore } from '@/stores'
 * 
 * const authStore = useAuthStore()
 * const uiStore = useUIStore()
 * const dataStore = useDataStore()
 * ```
 */

// Store de autenticação - gestão de login/logout e perfil
export { useAuthStore } from './auth.js'

// Store de UI - gestão de estados visuais (sidebar, etc.)
export { useUIStore } from './ui.js'

// Store de dados - cache e persistência de dados da API
export { useDataStore } from './data.js'

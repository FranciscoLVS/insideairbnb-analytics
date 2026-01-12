/**
 * @fileoverview Store Pinia para gestão centralizada de dados da aplicação.
 * 
 * Este store é responsável por:
 * - Manter cache dos dados carregados da API
 * - Persistir dados no localStorage para sobreviver a recarregamentos
 * - Gerir o estado de loading e erros
 * - Sincronizar dados entre sessões
 * 
 * @module stores/data
 */

import { defineStore } from 'pinia'
import { getListingsByCity, getCities, getAnomalies } from '@/services/api.js'
import { discoverCities } from '@/services/cities.js'

// Chaves para persistência no localStorage
const STORAGE_KEYS = {
    CITIES: 'cached_cities',
    LISTINGS: 'cached_listings',
    STATS: 'cached_stats',
    LAST_FETCH: 'last_data_fetch',
    CACHE_DURATION: 1000 * 60 * 30 // 30 minutos
}

/**
 * Store para gestão de dados da aplicação InsideAirbnb
 * 
 * @example
 * ```javascript
 * import { useDataStore } from '@/stores/data.js'
 * 
 * const dataStore = useDataStore()
 * await dataStore.loadAllData()
 * console.log(dataStore.cities)
 * ```
 */
export const useDataStore = defineStore('data', {
    /**
     * Estado inicial do store
     * @returns {Object} Estado inicial com cidades, listagens e estatísticas
     */
    state: () => ({
        /** @type {Array} Lista de cidades disponíveis */
        cities: [],
        
        /** @type {Object} Mapa de listagens por cidade { cityId: listings[] } */
        listingsByCity: {},
        
        /** @type {Object} Estatísticas gerais calculadas */
        globalStats: {
            totalListings: 0,
            avgPrice: 0,
            totalCities: 0,
            anomalies: 0,
            highOccupancy: 0,
            priceOutliers: 0,
            highReviews: 0
        },
        
        /** @type {Object} Estatísticas por cidade { cityId: stats } */
        cityStats: {},
        
        /** @type {boolean} Indica se os dados estão a ser carregados */
        loading: false,
        
        /** @type {string|null} Mensagem de erro, se existir */
        error: null,
        
        /** @type {number|null} Timestamp do último carregamento */
        lastFetch: null,
        
        /** @type {boolean} Indica se os dados foram inicializados */
        initialized: false
    }),

    /**
     * Getters computados para acesso aos dados
     */
    getters: {
        /**
         * Verifica se a cache ainda é válida
         * @param {Object} state - Estado atual
         * @returns {boolean} True se a cache é válida
         */
        isCacheValid: (state) => {
            if (!state.lastFetch) return false
            const now = Date.now()
            return (now - state.lastFetch) < STORAGE_KEYS.CACHE_DURATION
        },

        /**
         * Obtém todas as listagens de todas as cidades
         * @param {Object} state - Estado atual
         * @returns {Array} Array com todas as listagens
         */
        allListings: (state) => {
            return Object.values(state.listingsByCity).flat()
        },

        /**
         * Obtém o total de listagens
         * @param {Object} state - Estado atual
         * @returns {number} Total de listagens
         */
        totalListings: (state) => {
            return state.globalStats.totalListings
        },

        /**
         * Obtém cidades com estatísticas
         * @param {Object} state - Estado atual
         * @returns {Array} Cidades com dados de estatísticas
         */
        citiesWithStats: (state) => {
            return state.cities.map(city => ({
                ...city,
                stats: state.cityStats[city.id] || {
                    listings: 0,
                    avgPrice: 0,
                    occupancy: 0
                }
            }))
        }
    },

    /**
     * Actions para manipulação dos dados
     */
    actions: {
        /**
         * Inicializa o store carregando dados do localStorage
         * Deve ser chamado no mounted do App.vue
         */
        initFromStorage() {
            try {
                // Carregar cidades
                const cachedCities = localStorage.getItem(STORAGE_KEYS.CITIES)
                if (cachedCities) {
                    this.cities = JSON.parse(cachedCities)
                }

                // Carregar listagens
                const cachedListings = localStorage.getItem(STORAGE_KEYS.LISTINGS)
                if (cachedListings) {
                    this.listingsByCity = JSON.parse(cachedListings)
                }

                // Carregar estatísticas
                const cachedStats = localStorage.getItem(STORAGE_KEYS.STATS)
                if (cachedStats) {
                    const stats = JSON.parse(cachedStats)
                    this.globalStats = stats.global || this.globalStats
                    this.cityStats = stats.byCity || {}
                }

                // Carregar timestamp
                const lastFetch = localStorage.getItem(STORAGE_KEYS.LAST_FETCH)
                if (lastFetch) {
                    this.lastFetch = parseInt(lastFetch, 10)
                }

                this.initialized = true
            } catch (error) {
                console.error('[DataStore] Erro ao restaurar dados do localStorage:', error)
                this.clearCache()
            }
        },

        /**
         * Persiste o estado atual no localStorage
         */
        persistToStorage() {
            try {
                localStorage.setItem(STORAGE_KEYS.CITIES, JSON.stringify(this.cities))
                localStorage.setItem(STORAGE_KEYS.LISTINGS, JSON.stringify(this.listingsByCity))
                localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify({
                    global: this.globalStats,
                    byCity: this.cityStats
                }))
                localStorage.setItem(STORAGE_KEYS.LAST_FETCH, String(Date.now()))
            } catch (error) {
                console.error('[DataStore] Erro ao persistir dados:', error)
            }
        },

        /**
         * Limpa toda a cache de dados
         */
        clearCache() {
            this.cities = []
            this.listingsByCity = {}
            this.globalStats = {
                totalListings: 0,
                avgPrice: 0,
                totalCities: 0,
                anomalies: 0,
                highOccupancy: 0,
                priceOutliers: 0,
                highReviews: 0
            }
            this.cityStats = {}
            this.lastFetch = null

            // Limpar localStorage
            Object.values(STORAGE_KEYS).forEach(key => {
                if (typeof key === 'string') {
                    localStorage.removeItem(key)
                }
            })
        },

        /**
         * Carrega todas as cidades disponíveis
         * @param {boolean} forceRefresh - Força recarregamento mesmo com cache válida
         * @returns {Promise<Array>} Lista de cidades
         */
        async loadCities(forceRefresh = false) {
            // Usar cache se válida
            if (!forceRefresh && this.cities.length > 0 && this.isCacheValid) {
                return this.cities
            }

            try {
                this.loading = true
                this.error = null

                const cities = await discoverCities()
                this.cities = cities
                this.globalStats.totalCities = cities.length

                this.persistToStorage()
                return cities
            } catch (error) {
                console.error('[DataStore] Erro ao carregar cidades:', error)
                this.error = 'Erro ao carregar cidades. Verifique se o servidor está a correr.'
                throw error
            } finally {
                this.loading = false
            }
        },

        /**
         * Carrega listagens de uma cidade específica
         * @param {string} cityId - ID da cidade
         * @param {boolean} forceRefresh - Força recarregamento
         * @returns {Promise<Array>} Listagens da cidade
         */
        async loadListingsByCity(cityId, forceRefresh = false) {
            // Usar cache se válida
            if (!forceRefresh && this.listingsByCity[cityId] && this.isCacheValid) {
                return this.listingsByCity[cityId]
            }

            try {
                this.loading = true
                const listings = await getListingsByCity(cityId)
                
                this.listingsByCity[cityId] = listings
                this.calculateCityStats(cityId, listings)
                
                this.persistToStorage()
                return listings
            } catch (error) {
                console.error(`[DataStore] Erro ao carregar listagens de ${cityId}:`, error)
                throw error
            } finally {
                this.loading = false
            }
        },

        /**
         * Calcula estatísticas para uma cidade
         * @param {string} cityId - ID da cidade
         * @param {Array} listings - Listagens da cidade
         */
        calculateCityStats(cityId, listings) {
            let totalPrice = 0
            let priceCount = 0
            let totalAvailability = 0

            listings.forEach(listing => {
                // Processar preço
                let price = listing.price || 0
                if (typeof price === 'string') {
                    price = parseFloat(price.replace(/[$,]/g, ''))
                }
                if (!isNaN(price) && price > 0 && price < 5000) {
                    totalPrice += price
                    priceCount++
                }

                // Processar disponibilidade
                const availability = parseInt(listing.availability_365)
                if (!isNaN(availability)) {
                    totalAvailability += availability
                }
            })

            const avgPrice = priceCount > 0 ? Math.round(totalPrice / priceCount) : 0
            const avgOccupancy = listings.length > 0 
                ? Math.round(100 - (totalAvailability / listings.length / 365 * 100))
                : 0

            this.cityStats[cityId] = {
                listings: listings.length,
                avgPrice,
                occupancy: avgOccupancy,
                totalReviews: listings.reduce((sum, l) => sum + (parseInt(l.number_of_reviews) || 0), 0)
            }
        },

        /**
         * Carrega todos os dados necessários para a aplicação
         * @param {boolean} forceRefresh - Força recarregamento completo
         */
        async loadAllData(forceRefresh = false) {
            try {
                this.loading = true
                this.error = null

                // Carregar cidades primeiro
                await this.loadCities(forceRefresh)

                // Carregar listagens de todas as cidades em paralelo
                await Promise.all(
                    this.cities.map(city => this.loadListingsByCity(city.id, forceRefresh))
                )

                // Calcular estatísticas globais
                this.calculateGlobalStats()
                
                this.lastFetch = Date.now()
                this.persistToStorage()
            } catch (error) {
                console.error('[DataStore] Erro ao carregar dados:', error)
                this.error = 'Erro ao carregar dados. Verifique a conexão.'
            } finally {
                this.loading = false
            }
        },

        /**
         * Calcula estatísticas globais agregando todas as cidades
         */
        calculateGlobalStats() {
            let totalListings = 0
            let totalPrice = 0
            let priceCount = 0
            let anomalies = 0
            let highOccupancy = 0
            let priceOutliers = 0
            let highReviews = 0

            Object.entries(this.listingsByCity).forEach(([cityId, listings]) => {
                totalListings += listings.length
                const cityAvg = this.cityStats[cityId]?.avgPrice || 0

                listings.forEach(listing => {
                    // Preço
                    let price = listing.price || 0
                    if (typeof price === 'string') {
                        price = parseFloat(price.replace(/[$,]/g, ''))
                    }
                    if (!isNaN(price) && price > 0 && price < 5000) {
                        totalPrice += price
                        priceCount++
                    }

                    // Anomalias
                    const availability = parseInt(listing.availability_365)
                    const reviews = parseInt(listing.number_of_reviews)

                    if (!isNaN(availability) && availability < 30) {
                        highOccupancy++
                        anomalies++
                    }
                    if (!isNaN(price) && cityAvg > 0 && price > cityAvg * 2) {
                        priceOutliers++
                        anomalies++
                    }
                    if (!isNaN(reviews) && reviews > 500) {
                        highReviews++
                    }
                })
            })

            this.globalStats = {
                totalListings,
                avgPrice: priceCount > 0 ? Math.round(totalPrice / priceCount) : 0,
                totalCities: this.cities.length,
                anomalies,
                highOccupancy,
                priceOutliers,
                highReviews
            }
        },

        /**
         * Obtém listagens de uma cidade (com fallback para cache)
         * @param {string} cityId - ID da cidade
         * @returns {Array} Listagens da cidade
         */
        getListings(cityId) {
            return this.listingsByCity[cityId] || []
        }
    }
})

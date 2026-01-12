<template>
  <div class="min-h-[calc(100vh-60px)] bg-gray-100 flex flex-col">
    <!-- Barra com botão voltar -->
    <div class="bg-gray-100 px-8 pt-4 pb-2 max-md:px-4 flex-shrink-0">
      <button 
        @click="$router.back()" 
        class="flex items-center gap-2 px-3 py-2 bg-white rounded-full shadow-sm hover:shadow-md transition-all text-gray-700 hover:text-gray-900"
        title="Voltar"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        <span class="text-sm font-medium">Voltar</span>
      </button>
    </div>

    <!-- Main content -->
    <main class="flex-1 p-8 max-md:p-4">
      <div class="max-w-6xl mx-auto">
        <!-- Header with stats -->
        <div class="mb-6">
          <div class="flex items-center justify-between flex-wrap gap-4 mb-4">
            <div>
              <h1 class="text-2xl font-bold text-gray-900 mb-1">🚨 Central de Alertas</h1>
              <p class="text-gray-500 text-sm">Monitorização de anomalias nos alojamentos locais</p>
            </div>
            <CitySelector 
              v-model="selectedCity" 
              :cities="availableCities"
              active-class="bg-[#f8d0d0]"
            />
          </div>
          
          <!-- Stats cards -->
          <div class="grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1">
            <div class="bg-white rounded-xl p-4 shadow-sm border-l-4 border-red-500">
              <div class="text-2xl font-bold text-red-600">{{ totalAnomalies }}</div>
              <div class="text-sm text-gray-500">Total de Alertas</div>
            </div>
            <div class="bg-white rounded-xl p-4 shadow-sm border-l-4 border-orange-500">
              <div class="text-2xl font-bold text-orange-600">{{ highOccupancyList.length }}</div>
              <div class="text-sm text-gray-500">Alta Ocupação</div>
            </div>
            <div class="bg-white rounded-xl p-4 shadow-sm border-l-4 border-blue-500">
              <div class="text-2xl font-bold text-blue-600">{{ highReviewsList.length }}</div>
              <div class="text-sm text-gray-500">Muitas Reviews</div>
            </div>
            <div class="bg-white rounded-xl p-4 shadow-sm border-l-4 border-purple-500">
              <div class="text-2xl font-bold text-purple-600">{{ highPriceList.length }}</div>
              <div class="text-sm text-gray-500">Preço Elevado</div>
            </div>
          </div>
        </div>

        <!-- Anomalies grid -->
        <div class="grid grid-cols-3 gap-6 max-lg:grid-cols-1">
          <!-- High Occupancy Card -->
          <div class="bg-white rounded-xl shadow-sm overflow-hidden">
            <div class="bg-gradient-to-r from-red-500 to-red-600 px-4 py-3">
              <div class="flex items-center gap-2 text-white">
                <span class="text-xl">🔥</span>
                <div>
                  <h3 class="font-semibold">Alta Ocupação</h3>
                  <p class="text-xs text-red-100">Disponibilidade &lt; 30 dias/ano</p>
                </div>
              </div>
            </div>
            <div class="p-4 max-h-[400px] overflow-y-auto">
              <div v-if="highOccupancyList.length === 0" class="text-center text-gray-400 py-8">
                <svg class="w-10 h-10 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p class="mt-2">Sem anomalias</p>
              </div>
              <div 
                v-for="item in highOccupancyList" 
                :key="'occ-' + item.id"
                class="flex items-center justify-between p-3 mb-2 bg-red-50 rounded-lg hover:bg-red-100 transition-colors cursor-pointer"
                @click="showDetails(item)"
              >
                <div>
                  <div class="font-medium text-gray-800 text-sm">ID: {{ item.id }}</div>
                  <div class="text-xs text-gray-500 truncate max-w-[150px]">{{ item.name }}</div>
                </div>
                <div class="text-right">
                  <div class="text-red-600 font-bold text-sm">{{ item.availability_365 }} dias</div>
                  <div class="text-xs text-gray-400">disponíveis</div>
                </div>
              </div>
            </div>
          </div>

          <!-- High Reviews Card -->
          <div class="bg-white rounded-xl shadow-sm overflow-hidden">
            <div class="bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-3">
              <div class="flex items-center gap-2 text-white">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                <div>
                  <h3 class="font-semibold">Muitas Reviews</h3>
                  <p class="text-xs text-blue-100">&gt; 500 avaliações</p>
                </div>
              </div>
            </div>
            <div class="p-4 max-h-[400px] overflow-y-auto">
              <div v-if="highReviewsList.length === 0" class="text-center text-gray-400 py-8">
                <svg class="w-10 h-10 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p class="mt-2">Sem anomalias</p>
              </div>
              <div 
                v-for="item in highReviewsList" 
                :key="'rev-' + item.id"
                class="flex items-center justify-between p-3 mb-2 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer"
                @click="showDetails(item)"
              >
                <div>
                  <div class="font-medium text-gray-800 text-sm">ID: {{ item.id }}</div>
                  <div class="text-xs text-gray-500 truncate max-w-[150px]">{{ item.name }}</div>
                </div>
                <div class="text-right">
                  <div class="text-blue-600 font-bold text-sm">{{ item.number_of_reviews }}</div>
                  <div class="text-xs text-gray-400">reviews</div>
                </div>
              </div>
            </div>
          </div>

          <!-- High Price Card -->
          <div class="bg-white rounded-xl shadow-sm overflow-hidden">
            <div class="bg-gradient-to-r from-purple-500 to-purple-600 px-4 py-3">
              <div class="flex items-center gap-2 text-white">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h3 class="font-semibold">Preço Elevado</h3>
                  <p class="text-xs text-purple-100">&gt; 2x preço médio (€{{ Math.round(averagePrice) }})</p>
                </div>
              </div>
            </div>
            <div class="p-4 max-h-[400px] overflow-y-auto">
              <div v-if="highPriceList.length === 0" class="text-center text-gray-400 py-8">
                <svg class="w-10 h-10 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p class="mt-2">Sem anomalias</p>
              </div>
              <div 
                v-for="item in highPriceList" 
                :key="'price-' + item.id"
                class="flex items-center justify-between p-3 mb-2 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors cursor-pointer"
                @click="showDetails(item)"
              >
                <div>
                  <div class="font-medium text-gray-800 text-sm">ID: {{ item.id }}</div>
                  <div class="text-xs text-gray-500 truncate max-w-[150px]">{{ item.name }}</div>
                </div>
                <div class="text-right">
                  <div class="text-purple-600 font-bold text-sm">€{{ item.priceValue }}</div>
                  <div class="text-xs text-gray-400">{{ item.priceRatio }}x a média</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Detail Modal -->
        <div v-if="selectedListing" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" @click.self="selectedListing = null">
          <div class="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden">
            <div class="bg-gradient-to-r from-gray-800 to-gray-900 px-6 py-4">
              <div class="flex justify-between items-start">
                <div class="text-white">
                  <h3 class="font-bold text-lg">{{ selectedListing.name || 'Alojamento #' + selectedListing.id }}</h3>
                  <p class="text-gray-300 text-sm">ID: {{ selectedListing.id }}</p>
                </div>
                <button @click="selectedListing = null" class="text-white/70 hover:text-white text-2xl">&times;</button>
              </div>
            </div>
            <div class="p-6">
              <div class="grid grid-cols-2 gap-4">
                <div class="bg-gray-50 rounded-lg p-3">
                  <div class="text-xs text-gray-500">Bairro</div>
                  <div class="font-medium text-gray-800">{{ selectedListing.neighbourhood || 'N/A' }}</div>
                </div>
                <div class="bg-gray-50 rounded-lg p-3">
                  <div class="text-xs text-gray-500">Tipo</div>
                  <div class="font-medium text-gray-800">{{ selectedListing.room_type || 'N/A' }}</div>
                </div>
                <div class="bg-gray-50 rounded-lg p-3">
                  <div class="text-xs text-gray-500">Preço/Noite</div>
                  <div class="font-medium text-gray-800">€{{ selectedListing.priceValue || formatPrice(selectedListing.price) }}</div>
                </div>
                <div class="bg-gray-50 rounded-lg p-3">
                  <div class="text-xs text-gray-500">Disponibilidade</div>
                  <div class="font-medium text-gray-800">{{ selectedListing.availability_365 }} dias/ano</div>
                </div>
                <div class="bg-gray-50 rounded-lg p-3">
                  <div class="text-xs text-gray-500">Reviews</div>
                  <div class="font-medium text-gray-800">{{ selectedListing.number_of_reviews }}</div>
                </div>
                <div class="bg-gray-50 rounded-lg p-3">
                  <div class="text-xs text-gray-500">Host</div>
                  <div class="font-medium text-gray-800">{{ selectedListing.host_name || 'N/A' }}</div>
                </div>
              </div>
              <div class="mt-4 pt-4 border-t border-gray-200">
                <div class="text-xs text-gray-500 mb-1">Última Review</div>
                <div class="text-gray-800">{{ selectedListing.last_review || 'N/A' }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import CitySelector from '@/components/CitySelector.vue'
import { getAvailableCityIds, getDefaultCity } from '@/services/cities.js'
import { getListingsByCity } from '@/services/api.js'

export default {
  name: 'AnomaliesPage',
  components: {
    CitySelector
  },
  data() {
    return {
      selectedCity: '',
      availableCities: [],
      listings: [],
      highOccupancyList: [],
      highReviewsList: [],
      highPriceList: [],
      averagePrice: 0,
      selectedListing: null
    }
  },
  computed: {
    totalAnomalies() {
      return this.highOccupancyList.length + this.highReviewsList.length + this.highPriceList.length
    }
  },
  async mounted() {
    await this.loadCities()
    this.loadData()
  },
  watch: {
    selectedCity() {
      this.loadData()
    }
  },
  methods: {
    async loadCities() {
      try {
        this.availableCities = await getAvailableCityIds()
        this.selectedCity = await getDefaultCity() || this.availableCities[0]
      } catch (error) {
        console.error('Error loading cities:', error)
        this.availableCities = ['Porto_Portugal', 'Lisbon_Portugal', 'Amsterdam_NorthHolland_TheNetherlands', 'albany']
        this.selectedCity = 'Porto_Portugal'
      }
    },
    async loadData() {
      if (!this.selectedCity) return
      try {
        this.listings = await getListingsByCity(this.selectedCity)
        this.detectAnomalies()
      } catch (error) {
        console.error('Error loading data:', error)
      }
    },
    formatPrice(price) {
      if (!price) return '0'
      if (typeof price === 'string') {
        return parseFloat(price.replace(/[$,]/g, '')).toFixed(0)
      }
      return price.toFixed(0)
    },
    detectAnomalies() {
      // Calculate average price
      let totalPrice = 0
      let priceCount = 0
      
      this.listings.forEach(listing => {
        let price = listing.price || 0
        if (typeof price === 'string') {
          price = parseFloat(price.replace(/[$,]/g, ''))
        }
        if (!isNaN(price) && price > 0 && price < 10000) {
          totalPrice += price
          priceCount++
        }
      })
      
      this.averagePrice = priceCount > 0 ? totalPrice / priceCount : 100

      // Detect high occupancy (availability_365 < 30 means high occupancy)
      this.highOccupancyList = this.listings
        .filter(l => {
          const availability = parseInt(l.availability_365)
          return !isNaN(availability) && availability < 30
        })
        .sort((a, b) => parseInt(a.availability_365) - parseInt(b.availability_365))
        .slice(0, 10)
        .map(l => ({
          ...l,
          availability_365: parseInt(l.availability_365)
        }))

      // Detect listings with > 500 reviews
      this.highReviewsList = this.listings
        .filter(l => {
          const reviews = parseInt(l.number_of_reviews)
          return !isNaN(reviews) && reviews > 500
        })
        .sort((a, b) => parseInt(b.number_of_reviews) - parseInt(a.number_of_reviews))
        .slice(0, 10)
        .map(l => ({
          ...l,
          number_of_reviews: parseInt(l.number_of_reviews)
        }))

      // If not enough high reviews, lower threshold to 200
      if (this.highReviewsList.length < 3) {
        this.highReviewsList = this.listings
          .filter(l => {
            const reviews = parseInt(l.number_of_reviews)
            return !isNaN(reviews) && reviews > 200
          })
          .sort((a, b) => parseInt(b.number_of_reviews) - parseInt(a.number_of_reviews))
          .slice(0, 10)
          .map(l => ({
            ...l,
            number_of_reviews: parseInt(l.number_of_reviews)
          }))
      }

      // Detect listings with price > 2x average
      this.highPriceList = this.listings
        .filter(l => {
          let price = l.price || 0
          if (typeof price === 'string') {
            price = parseFloat(price.replace(/[$,]/g, ''))
          }
          return !isNaN(price) && price > this.averagePrice * 2
        })
        .sort((a, b) => {
          const priceA = typeof a.price === 'string' ? parseFloat(a.price.replace(/[$,]/g, '')) : a.price
          const priceB = typeof b.price === 'string' ? parseFloat(b.price.replace(/[$,]/g, '')) : b.price
          return priceB - priceA
        })
        .slice(0, 10)
        .map(l => {
          const priceValue = typeof l.price === 'string' ? parseFloat(l.price.replace(/[$,]/g, '')) : l.price
          return {
            ...l,
            priceValue: Math.round(priceValue),
            priceRatio: (priceValue / this.averagePrice).toFixed(1)
          }
        })
    },
    showDetails(listing) {
      this.selectedListing = listing
    },
    goBack() {
      this.$router.back()
    },
    goHome() {
      this.$router.push('/home')
    }
  }
}
</script>

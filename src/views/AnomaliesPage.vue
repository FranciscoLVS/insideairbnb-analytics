<template>
  <div class="min-h-[calc(100vh-60px)] bg-gray-100 flex flex-col">
    <!-- Main content -->
    <main class="flex-1 p-8 flex justify-center max-md:p-4">
      <div class="bg-white rounded-[15px] p-6 shadow-sm w-full max-w-[900px]">
        <!-- Alerts header with city filter -->
        <div class="mb-4">
          <div class="flex flex-col gap-2">
            <h2 class="text-[1.1rem] font-semibold text-gray-800 bg-[#f8d0d0] px-4 py-2 rounded-lg inline-block w-fit m-0">Alertas</h2>
            <CitySelector 
              v-model="selectedCity" 
              :cities="availableCities"
              active-class="bg-[#f8d0d0]"
            />
          </div>
        </div>

        <!-- Anomalies table -->
        <div class="border border-gray-200 rounded-lg overflow-hidden">
          <!-- Column headers -->
          <div class="grid grid-cols-3 bg-[#f8d0d0]">
            <div class="px-4 py-3 font-semibold text-center text-sm text-gray-800 border-r border-gray-200">Alta ocupação</div>
            <div class="px-4 py-3 font-semibold text-center text-sm text-gray-800 border-r border-gray-200">{{ '>' }} 1000 reviews</div>
            <div class="px-4 py-3 font-semibold text-center text-sm text-gray-800">Preço dobro do médio</div>
          </div>

          <!-- Table body -->
          <div class="grid grid-cols-3">
            <div class="border-r border-gray-200">
              <div 
                v-for="(id, index) in highOccupancyIds" 
                :key="'occ-' + index"
                class="px-4 py-3 text-center text-sm text-gray-800 border-b border-gray-100 last:border-b-0"
              >
                {{ id }}
              </div>
            </div>
            <div class="border-r border-gray-200">
              <div 
                v-for="(id, index) in highReviewsIds" 
                :key="'rev-' + index"
                class="px-4 py-3 text-center text-sm text-gray-800 border-b border-gray-100 last:border-b-0"
              >
                {{ id }}
              </div>
            </div>
            <div>
              <div 
                v-for="(id, index) in highPriceIds" 
                :key="'price-' + index"
                class="px-4 py-3 text-center text-sm text-gray-800 border-b border-gray-100 last:border-b-0"
              >
                {{ id }}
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
      highOccupancyIds: [],
      highReviewsIds: [],
      highPriceIds: [],
      averagePrice: 0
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
        this.availableCities = ['porto', 'lisbon', 'amsterdam', 'albany']
        this.selectedCity = 'porto'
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
      this.highOccupancyIds = this.listings
        .filter(l => {
          const availability = parseInt(l.availability_365)
          return !isNaN(availability) && availability < 30
        })
        .slice(0, 5)
        .map(l => l.id)

      // Detect listings with > 1000 reviews
      this.highReviewsIds = this.listings
        .filter(l => {
          const reviews = parseInt(l.number_of_reviews)
          return !isNaN(reviews) && reviews > 1000
        })
        .slice(0, 5)
        .map(l => l.id)

      // If not enough high reviews, lower threshold
      if (this.highReviewsIds.length < 5) {
        this.highReviewsIds = this.listings
          .filter(l => {
            const reviews = parseInt(l.number_of_reviews)
            return !isNaN(reviews) && reviews > 100
          })
          .sort((a, b) => parseInt(b.number_of_reviews) - parseInt(a.number_of_reviews))
          .slice(0, 5)
          .map(l => l.id)
      }

      // Detect listings with price > 2x average
      this.highPriceIds = this.listings
        .filter(l => {
          let price = l.price || 0
          if (typeof price === 'string') {
            price = parseFloat(price.replace(/[$,]/g, ''))
          }
          return !isNaN(price) && price > this.averagePrice * 2
        })
        .slice(0, 5)
        .map(l => l.id)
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

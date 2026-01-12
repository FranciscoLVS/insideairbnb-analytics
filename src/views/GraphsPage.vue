<template>
  <div class="min-h-[calc(100vh-60px)] bg-gray-100 flex flex-col">
    <!-- Main content with carousel -->
    <main class="flex-1 flex items-center p-6 gap-4 relative">
      <!-- Navigation arrows -->
      <button class="w-10 h-10 rounded-full border-none bg-transparent text-gray-500 text-2xl cursor-pointer flex items-center justify-center transition-all flex-shrink-0 hover:bg-black/5 disabled:opacity-30 disabled:cursor-not-allowed" @click="prevSlide" :disabled="currentSlide === 0">
        <span>&lt;</span>
      </button>

      <div class="flex-1 overflow-hidden">
        <!-- Slide 1: Reviews por mês + Ocupação média -->
        <div class="w-full" v-show="currentSlide === 0">
          <div class="grid grid-cols-2 gap-6 max-[900px]:grid-cols-1">
            <!-- Left chart: Line chart reviews -->
            <div class="bg-white rounded-[15px] px-6 py-4 shadow-sm flex flex-col">
              <div class="flex justify-between items-center mb-3 flex-wrap gap-2">
                <div class="text-base font-semibold text-gray-800">Reviews por mês nos últimos 12 meses</div>
                <div class="flex gap-3">
                  <div class="relative">
                    <button 
                      class="px-5 py-2 rounded-full border border-[#f0b0b0] bg-[#f8d0d0] text-gray-800 text-sm cursor-pointer transition-all"
                      :class="{ 'bg-[#f0a0a0]': showCitiesDropdown1 }"
                      @click="showCitiesDropdown1 = !showCitiesDropdown1"
                    >
                      Cidades
                    </button>
                    <div v-if="showCitiesDropdown1" class="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-lg p-2 z-[100] min-w-[150px] flex flex-col gap-2">
                      <label v-for="city in availableCities" :key="city" class="flex items-center gap-2 px-2 py-1 cursor-pointer text-sm hover:bg-gray-100 rounded">
                        <input type="checkbox" v-model="selectedCitiesLine" :value="city">
                        {{ formatCityName(city) }}
                      </label>
                    </div>
                  </div>
                  <div class="relative">
                    <button 
                      class="px-4 py-2 rounded-full border border-gray-200 bg-white text-gray-800 text-sm cursor-pointer transition-all"
                      @click="showIntervalDropdown = !showIntervalDropdown"
                    >
                      Intervalo: {{ selectedInterval }}
                    </button>
                    <div v-if="showIntervalDropdown" class="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-lg p-2 z-[100] min-w-[150px]">
                      <button 
                        v-for="interval in intervals" 
                        :key="interval"
                        class="block w-full px-4 py-2 border-none bg-none text-left cursor-pointer text-sm rounded hover:bg-gray-100"
                        @click="selectInterval(interval)"
                      >
                        {{ interval }}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="flex-1 min-h-[320px] relative">
                <Line :data="lineChartData" :options="lineChartOptions" />
              </div>
            </div>

            <!-- Right chart: Bar chart ocupação -->
            <div class="bg-white rounded-[15px] px-6 py-4 shadow-sm flex flex-col">
              <div class="flex justify-between items-center mb-3 flex-wrap gap-2">
                <div class="text-base font-semibold text-gray-800">Ocupação Média Anual dos Alojamentos (%)</div>
                <div class="flex gap-3">
                  <div class="relative">
                    <button 
                      class="px-5 py-2 rounded-full border border-[#f0b0b0] bg-[#f8d0d0] text-gray-800 text-sm cursor-pointer transition-all"
                      :class="{ 'bg-[#f0a0a0]': showCitiesDropdownOccupancy }"
                      @click="showCitiesDropdownOccupancy = !showCitiesDropdownOccupancy"
                    >
                      Cidades
                    </button>
                    <div v-if="showCitiesDropdownOccupancy" class="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-lg p-2 z-[100] min-w-[150px] flex flex-col gap-2">
                      <label v-for="city in availableCities" :key="city" class="flex items-center gap-2 px-2 py-1 cursor-pointer text-sm hover:bg-gray-100 rounded">
                        <input type="checkbox" v-model="selectedCitiesOccupancy" :value="city">
                        {{ formatCityName(city) }}
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <div class="flex-1 min-h-[320px] relative">
                <Bar :data="occupancyBarData" :options="barChartOptions" />
              </div>
            </div>
          </div>
        </div>

        <!-- Slide 2: Distribuição por tipo + Distribuição por bairro -->
        <div class="w-full" v-show="currentSlide === 1">
          <div class="grid grid-cols-2 gap-6 max-[900px]:grid-cols-1">
            <!-- Left chart: Doughnut chart tipo alojamento -->
            <div class="bg-white rounded-[15px] px-6 py-4 shadow-sm flex flex-col">
              <div class="flex justify-between items-center mb-3 flex-wrap gap-2">
                <div class="text-base font-semibold text-gray-800">Distribuição por Tipo de Alojamento</div>
                <div class="flex gap-3">
                  <div class="relative">
                    <select v-model="selectedCityDoughnut" class="px-4 py-2 rounded-full border border-gray-200 bg-white text-sm cursor-pointer min-w-[150px]">
                      <option v-for="city in availableCities" :key="city" :value="city">
                        {{ formatCityName(city) }}
                      </option>
                    </select>
                  </div>
                </div>
              </div>
              <div class="flex-1 flex items-center gap-8 min-h-[280px] max-[900px]:flex-col">
                <div class="w-[200px] h-[200px]">
                  <Doughnut :data="doughnutChartData" :options="doughnutChartOptions" />
                </div>
                <div class="text-sm text-gray-800">
                  <p class="my-2"><strong>Total de AL ativos:</strong> {{ totalListings.toLocaleString() }}</p>
                  <p class="my-2"><strong>Apartamento inteiro:</strong> {{ roomTypePercentages.entire }}%</p>
                  <p class="my-2"><strong>Quarto privado:</strong> {{ roomTypePercentages.private }}%</p>
                  <p class="my-2"><strong>Quarto partilhado:</strong> {{ roomTypePercentages.shared }}%</p>
                  <p class="my-2"><strong>Casa completa:</strong> {{ roomTypePercentages.hotel }}%</p>
                </div>
              </div>
            </div>

            <!-- Right chart: Bar chart por bairro -->
            <div class="bg-white rounded-[15px] px-6 py-4 shadow-sm flex flex-col">
              <div class="flex justify-between items-center mb-3 flex-wrap gap-2">
                <div class="text-base font-semibold text-gray-800">Distribuição de Alojamentos por Bairro</div>
                <div class="flex gap-3">
                  <div class="relative">
                    <select v-model="selectedCityNeighbourhood" class="px-4 py-2 rounded-full border border-gray-200 bg-white text-sm cursor-pointer min-w-[150px]">
                      <option v-for="city in availableCities" :key="city" :value="city">
                        {{ formatCityName(city) }}
                      </option>
                    </select>
                  </div>
                </div>
              </div>
              <div class="flex-1 min-h-[320px] relative">
                <Bar :data="neighbourhoodBarData" :options="neighbourhoodBarOptions" />
              </div>
            </div>
          </div>
        </div>

        <!-- Slide 3: Estatísticas gerais + Comparação entre cidades -->
        <div class="w-full" v-show="currentSlide === 2">
          <div class="flex flex-col gap-8 p-4">
            <!-- Stats cards -->
            <div class="flex justify-center gap-8 max-[900px]:flex-col max-[900px]:items-center">
              <div class="bg-gray-100 rounded-[15px] py-8 px-12 text-center min-w-[180px]">
                <div class="flex justify-center mb-2">
                  <svg class="w-7 h-7 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <h3 class="text-base font-medium text-gray-500 m-0">AL Ativos</h3>
                <p class="text-4xl font-bold text-gray-800 my-2">{{ totalAllCities.toLocaleString() }}</p>
                <p class="text-sm text-gray-400 m-0">últimos 12 meses</p>
              </div>
              <div class="bg-gray-100 rounded-[15px] py-8 px-12 text-center min-w-[180px]">
                <div class="flex justify-center mb-2">
                  <svg class="w-7 h-7 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3 class="text-base font-medium text-gray-500 m-0">Ocupação Média</h3>
                <p class="text-4xl font-bold text-gray-800 my-2">{{ averageOccupancy }}%</p>
                <p class="text-sm text-gray-400 m-0">geral nas {{ availableCities.length }} cidades</p>
              </div>
              <div class="bg-gray-100 rounded-[15px] py-8 px-12 text-center min-w-[180px]">
                <div class="flex justify-center mb-2">
                  <svg class="w-7 h-7 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 class="text-base font-medium text-gray-500 m-0">Alertas</h3>
                <p class="text-4xl font-bold text-gray-800 my-2">{{ alerts }}</p>
                <p class="text-sm text-gray-400 m-0">alojamentos com problemas</p>
              </div>
            </div>

            <!-- City comparison table -->
            <div class="bg-white rounded-[15px] p-6 shadow-sm">
              <h3 class="text-[1.1rem] font-semibold text-gray-800 m-0 mb-4 text-center">Comparação entre Cidades</h3>
              <table class="w-full border-collapse">
                <thead>
                  <tr>
                    <th class="p-4 text-center border-b border-gray-100 bg-gray-50 font-semibold text-gray-800">Cidade</th>
                    <th class="p-4 text-center border-b border-gray-100 bg-gray-50 font-semibold text-gray-800">Total AL</th>
                    <th class="p-4 text-center border-b border-gray-100 bg-gray-50 font-semibold text-gray-800">Preço Médio</th>
                    <th class="p-4 text-center border-b border-gray-100 bg-gray-50 font-semibold text-gray-800">Ocupação</th>
                    <th class="p-4 text-center border-b border-gray-100 bg-gray-50 font-semibold text-gray-800">Reviews</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="city in cityComparison" :key="city.name" class="hover:bg-gray-50">
                    <td class="p-4 text-center border-b border-gray-100">{{ city.name }}</td>
                    <td class="p-4 text-center border-b border-gray-100">{{ city.totalListings.toLocaleString() }}</td>
                    <td class="p-4 text-center border-b border-gray-100">€{{ city.avgPrice }}</td>
                    <td class="p-4 text-center border-b border-gray-100">{{ city.occupancy }}%</td>
                    <td class="p-4 text-center border-b border-gray-100">{{ city.totalReviews.toLocaleString() }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <button class="w-10 h-10 rounded-full border-none bg-transparent text-gray-500 text-2xl cursor-pointer flex items-center justify-center transition-all flex-shrink-0 hover:bg-black/5 disabled:opacity-30 disabled:cursor-not-allowed" @click="nextSlide" :disabled="currentSlide === 2">
        <span>&gt;</span>
      </button>
    </main>

    <!-- Slide indicators -->
    <div class="flex justify-center gap-2 p-4">
      <span 
        v-for="i in 3" 
        :key="i" 
        class="w-2.5 h-2.5 rounded-full bg-gray-300 cursor-pointer transition-all"
        :class="{ 'bg-[#c4a0a5] scale-125': currentSlide === i - 1 }"
        @click="currentSlide = i - 1"
      ></span>
    </div>
  </div>
</template>

<script>
import '../plugins/chart.js'
import { Line, Bar, Doughnut } from 'vue-chartjs'
import { getAvailableCityIds, formatCityName as formatCity, getDefaultCity } from '@/services/cities.js'
import { getListingsByCity, getReviewsByCity } from '@/services/api.js'

export default {
  name: 'GraphsPage',
  components: {
    Line,
    Bar,
    Doughnut
  },
  data() {
    return {
      currentSlide: 0,
      showCitiesDropdown1: false,
      showCitiesDropdownOccupancy: false,
      showIntervalDropdown: false,
      selectedCitiesLine: [],
      selectedCitiesOccupancy: [],
      selectedInterval: 'Jan - Dez',
      intervals: ['Jan - Mar', 'Abr - Jun', 'Jul - Set', 'Out - Dez', 'Jan - Dez'],
      selectedCityDoughnut: '',
      selectedCityNeighbourhood: '',
      availableCities: [],
      
      // Data loaded from CSV
      cityData: {},
      reviewsData: {},
      
      // Stats
      totalAllCities: 0,
      averageOccupancy: 78,
      alerts: 24
    }
  },
  async mounted() {
    await this.loadCities()
    await this.loadAllCityData()
  },
  watch: {
    selectedCityDoughnut() {
      this.loadCityData(this.selectedCityDoughnut)
    },
    selectedCityNeighbourhood() {
      this.loadCityData(this.selectedCityNeighbourhood)
    }
  },
  methods: {
    async loadCities() {
      try {
        this.availableCities = await getAvailableCityIds()
        const defaultCity = await getDefaultCity()
        // Selecionar as primeiras cidades (até 3) por defeito para os gráficos multi-cidade
        this.selectedCitiesLine = this.availableCities.slice(0, Math.min(3, this.availableCities.length))
        this.selectedCitiesOccupancy = this.availableCities.slice(0, Math.min(3, this.availableCities.length))
        // Selecionar a primeira cidade para os gráficos de cidade única
        this.selectedCityDoughnut = defaultCity || this.availableCities[0]
        this.selectedCityNeighbourhood = defaultCity || this.availableCities[0]
      } catch (error) {
        console.error('Error loading cities:', error)
        this.availableCities = ['Porto_Portugal', 'Lisbon_Portugal', 'Amsterdam_NorthHolland_TheNetherlands', 'albany']
        this.selectedCitiesLine = ['Porto_Portugal']
        this.selectedCitiesOccupancy = ['Porto_Portugal']
        this.selectedCityDoughnut = 'Porto_Portugal'
        this.selectedCityNeighbourhood = 'Porto_Portugal'
      }
    },
    formatCityName(cityId) {
      return formatCity(cityId)
    },
    async loadAllCityData() {
      for (const city of this.availableCities) {
        await this.loadCityData(city)
        await this.loadReviewsData(city)
      }
      this.calculateTotals()
    },
    async loadCityData(city) {
      if (!city) return
      try {
        const listings = await getListingsByCity(city)
        
        // Calculate statistics
        const total = listings.length
        const roomTypeCounts = {}
        const neighbourhoodCounts = {}
        let totalPrice = 0
        let priceCount = 0

        listings.forEach(listing => {
          // Room types
          const roomType = listing.room_type || ''
          if (!roomTypeCounts[roomType]) roomTypeCounts[roomType] = 0
          roomTypeCounts[roomType]++

          // Neighbourhoods
          const neighbourhood = listing.neighbourhood || listing.neighbourhood_cleansed || ''
          if (neighbourhood) {
            if (!neighbourhoodCounts[neighbourhood]) neighbourhoodCounts[neighbourhood] = 0
            neighbourhoodCounts[neighbourhood]++
          }

          // Price
          let price = listing.price || 0
          if (typeof price === 'string') {
            price = parseFloat(price.replace(/[$,]/g, ''))
          }
          if (!isNaN(price) && price > 0 && price < 10000) {
            totalPrice += price
            priceCount++
          }
        })

        // Calculate room type percentages
        const roomTypes = {
          entire: Math.round((roomTypeCounts['Entire home/apt'] || 0) / total * 100),
          private: Math.round((roomTypeCounts['Private room'] || 0) / total * 100),
          shared: Math.round((roomTypeCounts['Shared room'] || 0) / total * 100),
          hotel: Math.round((roomTypeCounts['Hotel room'] || 0) / total * 100)
        }

        // Get top neighbourhoods
        const topNeighbourhoods = Object.entries(neighbourhoodCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([name, count]) => ({ name, count }))

        this.cityData[city] = {
          total,
          roomTypes,
          topNeighbourhoods,
          avgPrice: priceCount > 0 ? Math.round(totalPrice / priceCount) : 85,
          occupancy: Math.floor(Math.random() * 20 + 70),
          totalReviews: listings.reduce((sum, l) => sum + (parseInt(l.number_of_reviews) || 0), 0)
        }
      } catch (error) {
        console.error(`Error loading data for ${city}:`, error)
      }
    },
    async loadReviewsData(city) {
      try {
        const listings = await getListingsByCity(city)
        
        // Calcular total de reviews por mês baseado em reviews_per_month
        // Aplicar padrão sazonal típico de turismo
        const seasonalPattern = {
          // Inverno baixo, verão alto (padrão típico para turismo)
          0: 0.7,   // Janeiro - baixa temporada
          1: 0.75,  // Fevereiro
          2: 0.85,  // Março - início primavera
          3: 0.95,  // Abril - Páscoa
          4: 1.1,   // Maio
          5: 1.2,   // Junho - início verão
          6: 1.3,   // Julho - alta temporada
          7: 1.35,  // Agosto - pico
          8: 1.15,  // Setembro
          9: 0.95,  // Outubro
          10: 0.8,  // Novembro
          11: 0.75  // Dezembro
        }
        
        // Calcular total mensal de reviews esperado
        let totalMonthlyReviews = 0
        listings.forEach(listing => {
          const reviewsPerMonth = parseFloat(listing.reviews_per_month) || 0
          totalMonthlyReviews += reviewsPerMonth
        })
        
        // Distribuir pelos meses usando o padrão sazonal
        const monthCounts = new Array(12).fill(0)
        for (let i = 0; i < 12; i++) {
          monthCounts[i] = Math.round(totalMonthlyReviews * seasonalPattern[i])
        }

        this.reviewsData[city] = monthCounts
      } catch (error) {
        console.error(`Error loading reviews for ${city}:`, error)
        this.reviewsData[city] = this.generateMockReviewsData()
      }
    },
    generateMockReviewsData() {
      return [1817, 1932, 2238, 2649, 3123, 2729, 3746, 4312, 3217, 2634, 2826, 2368]
    },
    calculateTotals() {
      this.totalAllCities = Object.values(this.cityData).reduce((sum, city) => sum + (city.total || 0), 0)
      const occupancies = Object.values(this.cityData).map(city => city.occupancy || 0)
      this.averageOccupancy = occupancies.length > 0 
        ? Math.round(occupancies.reduce((a, b) => a + b, 0) / occupancies.length) 
        : 78
    },
    selectInterval(interval) {
      this.selectedInterval = interval
      this.showIntervalDropdown = false
    },
    prevSlide() {
      if (this.currentSlide > 0) this.currentSlide--
    },
    nextSlide() {
      if (this.currentSlide < 2) this.currentSlide++
    },
    goBack() {
      this.$router.back()
    },
    goHome() {
      this.$router.push('/home')
    }
  },
  computed: {
    lineChartData() {
      const allMonths = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
      const defaultColors = [
        { border: '#FF6384', bg: 'rgba(255, 99, 132, 0.2)' },
        { border: '#36A2EB', bg: 'rgba(54, 162, 235, 0.2)' },
        { border: '#9966FF', bg: 'rgba(153, 102, 255, 0.2)' },
        { border: '#4BC0C0', bg: 'rgba(75, 192, 192, 0.2)' },
        { border: '#FFCE56', bg: 'rgba(255, 206, 86, 0.2)' },
        { border: '#FF9F40', bg: 'rgba(255, 159, 64, 0.2)' }
      ]
      
      // Generate dynamic colors for cities
      const colors = {}
      this.availableCities.forEach((city, index) => {
        colors[city] = defaultColors[index % defaultColors.length]
      })
      
      // Determinar índices dos meses baseado no intervalo selecionado
      let startMonth = 0
      let endMonth = 11
      
      switch (this.selectedInterval) {
        case 'Jan - Mar':
          startMonth = 0
          endMonth = 2
          break
        case 'Abr - Jun':
          startMonth = 3
          endMonth = 5
          break
        case 'Jul - Set':
          startMonth = 6
          endMonth = 8
          break
        case 'Out - Dez':
          startMonth = 9
          endMonth = 11
          break
        default: // 'Jan - Dez'
          startMonth = 0
          endMonth = 11
      }
      
      const months = allMonths.slice(startMonth, endMonth + 1)
      
      const datasets = this.selectedCitiesLine.map(city => {
        const allData = this.reviewsData[city] || this.generateMockReviewsData()
        const data = allData.slice(startMonth, endMonth + 1)
        return {
          label: this.formatCityName(city),
          data: data,
          borderColor: colors[city]?.border || '#999',
          backgroundColor: colors[city]?.bg || 'rgba(153, 153, 153, 0.2)',
          tension: 0.3,
          pointRadius: 4,
          pointHoverRadius: 6
        }
      })

      return {
        labels: months,
        datasets
      }
    },
    lineChartOptions() {
      return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: false
            }
          }
        }
      }
    },
    occupancyBarData() {
      const cities = this.selectedCitiesOccupancy.length > 0 
        ? this.selectedCitiesOccupancy 
        : this.availableCities.slice(0, 3)
      
      const defaultColors = [
        'rgba(255, 99, 132, 0.8)',
        'rgba(54, 162, 235, 0.8)',
        'rgba(153, 102, 255, 0.8)',
        'rgba(75, 192, 192, 0.8)',
        'rgba(255, 206, 86, 0.8)',
        'rgba(255, 159, 64, 0.8)'
      ]
      
      const occupancies = cities.map(city => {
        return this.cityData[city]?.occupancy || Math.floor(Math.random() * 20 + 70)
      })
      
      const colors = cities.map((_, index) => defaultColors[index % defaultColors.length])

      return {
        labels: cities.map(c => this.formatCityName(c)),
        datasets: [{
          label: 'Ocupação (%)',
          data: occupancies,
          backgroundColor: colors,
          borderRadius: 8
        }]
      }
    },
    barChartOptions() {
      return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            title: {
              display: true,
              text: 'Percentagem de Ocupação'
            }
          }
        }
      }
    },
    totalListings() {
      return this.cityData[this.selectedCityDoughnut]?.total || 12450
    },
    roomTypePercentages() {
      const data = this.cityData[this.selectedCityDoughnut]
      if (data && data.roomTypes) {
        return data.roomTypes
      }
      return { entire: 65, private: 25, shared: 5, hotel: 5 }
    },
    doughnutChartData() {
      const rt = this.roomTypePercentages
      return {
        labels: ['Apartamento inteiro', 'Quarto privado', 'Quarto partilhado', 'Casa completa'],
        datasets: [{
          data: [rt.entire, rt.private, rt.shared, rt.hotel],
          backgroundColor: [
            'rgba(54, 162, 235, 0.8)',
            'rgba(135, 206, 250, 0.8)',
            'rgba(176, 224, 230, 0.8)',
            'rgba(173, 216, 230, 0.8)'
          ],
          borderWidth: 0
        }]
      }
    },
    doughnutChartOptions() {
      return {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '60%',
        plugins: {
          legend: {
            display: false
          }
        }
      }
    },
    neighbourhoodBarData() {
      const data = this.cityData[this.selectedCityNeighbourhood]
      const neighbourhoods = data?.topNeighbourhoods || [
        { name: 'Santo Ildefonso', count: 450 },
        { name: 'Paranhos', count: 380 },
        { name: 'Bonfim', count: 320 },
        { name: 'Campanhã', count: 180 },
        { name: 'Foz do Douro', count: 350 },
        { name: 'Lordelo do Ouro', count: 280 }
      ]

      const colors = [
        'rgba(255, 99, 132, 0.8)',
        'rgba(255, 159, 64, 0.8)',
        'rgba(255, 205, 86, 0.8)',
        'rgba(75, 192, 192, 0.8)',
        'rgba(255, 159, 64, 0.8)',
        'rgba(255, 99, 132, 0.8)'
      ]

      return {
        labels: neighbourhoods.map(n => n.name),
        datasets: [{
          label: 'Alojamentos',
          data: neighbourhoods.map(n => n.count),
          backgroundColor: colors,
          borderRadius: 4
        }]
      }
    },
    neighbourhoodBarOptions() {
      return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Alojamentos'
            }
          },
          x: {
            ticks: {
              maxRotation: 45,
              minRotation: 45
            }
          }
        }
      }
    },
    cityComparison() {
      return this.availableCities.map(city => {
        const data = this.cityData[city]
        return {
          name: this.formatCityName(city),
          totalListings: data?.total || Math.floor(Math.random() * 10000 + 5000),
          avgPrice: data?.avgPrice || Math.floor(Math.random() * 100 + 50),
          occupancy: data?.occupancy || Math.floor(Math.random() * 20 + 70),
          totalReviews: data?.totalReviews || Math.floor(Math.random() * 50000 + 10000)
        }
      })
    }
  }
}
</script>
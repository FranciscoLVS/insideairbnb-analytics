<template>
  <div class="min-h-[calc(100vh-60px)] bg-gray-100">
    <!-- Barra com botão voltar -->
    <div class="bg-gray-100 px-6 pt-4 pb-2">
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

    <!-- Header -->
    <div class="text-center p-6 pb-2">
      <h1 class="text-2xl font-semibold text-gray-900 mb-2">Comparação entre Cidades</h1>
      <p class="text-gray-500">Análise comparativa de métricas de alojamento</p>
    </div>

    <!-- Main content -->
    <main class="p-6 pt-2">
      <!-- City Selection -->
      <div class="bg-white rounded-xl p-6 shadow-sm mb-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">Selecionar Cidades para Comparar</h2>
        <div class="flex flex-wrap gap-3">
          <button 
            v-for="city in availableCities" 
            :key="city.id"
            class="px-4 py-2 rounded-full text-sm font-medium transition-all"
            :class="selectedCities.includes(city.id) 
              ? 'bg-[#D4B5B2] text-white border-2 border-[#C9A9A6]' 
              : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-[#D4B5B2]'"
            @click="toggleCity(city.id)"
          >
            {{ city.flag }} {{ city.name }}
          </button>
        </div>
        <p class="text-xs text-gray-400 mt-2">Clique para selecionar/desselecionar cidades (mínimo 2)</p>
      </div>

      <!-- Comparison Table -->
      <div v-if="selectedCities.length >= 2" class="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
        <table class="w-full">
          <thead>
            <tr class="bg-[#D4B5B2]">
              <th class="p-4 text-left font-semibold text-gray-900">Métrica</th>
              <th 
                v-for="cityId in selectedCities" 
                :key="cityId"
                class="p-4 text-center font-semibold text-gray-900"
              >
                {{ getCityInfo(cityId).flag }} {{ getCityInfo(cityId).name }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-gray-100 hover:bg-gray-50">
              <td class="p-4 font-medium text-gray-700">Total de Alojamentos</td>
              <td v-for="cityId in selectedCities" :key="cityId" class="p-4 text-center">
                <span class="text-lg font-bold text-gray-900">{{ getCityData(cityId).listings.toLocaleString() }}</span>
              </td>
            </tr>
            <tr class="border-b border-gray-100 hover:bg-gray-50">
              <td class="p-4 font-medium text-gray-700">Preço Médio (€/noite)</td>
              <td v-for="cityId in selectedCities" :key="cityId" class="p-4 text-center">
                <span class="text-lg font-bold" :class="getHighlightClass(cityId, 'avgPrice', 'min')">
                  €{{ getCityData(cityId).avgPrice }}
                </span>
                <span v-if="isLowest(cityId, 'avgPrice')" class="ml-1 text-xs text-green-600 inline-flex items-center gap-0.5">
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  mais barato
                </span>
              </td>
            </tr>
            <tr class="border-b border-gray-100 hover:bg-gray-50">
              <td class="p-4 font-medium text-gray-700">Preço Mediano (€/noite)</td>
              <td v-for="cityId in selectedCities" :key="cityId" class="p-4 text-center">
                <span class="text-lg font-bold text-gray-900">€{{ getCityData(cityId).medianPrice }}</span>
              </td>
            </tr>
            <tr class="border-b border-gray-100 hover:bg-gray-50">
              <td class="p-4 font-medium text-gray-700">Preço Máximo (€/noite)</td>
              <td v-for="cityId in selectedCities" :key="cityId" class="p-4 text-center">
                <span class="text-lg font-bold text-gray-900">€{{ getCityData(cityId).maxPrice.toLocaleString() }}</span>
              </td>
            </tr>
            <tr class="border-b border-gray-100 hover:bg-gray-50">
              <td class="p-4 font-medium text-gray-700">Ocupação Média (%)</td>
              <td v-for="cityId in selectedCities" :key="cityId" class="p-4 text-center">
                <span class="text-lg font-bold" :class="getHighlightClass(cityId, 'avgOccupancy', 'max')">
                  {{ getCityData(cityId).avgOccupancy }}%
                </span>
              </td>
            </tr>
            <tr class="border-b border-gray-100 hover:bg-gray-50">
              <td class="p-4 font-medium text-gray-700">Média de Reviews</td>
              <td v-for="cityId in selectedCities" :key="cityId" class="p-4 text-center">
                <span class="text-lg font-bold text-gray-900">{{ getCityData(cityId).avgReviews }}</span>
              </td>
            </tr>
            <tr class="border-b border-gray-100 hover:bg-gray-50">
              <td class="p-4 font-medium text-gray-700">Min Noites Médio</td>
              <td v-for="cityId in selectedCities" :key="cityId" class="p-4 text-center">
                <span class="text-lg font-bold text-gray-900">{{ getCityData(cityId).avgMinNights }}</span>
              </td>
            </tr>
            <tr class="hover:bg-gray-50">
              <td class="p-4 font-medium text-gray-700">Alta Ocupação (>90%)</td>
              <td v-for="cityId in selectedCities" :key="cityId" class="p-4 text-center">
                <span class="text-lg font-bold text-red-500">{{ getCityData(cityId).highOccupancy }}</span>
                <span class="text-xs text-gray-500 block">{{ getPercentage(cityId, 'highOccupancy') }}%</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Visual Comparison Charts -->
      <div v-if="selectedCities.length >= 2" class="grid grid-cols-2 gap-6 max-lg:grid-cols-1">
        <!-- Price Comparison Bar Chart -->
        <div class="bg-white rounded-xl p-6 shadow-sm">
          <h3 class="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Comparação de Preços Médios
          </h3>
          <div class="space-y-4">
            <div v-for="cityId in selectedCities" :key="cityId" class="flex items-center gap-3">
              <span class="w-24 text-sm text-gray-600 truncate">{{ getCityInfo(cityId).name }}</span>
              <div class="flex-1 bg-gray-100 rounded-full h-8 overflow-hidden">
                <div 
                  class="h-full bg-[#D4B5B2] rounded-full flex items-center justify-end pr-2 transition-all duration-500"
                  :style="{ width: getPriceBarWidth(cityId) + '%' }"
                >
                  <span class="text-xs font-semibold text-white">€{{ getCityData(cityId).avgPrice }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Listings Comparison Bar Chart -->
        <div class="bg-white rounded-xl p-6 shadow-sm">
          <h3 class="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Total de Alojamentos
          </h3>
          <div class="space-y-4">
            <div v-for="cityId in selectedCities" :key="cityId" class="flex items-center gap-3">
              <span class="w-24 text-sm text-gray-600 truncate">{{ getCityInfo(cityId).name }}</span>
              <div class="flex-1 bg-gray-100 rounded-full h-8 overflow-hidden">
                <div 
                  class="h-full bg-indigo-500 rounded-full flex items-center justify-end pr-2 transition-all duration-500"
                  :style="{ width: getListingsBarWidth(cityId) + '%' }"
                >
                  <span class="text-xs font-semibold text-white">{{ getCityData(cityId).listings.toLocaleString() }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Occupancy Comparison -->
        <div class="bg-white rounded-xl p-6 shadow-sm">
          <h3 class="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Taxa de Ocupação Média
          </h3>
          <div class="flex flex-wrap justify-center gap-6">
            <div v-for="cityId in selectedCities" :key="cityId" class="text-center">
              <div class="relative w-24 h-24 mx-auto mb-2">
                <svg class="w-24 h-24 transform -rotate-90">
                  <circle cx="48" cy="48" r="40" stroke="#e5e7eb" stroke-width="8" fill="none"/>
                  <circle 
                    cx="48" cy="48" r="40" 
                    stroke="#10b981" 
                    stroke-width="8" 
                    fill="none"
                    :stroke-dasharray="251.2"
                    :stroke-dashoffset="251.2 - (251.2 * getCityData(cityId).avgOccupancy / 100)"
                    stroke-linecap="round"
                  />
                </svg>
                <span class="absolute inset-0 flex items-center justify-center text-lg font-bold text-gray-900">
                  {{ getCityData(cityId).avgOccupancy }}%
                </span>
              </div>
              <p class="text-sm text-gray-600">{{ getCityInfo(cityId).name }}</p>
            </div>
          </div>
        </div>

        <!-- Anomalies Summary -->
        <div class="bg-white rounded-xl p-6 shadow-sm">
          <h3 class="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <svg class="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Indicadores de Regularização
          </h3>
          <div class="space-y-3">
            <div v-for="cityId in selectedCities" :key="cityId" class="flex items-center justify-between p-3 rounded-lg bg-gray-50">
              <span class="font-medium text-gray-700">{{ getCityInfo(cityId).flag }} {{ getCityInfo(cityId).name }}</span>
              <div class="flex items-center gap-4 text-sm">
                <span class="text-red-500 flex items-center gap-1" title="Alta ocupação">
                  <span class="w-2.5 h-2.5 rounded-full bg-red-500 inline-block"></span>
                  {{ getCityData(cityId).highOccupancy }}
                </span>
                <span class="text-orange-500 flex items-center gap-1" title="Preços elevados">
                  <span class="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block"></span>
                  {{ getCityData(cityId).priceOutliers }}
                </span>
                <span class="text-yellow-500 flex items-center gap-1" title="Muitos reviews">
                  <span class="w-2.5 h-2.5 rounded-full bg-yellow-500 inline-block"></span>
                  {{ getCityData(cityId).highReviews }}
                </span>
              </div>
            </div>
          </div>
          <p class="text-xs text-gray-400 mt-3 flex flex-wrap gap-2 items-center justify-center">
            <span class="flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-red-500 inline-block"></span> Alta ocupação</span>
            <span>|</span>
            <span class="flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-orange-500 inline-block"></span> Preço >2x média</span>
            <span>|</span>
            <span class="flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-yellow-500 inline-block"></span> >500 reviews</span>
          </p>
        </div>
      </div>

      <!-- No cities selected message -->
      <div v-else class="bg-white rounded-xl p-12 shadow-sm text-center">
        <div class="flex justify-center mb-4">
          <svg class="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">Selecione pelo menos 2 cidades</h3>
        <p class="text-gray-500">Escolha as cidades que deseja comparar para ver a análise detalhada</p>
      </div>
    </main>
  </div>
</template>

<script>
import { getCitiesForComparison, getAvailableCityIds } from '@/services/cities.js'
import { getListingsByCity } from '@/services/api.js'

export default {
  name: 'ComparisonPage',
  data() {
    return {
      selectedCities: [],
      availableCities: [],
      cityData: {}
    }
  },
  async mounted() {
    await this.loadCities()
    this.loadAllCityData()
  },
  methods: {
    async loadCities() {
      try {
        this.availableCities = await getCitiesForComparison()
        // Selecionar as 2 primeiras cidades por defeito
        const cityIds = await getAvailableCityIds()
        this.selectedCities = cityIds.slice(0, 2)
      } catch (error) {
        console.error('Error loading cities:', error)
        this.availableCities = [
          { id: 'Porto_Portugal', name: 'Porto', flag: '🇵🇹' },
          { id: 'Lisbon_Portugal', name: 'Lisboa', flag: '🇵🇹' }
        ]
        this.selectedCities = ['Porto_Portugal', 'Lisbon_Portugal']
      }
    },
    toggleCity(cityId) {
      const index = this.selectedCities.indexOf(cityId);
      if (index > -1) {
        if (this.selectedCities.length > 2) {
          this.selectedCities.splice(index, 1);
        }
      } else {
        this.selectedCities.push(cityId);
      }
    },
    async loadAllCityData() {
      for (const city of this.availableCities) {
        await this.loadCityData(city.id);
      }
    },
    async loadCityData(cityId) {
      try {
        const listings = await getListingsByCity(cityId);
        
        // Calculate statistics
        const prices = [];
        let totalOccupancy = 0;
        let occupancyCount = 0;
        let totalReviews = 0;
        let reviewsCount = 0;
        let totalMinNights = 0;
        let minNightsCount = 0;
        let highOccupancy = 0;
        let priceOutliers = 0;
        let highReviews = 0;

        listings.forEach(l => {
          let price = l.price || 0;
          if (typeof price === 'string') {
            price = parseFloat(price.replace(/[$,]/g, ''));
          }
          if (!isNaN(price) && price > 0 && price < 5000) {
            prices.push(price);
          }

          const availability = parseInt(l.availability_365);
          if (!isNaN(availability)) {
            const occupancy = ((365 - availability) / 365) * 100;
            totalOccupancy += occupancy;
            occupancyCount++;
            if (availability < 36) { // ~90% occupancy
              highOccupancy++;
            }
          }

          const reviews = parseInt(l.number_of_reviews);
          if (!isNaN(reviews)) {
            totalReviews += reviews;
            reviewsCount++;
            if (reviews > 500) {
              highReviews++;
            }
          }

          const minNights = parseInt(l.minimum_nights);
          if (!isNaN(minNights) && minNights < 365) {
            totalMinNights += minNights;
            minNightsCount++;
          }
        });

        // Sort prices for median and percentiles
        prices.sort((a, b) => a - b);
        const avgPrice = prices.length > 0 ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length) : 0;
        const medianPrice = prices.length > 0 ? Math.round(prices[Math.floor(prices.length / 2)]) : 0;
        const maxPrice = prices.length > 0 ? Math.round(prices[prices.length - 1]) : 0;

        // Count price outliers (> 2x average)
        priceOutliers = prices.filter(p => p > avgPrice * 2).length;

        this.cityData[cityId] = {
          listings: listings.length,
          avgPrice,
          medianPrice,
          maxPrice,
          avgOccupancy: occupancyCount > 0 ? Math.round(totalOccupancy / occupancyCount) : 0,
          avgReviews: reviewsCount > 0 ? Math.round(totalReviews / reviewsCount) : 0,
          avgMinNights: minNightsCount > 0 ? Math.round(totalMinNights / minNightsCount) : 0,
          highOccupancy,
          priceOutliers,
          highReviews
        };
      } catch (error) {
        console.error(`Error loading ${cityId}:`, error);
        this.cityData[cityId] = {
          listings: 0, avgPrice: 0, medianPrice: 0, maxPrice: 0,
          avgOccupancy: 0, avgReviews: 0, avgMinNights: 0,
          highOccupancy: 0, priceOutliers: 0, highReviews: 0
        };
      }
    },
    getCityInfo(cityId) {
      return this.availableCities.find(c => c.id === cityId) || { name: cityId, flag: '' };
    },
    getCityData(cityId) {
      return this.cityData[cityId] || {
        listings: 0, avgPrice: 0, medianPrice: 0, maxPrice: 0,
        avgOccupancy: 0, avgReviews: 0, avgMinNights: 0,
        highOccupancy: 0, priceOutliers: 0, highReviews: 0
      };
    },
    getPriceBarWidth(cityId) {
      const maxPrice = Math.max(...this.selectedCities.map(id => this.getCityData(id).avgPrice));
      return maxPrice > 0 ? (this.getCityData(cityId).avgPrice / maxPrice) * 100 : 0;
    },
    getListingsBarWidth(cityId) {
      const maxListings = Math.max(...this.selectedCities.map(id => this.getCityData(id).listings));
      return maxListings > 0 ? (this.getCityData(cityId).listings / maxListings) * 100 : 0;
    },
    isLowest(cityId, metric) {
      const values = this.selectedCities.map(id => this.getCityData(id)[metric]);
      const minValue = Math.min(...values);
      return this.getCityData(cityId)[metric] === minValue && values.filter(v => v === minValue).length === 1;
    },
    getHighlightClass(cityId, metric, type) {
      const values = this.selectedCities.map(id => this.getCityData(id)[metric]);
      const value = this.getCityData(cityId)[metric];
      
      if (type === 'min' && value === Math.min(...values)) {
        return 'text-green-600';
      }
      if (type === 'max' && value === Math.max(...values)) {
        return 'text-indigo-600';
      }
      return 'text-gray-900';
    },
    getPercentage(cityId, metric) {
      const data = this.getCityData(cityId);
      if (data.listings === 0) return 0;
      return ((data[metric] / data.listings) * 100).toFixed(1);
    }
  }
}
</script>

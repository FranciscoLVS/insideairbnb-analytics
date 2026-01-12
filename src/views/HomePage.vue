<template>
  <div class="min-h-[calc(100vh-60px)] bg-gray-100">
    <!-- Main content -->
    <main class="p-8 max-md:p-6">
      <!-- Original Top Section -->
      <div class="flex gap-12 max-md:gap-6 flex-wrap justify-center items-start mb-10">
        <div class="flex-1 min-w-[300px] max-w-[400px] max-md:w-full">
          <h1 class="text-2xl font-semibold italic text-gray-900 mb-2">Olá{{ user?.name ? ', ' + user.name : '' }}!</h1>
          <p class="text-gray-600 text-base mb-6">Bem-vindo de volta!</p>
          
          <div class="w-full max-w-[280px]">
            <img 
              src="https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=400&h=400&fit=crop" 
              alt="Porto, Portugal"
              class="w-full aspect-square object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>

        <div class="flex-1 min-w-[300px] max-w-[350px] max-md:w-full max-md:max-w-[400px]">
          <div class="bg-white rounded-2xl p-8 shadow-md">
            <h2 class="text-xl font-semibold text-gray-900 mb-1">Menu</h2>
            <p class="text-gray-400 text-sm mb-6">Ações rápidas</p>
            
            <div class="flex flex-col gap-4">
              <button 
                class="py-3.5 px-6 rounded-full border border-gray-200 bg-white text-gray-900 text-base font-medium cursor-pointer transition-all hover:bg-gray-100 hover:-translate-y-0.5"
                @click="goToProfile"
              >
                Consultar Perfil
              </button>
              <button 
                class="py-3.5 px-6 rounded-full border border-gray-200 bg-white text-gray-900 text-base font-medium cursor-pointer transition-all hover:bg-gray-100 hover:-translate-y-0.5"
                @click="goToDashboard"
              >
                Estatísticas
              </button>
              <button 
                class="py-3.5 px-6 rounded-full border-none bg-indigo-600 text-white text-base font-medium cursor-pointer transition-all hover:bg-indigo-700 hover:-translate-y-0.5"
                @click="logout"
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Divider -->
      <div class="border-t border-gray-200 my-8"></div>

      <!-- Stats Overview Cards -->
      <h2 class="text-xl font-semibold text-gray-900 mb-4">📊 Dados Gerais</h2>
      <div class="grid grid-cols-4 gap-4 mb-8 max-lg:grid-cols-2 max-sm:grid-cols-1">
        <div class="bg-white rounded-xl p-5 shadow-sm">
          <div class="flex items-center justify-between mb-2">
            <span class="text-gray-500 text-sm">Total Alojamentos</span>
            <span class="text-2xl">🏠</span>
          </div>
          <p class="text-2xl font-bold text-gray-900">{{ stats.totalListings.toLocaleString() }}</p>
          <p class="text-xs text-gray-400 mt-1">Em todas as cidades</p>
        </div>
        <div class="bg-white rounded-xl p-5 shadow-sm">
          <div class="flex items-center justify-between mb-2">
            <span class="text-gray-500 text-sm">Preço Médio</span>
            <span class="text-2xl">💰</span>
          </div>
          <p class="text-2xl font-bold text-gray-900">€{{ stats.avgPrice }}</p>
          <p class="text-xs text-gray-400 mt-1">Por noite</p>
        </div>
        <div class="bg-white rounded-xl p-5 shadow-sm">
          <div class="flex items-center justify-between mb-2">
            <span class="text-gray-500 text-sm">Cidades</span>
            <span class="text-2xl">🌍</span>
          </div>
          <p class="text-2xl font-bold text-gray-900">{{ stats.totalCities }}</p>
          <p class="text-xs text-gray-400 mt-1">Disponíveis para análise</p>
        </div>
        <div class="bg-white rounded-xl p-5 shadow-sm border-l-4 border-red-400">
          <div class="flex items-center justify-between mb-2">
            <span class="text-gray-500 text-sm">Anomalias Detetadas</span>
            <span class="text-2xl">⚠️</span>
          </div>
          <p class="text-2xl font-bold text-red-500">{{ stats.anomalies }}</p>
          <p class="text-xs text-gray-400 mt-1">Requerem atenção</p>
        </div>
      </div>

      <div class="flex gap-6 max-lg:flex-col">
        <!-- Quick Actions -->
        <div class="flex-1">
          <div class="bg-white rounded-xl p-6 shadow-sm mb-6">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">⚡ Ações Rápidas</h2>
            <div class="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
              <button 
                class="flex items-center gap-3 p-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:border-[#D4B5B2] transition-all text-left"
                @click="goToAnomalies"
              >
                <span class="text-2xl">🔍</span>
                <div>
                  <p class="font-medium text-gray-900">Encontrar Anomalias</p>
                  <p class="text-xs text-gray-500">Detetar preços e ocupações atípicas</p>
                </div>
              </button>
              <button 
                class="flex items-center gap-3 p-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:border-[#D4B5B2] transition-all text-left"
                @click="goToRegularization"
              >
                <span class="text-2xl">📋</span>
                <div>
                  <p class="font-medium text-gray-900">Elementos p/ Regularização</p>
                  <p class="text-xs text-gray-500">Listagens com alta ocupação</p>
                </div>
              </button>
              <button 
                class="flex items-center gap-3 p-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:border-[#D4B5B2] transition-all text-left"
                @click="goToComparison"
              >
                <span class="text-2xl">📊</span>
                <div>
                  <p class="font-medium text-gray-900">Comparar Cidades</p>
                  <p class="text-xs text-gray-500">Análise comparativa de métricas</p>
                </div>
              </button>
              <button 
                class="flex items-center gap-3 p-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:border-[#D4B5B2] transition-all text-left"
                @click="goToMaps"
              >
                <span class="text-2xl">🗺️</span>
                <div>
                  <p class="font-medium text-gray-900">Ver Mapas</p>
                  <p class="text-xs text-gray-500">Distribuição geográfica</p>
                </div>
              </button>
              <button 
                class="flex items-center gap-3 p-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:border-[#D4B5B2] transition-all text-left"
                @click="goToFAQ"
              >
                <span class="text-2xl">❓</span>
                <div>
                  <p class="font-medium text-gray-900">FAQ & Suporte</p>
                  <p class="text-xs text-gray-500">Ajuda e apoio ao utilizador</p>
                </div>
              </button>
            </div>
          </div>

          <!-- City Summary -->
          <div class="bg-white rounded-xl p-6 shadow-sm">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">📍 Resumo por Cidade</h2>
            <div class="space-y-3">
              <div v-for="city in cityStats" :key="city.id" class="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                <div class="flex items-center gap-3">
                  <span class="text-xl">{{ city.flag }}</span>
                  <div>
                    <p class="font-medium text-gray-900">{{ city.name }}</p>
                    <p class="text-xs text-gray-500">{{ city.listings.toLocaleString() }} alojamentos</p>
                  </div>
                </div>
                <div class="text-right">
                  <p class="font-semibold text-gray-900">€{{ city.avgPrice }}</p>
                  <p class="text-xs text-gray-500">média/noite</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right sidebar - Alerts -->
        <div class="w-[300px] max-lg:w-full">
          <div class="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 border border-red-100">
            <div class="flex items-center gap-2 mb-3">
              <span class="text-xl">🚨</span>
              <h3 class="font-semibold text-gray-900">Alertas Recentes</h3>
            </div>
            <div class="space-y-2 mb-4">
              <div class="text-sm text-gray-700 flex items-start gap-2">
                <span class="text-red-500">•</span>
                <span>{{ stats.highOccupancy }} listagens com ocupação >90%</span>
              </div>
              <div class="text-sm text-gray-700 flex items-start gap-2">
                <span class="text-orange-500">•</span>
                <span>{{ stats.priceOutliers }} preços acima do dobro da média</span>
              </div>
              <div class="text-sm text-gray-700 flex items-start gap-2">
                <span class="text-yellow-600">•</span>
                <span>{{ stats.highReviews }} com >500 reviews</span>
              </div>
            </div>
            <button 
              class="w-full py-2 px-4 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors"
              @click="goToAnomalies"
            >
              Ver Todas as Anomalias
            </button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth.js';
import { discoverCities } from '@/services/cities.js';
import { getListingsByCity } from '@/services/api.js';

export default {
  name: 'HomePage',
  data() {
    return {
      stats: {
        totalListings: 0,
        avgPrice: 0,
        totalCities: 0,
        anomalies: 0,
        highOccupancy: 0,
        priceOutliers: 0,
        highReviews: 0
      },
      cityStats: []
    }
  },
  computed: {
    authStore() {
      return useAuthStore();
    },
    user() {
      return this.authStore.currentUser;
    }
  },
  async mounted() {
    await this.loadCities();
    await this.loadStats();
  },
  methods: {
    async loadCities() {
      try {
        const cities = await discoverCities();
        this.cityStats = cities.map(city => ({
          id: city.id,
          name: city.name,
          flag: city.flag,
          listings: 0,
          avgPrice: 0
        }));
        this.stats.totalCities = cities.length;
      } catch (error) {
        console.error('Error loading cities:', error);
        // Fallback
        this.cityStats = [
          { id: 'Porto_Portugal', name: 'Porto', flag: '🇵🇹', listings: 0, avgPrice: 0 }
        ];
        this.stats.totalCities = 1;
      }
    },
    async loadStats() {
      let totalListings = 0;
      let totalPrice = 0;
      let priceCount = 0;
      let anomalies = 0;
      let highOccupancy = 0;
      let priceOutliers = 0;
      let highReviews = 0;

      for (const city of this.cityStats) {
        try {
          const listings = await getListingsByCity(city.id);
          
          city.listings = listings.length;
          totalListings += listings.length;

          // Calculate city average price
          let cityTotalPrice = 0;
          let cityPriceCount = 0;
          
          listings.forEach(l => {
            let price = l.price || 0;
            if (typeof price === 'string') {
              price = parseFloat(price.replace(/[$,]/g, ''));
            }
            if (!isNaN(price) && price > 0 && price < 5000) {
              cityTotalPrice += price;
              cityPriceCount++;
              totalPrice += price;
              priceCount++;
            }
          });

          city.avgPrice = cityPriceCount > 0 ? Math.round(cityTotalPrice / cityPriceCount) : 0;
          const cityAvg = city.avgPrice;

          // Count anomalies for this city
          listings.forEach(l => {
            const availability = parseInt(l.availability_365);
            const reviews = parseInt(l.number_of_reviews);
            let price = l.price || 0;
            if (typeof price === 'string') {
              price = parseFloat(price.replace(/[$,]/g, ''));
            }

            if (!isNaN(availability) && availability < 30) {
              highOccupancy++;
              anomalies++;
            }
            if (!isNaN(price) && cityAvg > 0 && price > cityAvg * 2) {
              priceOutliers++;
              anomalies++;
            }
            if (!isNaN(reviews) && reviews > 500) {
              highReviews++;
            }
          });
        } catch (error) {
          console.error(`Error loading ${city.id}:`, error);
        }
      }

      this.stats.totalListings = totalListings;
      this.stats.avgPrice = priceCount > 0 ? Math.round(totalPrice / priceCount) : 0;
      this.stats.anomalies = anomalies;
      this.stats.highOccupancy = highOccupancy;
      this.stats.priceOutliers = priceOutliers;
      this.stats.highReviews = highReviews;
    },
    goToProfile() {
      this.$router.push('/profile');
    },
    goToDashboard() {
      this.$router.push('/dashboard');
    },
    goToDataExplorer() {
      this.$router.push('/data-explorer');
    },
    goToAnomalies() {
      this.$router.push('/anomalies');
    },
    goToRegularization() {
      this.$router.push('/anomalies?filter=highOccupancy');
    },
    goToComparison() {
      this.$router.push('/comparison');
    },
    goToMaps() {
      this.$router.push('/maps');
    },
    goToFAQ() {
      this.$router.push('/faq');
    },
    logout() {
      this.authStore.logout();
      this.$router.push('/');
    }
  }
}
</script>

<template>
  <div class="min-h-[calc(100vh-60px)] bg-gray-100">
    <!-- Melhoria 4: Loading State -->
    <div v-if="loading" class="flex flex-col items-center justify-center min-h-[60vh]">
      <div class="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
      <p class="text-gray-500">A carregar dados...</p>
    </div>

    <!-- Conteúdo principal -->
    <main v-else class="p-8 max-md:p-6">
      <!-- Secção de boas-vindas -->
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

        <!-- Menu de ações rápidas -->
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
                Dashboard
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

      <!-- Separador -->
      <div class="border-t border-gray-200 my-8"></div>

      <!-- Cards de estatísticas gerais -->
      <h2 class="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <svg class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        Dados Gerais
      </h2>
      <div class="grid grid-cols-4 gap-4 mb-8 max-lg:grid-cols-2 max-sm:grid-cols-1">
        <!-- Total Alojamentos -->
        <div class="bg-white rounded-xl p-5 shadow-sm">
          <div class="flex items-center justify-between mb-2">
            <span class="text-gray-500 text-sm">Total Alojamentos</span>
            <svg class="w-6 h-6 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <p class="text-2xl font-bold text-gray-900">{{ stats.totalListings.toLocaleString() }}</p>
          <p class="text-xs text-gray-400 mt-1">Em todas as cidades</p>
        </div>
        
        <!-- Preço Médio -->
        <div class="bg-white rounded-xl p-5 shadow-sm">
          <div class="flex items-center justify-between mb-2">
            <span class="text-gray-500 text-sm">Preço Médio</span>
            <svg class="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p class="text-2xl font-bold text-gray-900">€{{ stats.avgPrice }}</p>
          <p class="text-xs text-gray-400 mt-1">Por noite</p>
        </div>
        
        <!-- Cidades -->
        <div class="bg-white rounded-xl p-5 shadow-sm">
          <div class="flex items-center justify-between mb-2">
            <span class="text-gray-500 text-sm">Cidades</span>
            <svg class="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p class="text-2xl font-bold text-gray-900">{{ stats.totalCities }}</p>
          <p class="text-xs text-gray-400 mt-1">Disponíveis para análise</p>
        </div>
        
        <!-- Anomalias -->
        <div class="bg-white rounded-xl p-5 shadow-sm border-l-4 border-red-400">
          <div class="flex items-center justify-between mb-2">
            <span class="text-gray-500 text-sm">Anomalias Detetadas</span>
            <svg class="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <p class="text-2xl font-bold text-red-500">{{ stats.anomalies }}</p>
          <p class="text-xs text-gray-400 mt-1">Requerem atenção</p>
        </div>
      </div>


              

    </main>
  </div>
</template>

<script>
/**
 * @fileoverview Página inicial (Home) da aplicação InsideAirbnb Analytics.
 * 
 * Esta página apresenta:
 * - Saudação personalizada ao utilizador
 * - Estatísticas gerais dos alojamentos
 * - Ações rápidas para navegação
 * - Resumo por cidade
 * - Painel de alertas
 * 
 * Utiliza o DataStore para persistência de dados entre sessões.
 */

import { useAuthStore } from '@/stores/auth.js';
import { useDataStore } from '@/stores/data.js';
import { discoverCities } from '@/services/cities.js';
import { getCityStats } from '@/services/api.js';

export default {
  name: 'HomePage',
  
  /**
   * Setup para inicializar as stores uma única vez
   */
  setup() {
    const authStore = useAuthStore();
    const dataStore = useDataStore();
    return { authStore, dataStore };
  },
  
  data() {
    return {
      /** Melhoria 4: Estado de loading */
      loading: false,
      /** Estatísticas globais da aplicação */
      stats: {
        totalListings: 0,
        avgPrice: 0,
        totalCities: 0,
        anomalies: 0,
        highOccupancy: 0,
        priceOutliers: 0,
        highReviews: 0
      },
      /** Estatísticas por cidade */
      cityStats: []
    }
  },
  
  computed: {
    /**
     * Dados do utilizador atual
     * @returns {Object|null}
     */
    user() {
      return this.authStore.currentUser;
    }
  },
  
  /**
   * Hook mounted - carrega dados ao montar componente
   */
  async mounted() {
    await this.loadData();
  },
  
  methods: {
    /**
     * Carrega todos os dados necessários para a página.
     * Tenta usar dados do DataStore (cache) primeiro.
     */
    async loadData() {
      // Verificar se há dados em cache no DataStore COM dados válidos
      if (this.dataStore.cities.length > 0 && 
          this.dataStore.isCacheValid &&
          this.dataStore.globalStats.totalListings > 0) {
        // Usar dados do cache
        this.cityStats = this.dataStore.cities.map(city => ({
          id: city.id,
          name: city.name,
          flag: city.flag,
          listings: this.dataStore.cityStats[city.id]?.listings || 0,
          avgPrice: this.dataStore.cityStats[city.id]?.avgPrice || 0
        }));
        this.stats = { ...this.dataStore.globalStats };
        console.log('[HomePage] Dados carregados do cache');
        return;
      }

      // Melhoria 4: Ativar loading state
      this.loading = true;
      
      try {
        console.log('[HomePage] Carregando dados frescos da API...');
        // Carregar dados frescos
        await this.loadCities();
        await this.loadStats();
        
        // Guardar cidades e estatísticas no DataStore
        this.dataStore.cities = this.cityStats.map(c => ({
          id: c.id,
          name: c.name,
          flag: c.flag
        }));
        
        this.cityStats.forEach(city => {
          this.dataStore.cityStats[city.id] = {
            listings: city.listings,
            avgPrice: city.avgPrice
          };
        });
        
        this.dataStore.lastFetch = Date.now();
        this.dataStore.initialized = true;
      } finally {
        // Melhoria 4: Desativar loading state
        this.loading = false;
      }
    },

    /**
     * Carrega lista de cidades disponíveis
     */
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
        console.error('[HomePage] Erro ao carregar cidades:', error);
        // Fallback para dados mínimos
        this.cityStats = [
          { id: 'Porto_Portugal', name: 'Porto', flag: '🇵🇹', listings: 0, avgPrice: 0 }
        ];
        this.stats.totalCities = 1;
      }
    },
    
    /**
     * Calcula estatísticas agregadas de todas as cidades
     * Melhoria 2: Usa Promise.all para carregar todas as cidades em paralelo
     */
    async loadStats() {
      // Melhoria 2: Carregar estatísticas de todas as cidades em PARALELO
      const statsPromises = this.cityStats.map(city => 
        getCityStats(city.id)
          .then(data => ({ city, data, success: true }))
          .catch(error => {
            console.error(`[HomePage] Erro ao carregar ${city.id}:`, error);
            return { city, data: null, success: false };
          })
      );
      
      const results = await Promise.all(statsPromises);
      
      // Processar resultados
      let totalListings = 0;
      let totalPrice = 0;
      let priceCount = 0;
      let anomalies = 0;
      let highOccupancy = 0;
      let priceOutliers = 0;
      let highReviews = 0;
      
      results.forEach(({ city, data, success }) => {
        if (success && data) {
          city.listings = data.listings;
          city.avgPrice = data.avgPrice;
          
          totalListings += data.listings;
          totalPrice += data.avgPrice * data.listings;
          priceCount += data.listings;
          
          highOccupancy += data.highOccupancy;
          priceOutliers += data.priceOutliers;
          highReviews += data.highReviews;
          anomalies += data.highOccupancy + data.priceOutliers;
        }
      });

      // Atualizar estatísticas
      this.stats.totalListings = totalListings;
      this.stats.avgPrice = priceCount > 0 ? Math.round(totalPrice / priceCount) : 0;
      this.stats.anomalies = anomalies;
      this.stats.highOccupancy = highOccupancy;
      this.stats.priceOutliers = priceOutliers;
      this.stats.highReviews = highReviews;
      
      // Sincronizar com DataStore para persistência
      this.dataStore.globalStats = { ...this.stats };
      this.dataStore.persistToStorage();
    },
    
    // ========================================================================
    // MÉTODOS DE NAVEGAÇÃO
    // ========================================================================
    
    /** Navegar para página de perfil */
    goToProfile() {
      this.$router.push('/profile');
    },
    
    /** Navegar para dashboard */
    goToDashboard() {
      this.$router.push('/dashboard');
    },
    
    /** Navegar para explorador de dados */
    goToDataExplorer() {
      this.$router.push('/data-explorer');
    },
    
    /** Navegar para página de anomalias */
    goToAnomalies() {
      this.$router.push('/anomalies');
    },
    
    /** Navegar para anomalias com filtro de alta ocupação */
    goToRegularization() {
      this.$router.push('/anomalies?filter=highOccupancy');
    },
    
    /** Navegar para comparação de cidades */
    goToComparison() {
      this.$router.push('/comparison');
    },
    
    /** Navegar para mapas */
    goToMaps() {
      this.$router.push('/maps');
    },
    
    /** Navegar para FAQ */
    goToFAQ() {
      this.$router.push('/faq');
    },
    
    /** Terminar sessão */
    logout() {
      this.authStore.logout();
      this.$router.push('/');
    }
  }
}
</script>

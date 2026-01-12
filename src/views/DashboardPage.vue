<template>
  <div class="min-h-[calc(100vh-60px)] bg-gray-100">
    <!-- Barra com botão voltar -->
    <div class="bg-gray-100 px-8 pt-4 pb-2">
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

    <!-- Cabeçalho da página -->
    <div class="text-center p-8">
      <h1 class="text-[1.75rem] font-semibold text-gray-900 mb-2">Dashboard Principal</h1>
      <p class="text-gray-500 text-base">Escolha uma ferramenta de análise para explorar os dados</p>
    </div>

    <!-- Conteúdo principal - Cards de navegação -->
    <main class="p-8 flex justify-center">
      <div class="flex gap-6 flex-wrap justify-center max-md:gap-4">
        <!-- Card: Explorar Dados -->
        <div 
          class="bg-[#C4A3A0] rounded-[15px] py-8 px-6 w-[180px] cursor-pointer transition-all hover:-translate-y-1.5 hover:shadow-lg hover:bg-[#B8938F] max-md:w-[150px] max-md:py-6 max-md:px-4" 
          @click="explorarDados"
        >
          <div class="mb-3">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 class="text-white text-[1.1rem] font-semibold mb-2">Explorar Dados</h3>
          <p class="text-white/85 text-sm">Ver painéis e métricas</p>
        </div>
        
        <!-- Card: Mapas -->
        <div 
          class="bg-[#7BA3A8] rounded-[15px] py-8 px-6 w-[180px] cursor-pointer transition-all hover:-translate-y-1.5 hover:shadow-lg hover:bg-[#6B939A] max-md:w-[150px] max-md:py-6 max-md:px-4" 
          @click="verMapas"
        >
          <div class="mb-3">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
          </div>
          <h3 class="text-white text-[1.1rem] font-semibold mb-2">Mapas</h3>
          <p class="text-white/85 text-sm">Distribuição geográfica</p>
        </div>
        
        <!-- Card: Gráficos -->
        <div 
          class="bg-[#9B8AA6] rounded-[15px] py-8 px-6 w-[180px] cursor-pointer transition-all hover:-translate-y-1.5 hover:shadow-lg hover:bg-[#8B7A96] max-md:w-[150px] max-md:py-6 max-md:px-4" 
          @click="verGraficos"
        >
          <div class="mb-3">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 class="text-white text-[1.1rem] font-semibold mb-2">Gráficos</h3>
          <p class="text-white/85 text-sm">Visualizações estatísticas</p>
        </div>
        
        <!-- Card: Comparar Cidades -->
        <div 
          class="bg-[#8BA89B] rounded-[15px] py-8 px-6 w-[180px] cursor-pointer transition-all hover:-translate-y-1.5 hover:shadow-lg hover:bg-[#7B988B] max-md:w-[150px] max-md:py-6 max-md:px-4" 
          @click="compararCidades"
        >
          <div class="mb-3">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </div>
          <h3 class="text-white text-[1.1rem] font-semibold mb-2">Comparar Cidades</h3>
          <p class="text-white/85 text-sm">Análise comparativa</p>
        </div>
        
        <!-- Card: Anomalias -->
        <div 
          class="bg-[#D4A373] rounded-[15px] py-8 px-6 w-[180px] cursor-pointer transition-all hover:-translate-y-1.5 hover:shadow-lg hover:bg-[#C49363] max-md:w-[150px] max-md:py-6 max-md:px-4" 
          @click="detetarAnomalias"
        >
          <div class="mb-3">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 class="text-white text-[1.1rem] font-semibold mb-2">Anomalias</h3>
          <p class="text-white/85 text-sm">Detetar outliers</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
/**
 * @fileoverview Página de Dashboard com acesso às ferramentas de análise.
 * 
 * Fornece uma visão geral e navegação rápida para as principais
 * funcionalidades de análise da aplicação.
 */

export default {
  name: 'DashboardPage',
  
  methods: {
    /**
     * Navegar para trás no histórico
     */
    goBack() {
      this.$router.back()
    },
    
    /**
     * Navegar para a página inicial
     */
    goHome() {
      this.$router.push('/home')
    },
    
    /**
     * Navegar para explorador de dados
     */
    explorarDados() {
      this.$router.push('/data-explorer')
    },
    
    /**
     * Navegar para visualização de mapas
     */
    verMapas() {
      this.$router.push('/maps')
    },
    
    /**
     * Navegar para página de gráficos
     */
    verGraficos() {
      this.$router.push('/graphs')
    },
    
    /**
     * Navegar para comparação de cidades
     */
    compararCidades() {
      this.$router.push('/comparison')
    },
    
    /**
     * Navegar para deteção de anomalias
     */
    detetarAnomalias() {
      this.$router.push('/anomalies')
    }
  }
}
</script>

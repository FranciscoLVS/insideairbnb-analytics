<template>
  <div class="min-h-[calc(100vh-60px)] bg-gray-100">
    <!-- Page title -->
    <div class="text-center p-8">
      <h1 class="text-[1.75rem] font-semibold text-gray-900 mb-2">Dashboard Principal</h1>
      <p class="text-gray-500 text-base">Escolha uma opção para explorar os dados</p>
    </div>

    <!-- Main content -->
    <main class="p-8 flex justify-center">
      <div class="flex gap-6 flex-wrap justify-center max-md:gap-4">
        <div class="bg-[#C4A3A0] rounded-[15px] py-8 px-6 w-[180px] cursor-pointer transition-all hover:-translate-y-1.5 hover:shadow-lg hover:bg-[#B8938F] max-md:w-[150px] max-md:py-6 max-md:px-4" @click="explorarDados">
          <h3 class="text-white text-[1.1rem] font-semibold mb-2">Explorar Dados</h3>
          <p class="text-white/85 text-sm">Ver painéis e métricas</p>
        </div>
        
        <div class="bg-[#7BA3A8] rounded-[15px] py-8 px-6 w-[180px] cursor-pointer transition-all hover:-translate-y-1.5 hover:shadow-lg hover:bg-[#6B939A] max-md:w-[150px] max-md:py-6 max-md:px-4" @click="verMapas">
          <h3 class="text-white text-[1.1rem] font-semibold mb-2">Mapas</h3>
          <p class="text-white/85 text-sm">Distribuição geográfica</p>
        </div>
        
        <div class="bg-[#9B8AA6] rounded-[15px] py-8 px-6 w-[180px] cursor-pointer transition-all hover:-translate-y-1.5 hover:shadow-lg hover:bg-[#8B7A96] max-md:w-[150px] max-md:py-6 max-md:px-4" @click="verGraficos">
          <h3 class="text-white text-[1.1rem] font-semibold mb-2">Gráficos</h3>
          <p class="text-white/85 text-sm">Visualizações estatísticas</p>
        </div>
        
        <div class="bg-[#8BA89B] rounded-[15px] py-8 px-6 w-[180px] cursor-pointer transition-all hover:-translate-y-1.5 hover:shadow-lg hover:bg-[#7B988B] max-md:w-[150px] max-md:py-6 max-md:px-4" @click="compararCidades">
          <h3 class="text-white text-[1.1rem] font-semibold mb-2">Comparar Cidades</h3>
          <p class="text-white/85 text-sm">Análise comparativa</p>
        </div>
        
        <div class="bg-[#D4A373] rounded-[15px] py-8 px-6 w-[180px] cursor-pointer transition-all hover:-translate-y-1.5 hover:shadow-lg hover:bg-[#C49363] max-md:w-[150px] max-md:py-6 max-md:px-4" @click="detetarAnomalias">
          <h3 class="text-white text-[1.1rem] font-semibold mb-2">Anomalias</h3>
          <p class="text-white/85 text-sm">Detetar outliers</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'DashboardPage',
  methods: {
    goBack() {
      this.$router.back()
    },
    goHome() {
      this.$router.push('/home')
    },
    explorarDados() {
      this.$router.push('/data-explorer')
    },
    verMapas() {
      this.$router.push('/maps')
    },
    verGraficos() {
      this.$router.push('/graphs')
    },
    compararCidades() {
      this.$router.push('/comparison')
    },
    detetarAnomalias() {
      this.$router.push('/anomalies')
    }
  }
}
</script>

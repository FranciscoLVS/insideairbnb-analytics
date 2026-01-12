<template>
  <div class="h-[calc(100vh-60px)] bg-gray-100 flex flex-col overflow-hidden">
    <!-- Barra com botão voltar -->
    <div class="bg-gray-100 px-4 pt-3 pb-1 flex-shrink-0">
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

    <!-- Download Animation -->
    <transition name="download-fade">
      <div v-if="showDownloadAnimation" class="fixed top-5 right-5 w-[60px] h-[60px] bg-green-300 rounded-xl flex items-center justify-center z-[1000] animate-pulse">
        <div class="w-[35px] h-[35px] text-green-700">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>
    </transition>

    <!-- Main content -->
    <main class="flex-1 p-4 flex flex-col overflow-hidden">
      <div class="flex-1 flex gap-4 items-stretch min-h-0 max-[900px]:flex-col">
        <div class="flex-1 min-w-0 bg-white rounded-[15px] p-4 shadow-sm flex flex-col">
          <!-- Search and filters bar -->
          <div class="flex gap-4 mb-4 items-center">
            <div class="flex-1 flex items-center border border-gray-200 rounded-lg px-4 py-2 bg-gray-50">
              <svg class="w-5 h-5 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input 
                type="text" 
                v-model="searchQuery" 
                placeholder="Pesquisar por id..."
                class="flex-1 border-none bg-transparent text-[0.95rem] outline-none"
              />
            </div>
            <div class="flex gap-2">
              <button class="px-4 py-2 border border-gray-200 rounded bg-white cursor-pointer text-sm transition-all hover:bg-gray-50" @click="sortAsc">V</button>
              <button class="px-4 py-2 border border-gray-200 rounded bg-white cursor-pointer text-sm transition-all hover:bg-gray-50" @click="sortDesc">Λ</button>
              <button class="px-4 py-2 border border-[#D4B5B2] rounded bg-[#D4B5B2] cursor-pointer text-sm transition-all hover:bg-gray-50" @click="toggleFilters">Filtros</button>
            </div>
          </div>

          <!-- Filters Panel -->
          <transition name="slide">
            <div v-if="showFilters" class="flex flex-wrap gap-4 p-4 bg-gray-50 rounded-xl mb-4">
              <div class="flex flex-col gap-1 min-w-[150px]">
                <label class="text-xs font-medium text-gray-500">Cidade</label>
                <select v-model="filters.city" class="px-2 py-2 border border-gray-200 rounded text-sm bg-white">
                  <option value="">Todas</option>
                  <option v-for="city in availableCities" :key="city" :value="city">
                    {{ formatCityName(city) }}
                  </option>
                </select>
              </div>
              <div class="flex flex-col gap-1 min-w-[150px]">
                <label class="text-xs font-medium text-gray-500">Ordem</label>
                <select v-model="filters.order" class="px-2 py-2 border border-gray-200 rounded text-sm bg-white">
                  <option value="">Sem ordem</option>
                  <option value="name-asc">Nome A-Z</option>
                  <option value="name-desc">Nome Z-A</option>
                  <option value="price-asc">Preço ↑</option>
                  <option value="price-desc">Preço ↓</option>
                  <option value="reviews-asc">Reviews ↑</option>
                  <option value="reviews-desc">Reviews ↓</option>
                </select>
              </div>
              <div class="flex flex-col gap-1 min-w-[150px]">
                <label class="text-xs font-medium text-gray-500">Preço (€)</label>
                <div class="flex items-center gap-2">
                  <input type="number" v-model.number="filters.priceMin" placeholder="Min" min="0" class="w-[70px] px-2 py-2 border border-gray-200 rounded text-sm bg-white"/>
                  <span>-</span>
                  <input type="number" v-model.number="filters.priceMax" placeholder="Max" min="0" class="w-[70px] px-2 py-2 border border-gray-200 rounded text-sm bg-white"/>
                </div>
              </div>
              <div class="flex flex-col gap-1 min-w-[150px]">
                <label class="text-xs font-medium text-gray-500">Min Noites</label>
                <input type="number" v-model.number="filters.minNights" placeholder="Min noites" min="0" class="px-2 py-2 border border-gray-200 rounded text-sm bg-white"/>
              </div>
              <div class="flex flex-col gap-1 min-w-[150px]">
                <label class="text-xs font-medium text-gray-500">Reviews</label>
                <input type="number" v-model.number="filters.minReviews" placeholder="Min reviews" min="0" class="px-2 py-2 border border-gray-200 rounded text-sm bg-white"/>
              </div>
              <button class="self-end px-4 py-2 bg-[#C9A9A6] text-white border-none rounded cursor-pointer text-sm" @click="clearFilters">Limpar Filtros</button>
            </div>
          </transition>

          <!-- Data Table -->
          <div class="flex-1 overflow-auto min-h-0">
            <table class="w-full border-collapse text-sm">
              <thead>
                <tr>
                  <th class="bg-[#D4B5B2] text-gray-900 font-semibold p-3 text-center border border-gray-200 w-12" aria-label="Remover linha"></th>
                  <th class="bg-[#D4B5B2] text-gray-900 font-semibold p-3 text-left border border-gray-200">ID</th>
                  <th class="bg-[#D4B5B2] text-gray-900 font-semibold p-3 text-left border border-gray-200">Publicação</th>
                  <th class="bg-[#D4B5B2] text-gray-900 font-semibold p-3 text-left border border-gray-200">Anfitrião</th>
                  <th class="bg-[#D4B5B2] text-gray-900 font-semibold p-3 text-left border border-gray-200">Nome</th>
                  <th class="bg-[#D4B5B2] text-gray-900 font-semibold p-3 text-left border border-gray-200">Preço</th>
                  <th class="bg-[#D4B5B2] text-gray-900 font-semibold p-3 text-left border border-gray-200">Min Noites</th>
                  <th class="bg-[#D4B5B2] text-gray-900 font-semibold p-3 text-left border border-gray-200">Tipo Propriedade</th>
                  <th class="bg-[#D4B5B2] text-gray-900 font-semibold p-3 text-left border border-gray-200">Nº Reviews</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="listing in paginatedListings" :key="listing.id" class="hover:bg-gray-50">
                  <td class="p-3 border border-gray-200 align-middle text-center">
                    <button 
                      @click="confirmRemoveRow(listing.id)"
                      class="w-7 h-7 rounded-full bg-red-100 text-red-600 border-none cursor-pointer transition-all hover:bg-red-200 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-400"
                      :aria-label="'Remover linha ' + listing.id"
                      :title="'Remover esta entrada da exportação'"
                    >
                      <span aria-hidden="true">✕</span>
                    </button>
                  </td>
                  <td class="p-3 border border-gray-200 align-top">{{ listing.id }}</td>
                  <td class="p-3 border border-gray-200 align-top">
                    <a :href="getListingUrl(listing.id)" target="_blank" class="text-indigo-600 underline break-all">
                      {{ truncateUrl(getListingUrl(listing.id)) }}
                    </a>
                  </td>
                  <td class="p-3 border border-gray-200 align-top">{{ listing.host_id }}</td>
                  <td class="p-3 border border-gray-200 align-top">{{ listing.name }}</td>
                  <td class="p-3 border border-gray-200 align-top">{{ listing.price ? '€' + listing.price : '-' }}</td>
                  <td class="p-3 border border-gray-200 align-top">{{ listing.minimum_nights }}</td>
                  <td class="p-3 border border-gray-200 align-top">{{ formatRoomType(listing.room_type) }}</td>
                  <td class="p-3 border border-gray-200 align-top">{{ formatReviews(listing.number_of_reviews, listing.reviews_per_month) }}</td>
                </tr>
                <tr v-if="filteredListings.length === 0">
                  <td colspan="9" class="text-center text-gray-400 p-8">Nenhum resultado encontrado</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Pagination -->
          <div class="flex justify-center items-center gap-4 pt-3 flex-shrink-0">
            <button @click="prevPage" :disabled="currentPage === 1" class="px-4 py-2 border border-gray-200 rounded bg-white cursor-pointer transition-all hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">← Anterior</button>
            <span>Página {{ currentPage }} de {{ totalPages }}</span>
            <button @click="nextPage" :disabled="currentPage === totalPages" class="px-4 py-2 border border-gray-200 rounded bg-white cursor-pointer transition-all hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">Próxima →</button>
          </div>
        </div>

        <!-- Info Panel -->
        <div class="w-[180px] flex-shrink-0 flex flex-col gap-3 max-[900px]:w-full max-[900px]:flex-row max-[900px]:flex-wrap max-[900px]:justify-center">
          <h2 class="text-[1.1rem] font-semibold text-gray-900 text-center max-[900px]:w-full">Informações Gerais</h2>
          
          <div class="bg-white rounded-[20px] p-4 text-center shadow-sm flex flex-col gap-1 max-[900px]:flex-1 max-[900px]:min-w-[150px]">
            <span class="text-xs text-gray-500">Ocupação Média:</span>
            <span class="text-base font-semibold text-gray-900">{{ stats.avgOccupancy }}%</span>
          </div>
          
          <div class="bg-white rounded-[20px] p-4 text-center shadow-sm flex flex-col gap-1 max-[900px]:flex-1 max-[900px]:min-w-[150px]">
            <span class="text-xs text-gray-500">Preço Médio:</span>
            <span class="text-base font-semibold text-gray-900">€{{ stats.avgPrice }}</span>
          </div>
          
          <div class="bg-white rounded-[20px] p-4 text-center shadow-sm flex flex-col gap-1 max-[900px]:flex-1 max-[900px]:min-w-[150px]">
            <span class="text-xs text-gray-500">Total Listagens:</span>
            <span class="text-base font-semibold text-gray-900">{{ stats.totalListings }}</span>
          </div>

          <div v-if="excludedIds.length > 0" class="bg-amber-50 border border-amber-200 rounded-[20px] p-4 text-center shadow-sm flex flex-col gap-2 max-[900px]:flex-1 max-[900px]:min-w-[150px]">
            <span class="text-xs text-amber-700">Entradas Excluídas:</span>
            <span class="text-base font-semibold text-amber-800">{{ excludedIds.length }}</span>
            <div class="flex flex-col gap-1">
              <button 
                @click="restoreLastRow"
                class="text-xs text-amber-600 underline cursor-pointer bg-transparent border-none hover:text-amber-800"
                aria-label="Restaurar última entrada removida"
                title="Restaurar última entrada"
              >
                Restaurar última
              </button>
              <button 
                @click="restoreAllRows"
                class="text-xs text-amber-600 underline cursor-pointer bg-transparent border-none hover:text-amber-800"
                aria-label="Restaurar todas as entradas removidas"
                title="Restaurar todas as entradas"
              >
                Restaurar todas
              </button>
            </div>
          </div>

          <button class="bg-[#C9A9A6] text-white border-none py-3 px-6 rounded-[20px] text-base font-medium cursor-pointer transition-all mt-auto hover:bg-[#C4A3A0] hover:-translate-y-0.5" @click="showExportModal = true">Exportar</button>
        </div>
      </div>
    </main>

    <!-- Export Modal -->
    <transition name="modal">
      <div v-if="showExportModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-[100]" @click.self="showExportModal = false">
        <div class="bg-[#D4B5B2] rounded-[15px] p-8 text-center min-w-[300px]">
          <p class="text-[1.1rem] text-gray-900 mb-6">Selecione em que formato pretende salvar.</p>
          <div class="flex gap-4 justify-center">
            <button class="py-3 px-8 rounded-xl text-base font-medium cursor-pointer transition-all border-none bg-[#C9A9A6] text-white hover:-translate-y-0.5 hover:opacity-90" @click="exportData('csv')">CSV</button>
            <button class="py-3 px-8 rounded-xl text-base font-medium cursor-pointer transition-all border-none bg-[#C9A9A6] text-white hover:-translate-y-0.5 hover:opacity-90" @click="exportData('json')">JSON</button>
          </div>
        </div>
      </div>
    </transition>

    <!-- Download Confirmation Modal -->
    <div v-if="showDownloadConfirmation" class="fixed inset-0 bg-black/50 flex justify-center items-center z-[1000]">
      <div class="bg-[#BBB791] text-white rounded-2xl px-12 py-8 text-center shadow-2xl">
        <p class="text-xl font-medium mb-6">Download concluído com sucesso!</p>
        <button 
          class="px-8 py-3 rounded-full text-base font-medium cursor-pointer transition-all bg-white text-[#7a7a5c] border-none hover:bg-gray-100"
          @click="showDownloadConfirmation = false"
        >
          OK
        </button>
      </div>
    </div>

    <!-- Export Error Modal -->
    <div v-if="showExportError" class="fixed inset-0 bg-black/50 flex justify-center items-center z-[1000]">
      <div class="bg-red-500 text-white rounded-2xl px-12 py-8 text-center shadow-2xl">
        <p class="text-xl font-medium mb-6">Erro: A tabela está vazia!</p>
        <p class="text-sm mb-6 opacity-90">Não há dados para exportar.</p>
        <button 
          class="px-8 py-3 rounded-full text-base font-medium cursor-pointer transition-all bg-white text-red-600 border-none hover:bg-gray-100"
          @click="showExportError = false"
        >
          OK
        </button>
      </div>
    </div>

    <!-- Remove Row Confirmation Modal -->
    <div v-if="showRemoveConfirmation" class="fixed inset-0 bg-black/50 flex justify-center items-center z-[1000]">
      <div class="bg-white rounded-2xl px-10 py-8 text-center shadow-2xl max-w-md">
        <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
          <svg class="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <p class="text-xl font-medium mb-2 text-gray-900">Remover entrada?</p>
        <p class="text-sm mb-6 text-gray-600">Esta entrada será excluída da visualização e exportação. Pode repor os dados recarregando a página.</p>
        <div class="flex gap-3 justify-center">
          <button 
            class="px-6 py-3 rounded-lg text-base font-medium cursor-pointer transition-all bg-gray-200 text-gray-700 border-none hover:bg-gray-300"
            @click="cancelRemoveRow"
          >
            Cancelar
          </button>
          <button 
            class="px-6 py-3 rounded-lg text-base font-medium cursor-pointer transition-all bg-red-500 text-white border-none hover:bg-red-600"
            @click="executeRemoveRow"
          >
            Remover
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getAvailableCityIds, formatCityName } from '@/services/cities.js'
import { getListings, getListingsByCity } from '@/services/api.js'

export default {
  name: 'DataExplorerPage',
  data() {
    return {
      listings: [],
      searchQuery: '',
      showFilters: false,
      showExportModal: false,
      showDownloadAnimation: false,
      showDownloadConfirmation: false,
      showExportError: false,
      showRemoveConfirmation: false,
      pendingRemoveId: null,
      excludedIds: [],  // Melhoria 3: Array em vez de Set para melhor reatividade Vue
      excludedHistory: [], // Histórico de IDs removidos (ordem de remoção)
      loading: false,  // Melhoria 4: Estado de loading
      currentPage: 1,
      itemsPerPage: 10,
      availableCities: [],
      filters: {
        city: '',
        order: '',
        priceMin: null,
        priceMax: null,
        minNights: null,
        minReviews: null
      }
    }
  },
  async mounted() {
    await this.loadCities()
    this.loadAllData()
  },
  computed: {
    filteredListings() {
      let result = [...this.listings]

      // Filter out invalid entries (ID=0, empty name, no host_id)
      result = result.filter(l => 
        l.id && l.id > 0 && 
        l.name && l.name.trim() !== '' &&
        l.host_id && l.host_id > 0
      )

      // Filter out manually excluded entries
      result = result.filter(l => !this.excludedIds.includes(l.id))

      // Search filter
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        result = result.filter(l => 
          l.id.toString().includes(query) ||
          (l.name && l.name.toLowerCase().includes(query))
        )
      }

      // Price filter
      if (this.filters.priceMin !== null && this.filters.priceMin !== '') {
        result = result.filter(l => l.price >= this.filters.priceMin)
      }
      if (this.filters.priceMax !== null && this.filters.priceMax !== '') {
        result = result.filter(l => l.price <= this.filters.priceMax)
      }

      // Min nights filter
      if (this.filters.minNights !== null && this.filters.minNights !== '') {
        result = result.filter(l => l.minimum_nights >= this.filters.minNights)
      }

      // Reviews filter
      if (this.filters.minReviews !== null && this.filters.minReviews !== '') {
        result = result.filter(l => l.number_of_reviews >= this.filters.minReviews)
      }

      // Sorting
      if (this.filters.order) {
        const [field, direction] = this.filters.order.split('-')
        result.sort((a, b) => {
          let valA, valB
          if (field === 'name') {
            valA = (a.name || '').toLowerCase()
            valB = (b.name || '').toLowerCase()
          } else if (field === 'price') {
            valA = a.price || 0
            valB = b.price || 0
          } else if (field === 'reviews') {
            valA = a.number_of_reviews || 0
            valB = b.number_of_reviews || 0
          }
          
          if (direction === 'asc') {
            return valA > valB ? 1 : -1
          } else {
            return valA < valB ? 1 : -1
          }
        })
      }

      return result
    },
    paginatedListings() {
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.filteredListings.slice(start, end)
    },
    totalPages() {
      return Math.max(1, Math.ceil(this.filteredListings.length / this.itemsPerPage))
    },
    stats() {
      const listings = this.filteredListings
      const withPrice = listings.filter(l => l.price > 0)
      const avgPrice = withPrice.length > 0 
        ? Math.round(withPrice.reduce((sum, l) => sum + l.price, 0) / withPrice.length)
        : 0
      
      // Simulated occupancy based on availability
      const avgOccupancy = listings.length > 0
        ? Math.round(listings.reduce((sum, l) => sum + (100 - (l.availability_365 / 365 * 100)), 0) / listings.length)
        : 0

      return {
        avgOccupancy: Math.min(100, Math.max(0, avgOccupancy)),
        avgPrice,
        totalListings: listings.length
      }
    }
  },
  watch: {
    'filters.city'() {
      this.loadData()
      this.currentPage = 1
    },
    filteredListings() {
      if (this.currentPage > this.totalPages) {
        this.currentPage = 1
      }
    }
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.calculateItemsPerPage)
  },
  methods: {
    async loadCities() {
      try {
        this.availableCities = await getAvailableCityIds()
      } catch (error) {
        console.error('Error loading cities:', error)
        this.availableCities = ['Porto_Portugal', 'Lisbon_Portugal', 'Amsterdam_NorthHolland_TheNetherlands', 'albany']
      }
    },
    formatCityName(cityId) {
      return formatCityName(cityId)
    },
    async loadAllData() {
      await this.loadData()
      this.calculateItemsPerPage()
      window.addEventListener('resize', this.calculateItemsPerPage)
    },
    calculateItemsPerPage() {
      // Altura da janela menos navbar (60px), padding, search bar, filtros, paginação
      const navbarHeight = 60
      const padding = 32 // 1rem * 2
      const searchBarHeight = 50
      const paginationHeight = 50
      const headerRowHeight = 40
      const rowHeight = 45 // altura aproximada de cada linha da tabela
      const infoPanel = 0 // não conta porque está ao lado
      
      const availableHeight = window.innerHeight - navbarHeight - padding - searchBarHeight - paginationHeight - headerRowHeight - 40
      const calculatedItems = Math.floor(availableHeight / rowHeight)
      
      // Mínimo de 5, máximo de 50 itens
      this.itemsPerPage = Math.max(5, Math.min(50, calculatedItems))
    },
    async loadData() {
      try {
        let allListings = []

        if (this.filters.city) {
          // Carregar apenas da cidade selecionada
          allListings = await getListingsByCity(this.filters.city)
        } else {
          // Carregar todas as listagens
          allListings = await getListings()
        }

        // Adicionar campo city para compatibilidade
        this.listings = allListings.map(l => ({
          ...l,
          city: l.city_id
        }))
      } catch (error) {
        console.error('Error loading data from json-server:', error)
        this.listings = []
      }
    },
    formatRoomType(type) {
      const types = {
        'Entire home/apt': 'Apartamento/Casa',
        'Private room': 'Quarto',
        'Shared room': 'Quarto Partilhado',
        'Hotel room': 'Hotel'
      }
      return types[type] || type || '-'
    },
    formatReviews(count, perMonth) {
      if (!count) return '0'
      const perMonthStr = perMonth ? `${perMonth.toFixed(1)}/mês` : ''
      return `${count}${perMonthStr ? ' (' + perMonthStr + ')' : ''}`
    },
    getListingUrl(id) {
      return `https://www.airbnb.com/rooms/${id}`
    },
    truncateUrl(url) {
      return url.replace('https://', '').substring(0, 20) + '...'
    },
    toggleFilters() {
      this.showFilters = !this.showFilters
    },
    clearFilters() {
      this.filters = {
        city: '',
        order: '',
        priceMin: null,
        priceMax: null,
        minNights: null,
        minReviews: null
      }
      this.searchQuery = ''
    },
    sortAsc() {
      this.filters.order = 'name-asc'
    },
    sortDesc() {
      this.filters.order = 'name-desc'
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++
      }
    },
    exportData(format) {
      const data = this.filteredListings.map(l => ({
        id: l.id,
        publicacao: this.getListingUrl(l.id),
        anfitriao: l.host_id,
        nome: l.name,
        preco: l.price,
        min_noites: l.minimum_nights,
        tipo_propriedade: this.formatRoomType(l.room_type),
        avaliacoes: l.number_of_reviews
      }))

      // Verificar se há dados para exportar
      if (data.length === 0) {
        this.showExportModal = false
        this.showExportError = true
        return
      }

      let content, filename, type

      if (format === 'csv') {
        const headers = Object.keys(data[0] || {}).join(',')
        const rows = data.map(row => Object.values(row).map(v => `"${v}"`).join(','))
        content = [headers, ...rows].join('\n')
        filename = 'airbnb_data.csv'
        type = 'text/csv'
      } else {
        content = JSON.stringify(data, null, 2)
        filename = 'airbnb_data.json'
        type = 'application/json'
      }

      const blob = new Blob([content], { type })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      link.click()
      URL.revokeObjectURL(url)

      this.showExportModal = false
      this.triggerDownloadAnimation()
      this.showDownloadConfirmation = true
    },
    triggerDownloadAnimation() {
      this.showDownloadAnimation = true
      setTimeout(() => {
        this.showDownloadAnimation = false
      }, 2000)
    },
    goBack() {
      this.$router.back()
    },
    goHome() {
      this.$router.push('/home')
    },
    confirmRemoveRow(id) {
      this.pendingRemoveId = id
      this.showRemoveConfirmation = true
    },
    cancelRemoveRow() {
      this.pendingRemoveId = null
      this.showRemoveConfirmation = false
    },
    executeRemoveRow() {
      if (this.pendingRemoveId !== null) {
        // Melhoria 3: Usar push() em Array - reatividade nativa Vue
        this.excludedIds.push(this.pendingRemoveId)
        this.excludedHistory.push(this.pendingRemoveId)
      }
      this.pendingRemoveId = null
      this.showRemoveConfirmation = false
    },
    restoreLastRow() {
      if (this.excludedHistory.length > 0) {
        const lastId = this.excludedHistory.pop()
        // Melhoria 3: Usar filter() em Array - reatividade nativa Vue
        const index = this.excludedIds.indexOf(lastId)
        if (index > -1) {
          this.excludedIds.splice(index, 1)
        }
      }
    },
    restoreAllRows() {
      // Melhoria 3: Arrays vazios - reatividade nativa Vue
      this.excludedIds = []
      this.excludedHistory = []
    }
  }
}
</script>

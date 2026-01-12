<template>
  <div class="min-h-[calc(100vh-60px)] bg-gray-100 flex flex-col">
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

    <!-- Main content with sidebar layout -->
    <main class="flex-1 flex p-6 gap-6 min-h-0 max-[900px]:flex-col">
      <!-- Left Sidebar: Legend + City Selector -->
      <aside class="w-[280px] flex-shrink-0 flex flex-col gap-6 max-[900px]:w-full max-[900px]:flex-row max-[900px]:flex-wrap">
        <!-- Legend -->
        <div class="bg-white rounded-[15px] p-5 shadow-sm max-[900px]:flex-1 max-[900px]:min-w-[250px]">
          <h3 class="text-[0.95rem] font-semibold text-gray-900 mb-4 text-center">Legenda - Densidade de Alojamentos</h3>
          <div class="flex flex-col gap-2.5">
            <div class="flex items-center gap-2">
              <span class="w-5 h-5 rounded flex-shrink-0 border border-gray-200" style="background-color: #006400;"></span>
              <span class="text-sm text-gray-600">Muito Baixa (0-10)</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-5 h-5 rounded flex-shrink-0 border border-gray-200" style="background-color: #90EE90;"></span>
              <span class="text-sm text-gray-600">Baixa (11-50)</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-5 h-5 rounded flex-shrink-0 border border-gray-200" style="background-color: #FFFF00;"></span>
              <span class="text-sm text-gray-600">Média (51-100)</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-5 h-5 rounded flex-shrink-0 border border-gray-200" style="background-color: #FFA500;"></span>
              <span class="text-sm text-gray-600">Alta (101-200)</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-5 h-5 rounded flex-shrink-0 border border-gray-200" style="background-color: #FF4500;"></span>
              <span class="text-sm text-gray-600">Muito Alta (201-500)</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-5 h-5 rounded flex-shrink-0 border border-gray-200" style="background-color: #8B0000;"></span>
              <span class="text-sm text-gray-600">Extrema (500+)</span>
            </div>
          </div>
        </div>

        <!-- City selector -->
        <CitySelector 
          v-model="selectedCity"
          :cities="availableCities"
          label="Cidade"
          container-class="max-[900px]:flex-1 max-[900px]:min-w-[200px]"
          button-class="py-3 px-5 rounded-full text-sm cursor-pointer transition-all border border-[#D4B5B2] bg-[#D4B5B2] text-gray-900 w-full text-center"
          dropdown-class="right-0"
          active-class="bg-[#D4B5B2] text-gray-900"
          :show-arrow="false"
        />
      </aside>

      <!-- Map Section (takes remaining space) -->
      <div class="flex-1 flex flex-col min-w-0">
        <div class="flex-1 min-h-[500px] rounded-[15px] overflow-hidden shadow-lg max-[900px]:min-h-[400px] max-[600px]:min-h-[350px] relative">
          <!-- Map container - não colocar elementos reactivos aqui dentro -->
          <div ref="mapContainer" class="absolute inset-0"></div>
          <!-- Loading overlay - fora do container do mapa -->
          <div v-if="loading" class="absolute inset-0 bg-white/80 flex items-center justify-center z-10 pointer-events-none">
            <div class="text-center">
              <div class="inline-block w-8 h-8 border-4 border-[#D4B5B2] border-t-transparent rounded-full animate-spin mb-2"></div>
              <p class="text-gray-600 text-sm">A carregar dados do mapa...</p>
            </div>
          </div>
        </div>
        
        <!-- Map label - completamente separado do mapa -->
        <div class="mt-4 py-3 px-8 bg-white rounded-full border border-gray-200 text-[0.95rem] text-gray-900 shadow-sm text-center self-center">
          Heatmap de {{ formatCityName(selectedCity) }} com mais alojamentos
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import CitySelector from '@/components/CitySelector.vue'
import { getAvailableCityIds, getCityCoordinatesMap, formatCityName, getDefaultCity } from '@/services/cities.js'
import { getAllListingsByCity, getNeighbourhoodsByCity } from '@/services/api.js'

export default {
  name: 'MapsPage',
  components: {
    CitySelector
  },
  data() {
    return {
      map: null,
      polygons: [],
      infoWindow: null,
      selectedCity: '',
      availableCities: [],
      cityCoords: {},
      listings: [],
      neighbourhoodCounts: {},
      loading: false
    }
  },
  async mounted() {
    // Carregar cidades dinamicamente
    await this.loadCities()
    
    if (window.google && window.google.maps) {
      this.initMap()
      this.loadData()
    } else {
      const checkInterval = setInterval(() => {
        if (window.google && window.google.maps) {
          clearInterval(checkInterval)
          this.initMap()
          this.loadData()
        }
      }, 100)
    }
  },
  beforeUnmount() {
    this.clearPolygons()
    this.map = null
  },
  watch: {
    selectedCity(newVal, oldVal) {
      console.log('[MapsPage] selectedCity changed:', oldVal, '->', newVal)
      if (newVal && newVal !== oldVal) {
        this.onCityChange(newVal)
      }
    }
  },
  methods: {
    async loadCities() {
      try {
        this.availableCities = await getAvailableCityIds()
        this.cityCoords = await getCityCoordinatesMap()
        this.selectedCity = await getDefaultCity() || this.availableCities[0]
      } catch (error) {
        console.error('Error loading cities:', error)
        // Fallback
        this.availableCities = ['Porto_Portugal', 'Lisbon_Portugal', 'Amsterdam_NorthHolland_TheNetherlands', 'albany']
        this.selectedCity = 'Porto_Portugal'
      }
    },
    // Mapeamento de IDs do json-server para nomes de pastas no dataset
    getDatasetPath(cityId) {
      const mapping = {
        'lisbon': 'Lisbon_Portugal',
        'porto': 'Porto_Portugal',
        'amsterdam': 'Amsterdam_NorthHolland_TheNetherlands',
        'albany': 'albany'
      }
      return mapping[cityId] || cityId
    },
    initMap() {
      const center = this.cityCoords[this.selectedCity] || { lat: 41.1579, lng: -8.6291 }

      this.map = new window.google.maps.Map(this.$refs.mapContainer, {
        center,
        zoom: 12,
        mapTypeId: 'roadmap'
      })

      this.infoWindow = new window.google.maps.InfoWindow()
    },
    async loadData() {
      this.loading = true
      try {
        // Carregar TODOS os listings via json-server (sem limite)
        // Necessário para ter contagens correctas no mapa
        this.listings = await getAllListingsByCity(this.selectedCity)
        this.calculateNeighbourhoodCounts()

        // Para o GeoJSON, ainda precisamos do ficheiro estático (dados geográficos)
        // pois o json-server não suporta GeoJSON nativamente
        const datasetPath = this.getDatasetPath(this.selectedCity)
        try {
          const geoResponse = await fetch(`/dataset/${datasetPath}/neighbourhoods.geojson`)
          if (geoResponse.ok) {
            const geoData = await geoResponse.json()
            this.displayGeoJson(geoData)
          } else {
            // Fallback: criar polígonos básicos a partir dos bairros
            this.createBasicPolygons()
          }
        } catch (geoError) {
          console.warn('GeoJSON not available, using basic display:', geoError)
          this.createBasicPolygons()
        }
      } catch (error) {
        console.error('Error loading data:', error)
      } finally {
        this.loading = false
      }
    },
    createBasicPolygons() {
      // Criar marcadores simples para cada bairro baseado nas coordenadas médias dos listings
      const neighbourhoodCoords = {}
      
      this.listings.forEach(listing => {
        const neighbourhood = listing.neighbourhood || listing.neighbourhood_cleansed
        if (neighbourhood && listing.latitude && listing.longitude) {
          if (!neighbourhoodCoords[neighbourhood]) {
            neighbourhoodCoords[neighbourhood] = { lats: [], lngs: [] }
          }
          neighbourhoodCoords[neighbourhood].lats.push(listing.latitude)
          neighbourhoodCoords[neighbourhood].lngs.push(listing.longitude)
        }
      })

      Object.entries(neighbourhoodCoords).forEach(([name, coords]) => {
        const avgLat = coords.lats.reduce((a, b) => a + b, 0) / coords.lats.length
        const avgLng = coords.lngs.reduce((a, b) => a + b, 0) / coords.lngs.length
        const count = this.neighbourhoodCounts[name] || 0

        const marker = new window.google.maps.Marker({
          position: { lat: avgLat, lng: avgLng },
          map: this.map,
          title: `${name}: ${count} alojamentos`
        })

        marker.addListener('click', () => {
          this.infoWindow.setContent(`<div style="padding: 8px;"><strong>${name}</strong><br>Alojamentos: ${count}</div>`)
          this.infoWindow.open(this.map, marker)
        })
      })
    },
    calculateNeighbourhoodCounts() {
      this.neighbourhoodCounts = {}
      
      this.listings.forEach(listing => {
        const neighbourhood = listing.neighbourhood || listing.neighbourhood_cleansed
        if (neighbourhood) {
          if (!this.neighbourhoodCounts[neighbourhood]) {
            this.neighbourhoodCounts[neighbourhood] = 0
          }
          this.neighbourhoodCounts[neighbourhood]++
        }
      })
    },
    clearPolygons() {
      this.polygons.forEach(polygon => {
        polygon.setMap(null)
      })
      this.polygons = []
    },
    displayGeoJson(geoData) {
      this.clearPolygons()

      const bounds = new window.google.maps.LatLngBounds()

      geoData.features.forEach(feature => {
        const name = feature.properties.neighbourhood || feature.properties.name || 'Unknown'
        const count = this.neighbourhoodCounts[name] || 0
        const color = this.getColor(count)

        const geometryType = feature.geometry.type
        const coordinates = feature.geometry.coordinates

        if (geometryType === 'Polygon') {
          this.createPolygon(coordinates, name, count, color, bounds)
        } else if (geometryType === 'MultiPolygon') {
          coordinates.forEach(polygonCoords => {
            this.createPolygon(polygonCoords, name, count, color, bounds)
          })
        }
      })

      if (!bounds.isEmpty()) {
        this.map.fitBounds(bounds)
      }
    },
    createPolygon(coordinates, name, count, color, bounds) {
      const paths = coordinates[0].map(coord => {
        const latLng = { lat: coord[1], lng: coord[0] }
        bounds.extend(latLng)
        return latLng
      })

      const polygon = new window.google.maps.Polygon({
        paths,
        strokeColor: '#666666',
        strokeOpacity: 1,
        strokeWeight: 1,
        fillColor: color,
        fillOpacity: 0.7
      })

      polygon.setMap(this.map)
      this.polygons.push(polygon)

      polygon.addListener('mouseover', () => {
        polygon.setOptions({ strokeWeight: 3, fillOpacity: 0.9 })
      })

      polygon.addListener('mouseout', () => {
        polygon.setOptions({ strokeWeight: 1, fillOpacity: 0.7 })
      })

      polygon.addListener('click', (event) => {
        this.infoWindow.setContent(`
          <div style="padding: 8px;">
            <strong>${name}</strong><br>
            Alojamentos: ${count}
          </div>
        `)
        this.infoWindow.setPosition(event.latLng)
        this.infoWindow.open(this.map)
      })
    },
    getColor(count) {
      if (count > 500) return '#8B0000'
      if (count > 200) return '#FF4500'
      if (count > 100) return '#FFA500'
      if (count > 50) return '#FFFF00'
      if (count > 10) return '#90EE90'
      return '#006400'
    },
    formatCityName(city) {
      return formatCityName(city)
    },
    onCityChange(city) {
      const center = this.cityCoords[city]
      if (center && this.map) {
        this.map.setCenter(center)
        this.map.setZoom(12)
      }
      
      this.loadData()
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

<template>
  <div id="app">
    <!-- Barra de navegação global -->
    <NavBar />
    
    <!-- 
      Conteúdo principal da aplicação.
      O padding-top ajusta dinamicamente baseado no estado de autenticação
      e visibilidade do sidebar para evitar sobreposição com a navbar.
    -->
    <main 
      class="min-h-screen transition-all duration-300"
      :class="isAuthenticated ? (sidebarOpen ? 'pt-[110px]' : 'pt-[60px]') : 'pt-0'"
    >
      <router-view />
    </main>
  </div>
</template>

<script>
/**
 * @fileoverview Componente raiz da aplicação InsideAirbnb Analytics.
 * 
 * Responsável por:
 * - Renderizar a estrutura base (navbar + conteúdo)
 * - Inicializar todas as stores no mounted
 * - Ajustar layout baseado no estado de autenticação
 */

import NavBar from '@/components/NavBar.vue';
import { useAuthStore } from '@/stores/auth.js';
import { useUIStore } from '@/stores/ui.js';
import { useDataStore } from '@/stores/data.js';

export default {
  name: 'App',
  
  components: {
    NavBar
  },
  
  /**
   * Setup para inicializar stores uma única vez (evita criar novas instâncias em computed)
   */
  setup() {
    const authStore = useAuthStore();
    const uiStore = useUIStore();
    const dataStore = useDataStore();
    return { authStore, uiStore, dataStore };
  },
  
  computed: {
    /**
     * Verifica se o utilizador está autenticado
     * @returns {boolean}
     */
    isAuthenticated() {
      return this.authStore.isAuthenticated;
    },
    
    /**
     * Verifica se o sidebar está aberto
     * @returns {boolean}
     */
    sidebarOpen() {
      return this.uiStore.sidebarOpen;
    }
  },
  
  /**
   * Hook de ciclo de vida mounted.
   * Inicializa todas as stores a partir do localStorage.
   */
  mounted() {
    // Inicializar stores de autenticação e UI
    this.authStore.initFromStorage();
    this.uiStore.initFromStorage();
    this.dataStore.initFromStorage();
    
    // Se autenticado, pré-carregar dados em background
    if (this.authStore.isAuthenticated) {
      this.dataStore.loadAllData().catch(err => {
        console.warn('[App] Não foi possível carregar dados:', err.message);
      });
    }
  }
}
</script>

<style>
/**
 * Estilos globais do container principal
 */
#app {
  min-height: 100vh;
}
</style>

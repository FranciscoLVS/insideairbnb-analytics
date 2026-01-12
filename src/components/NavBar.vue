<template>
  <!-- Navbar visível apenas quando autenticado -->
  <div v-if="isAuthenticated" class="fixed left-0 top-0 z-50 flex flex-col w-full pointer-events-none">
    <!-- Header fixo: Logo, Título, Toggle e Perfil -->
    <div class="bg-[#D4B5B2] shadow-md px-4 py-3 flex items-center justify-between w-screen pointer-events-auto">
      <!-- Logo e Título -->
      <div class="flex items-center gap-3">
        <div class="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity" @click="goHome">
          <img src="/airbnb-icon.svg" alt="Airbnb" class="w-9 h-9" />
          <span class="text-[#222222] text-xl font-semibold italic">InsideAirbnb</span>
        </div>
        <button 
          @click="toggleSidebar"
          class="p-2 rounded-lg hover:bg-[#C9A9A6] transition-colors ml-2"
          :title="sidebarOpen ? 'Esconder menu' : 'Mostrar menu'"
          aria-label="Toggle menu"
        >
          <svg class="w-4 h-4 text-gray-700 transition-transform" :class="{ 'rotate-180': !sidebarOpen }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
          </svg>
        </button>
      </div>

      <!-- Perfil do utilizador (à direita) -->
      <div class="flex items-center gap-2 cursor-pointer p-2 rounded-full transition-colors hover:bg-black/5 relative" @click="toggleUserMenu">
        <img 
          :src="user?.avatar || defaultAvatar" 
          :alt="user?.name || 'Utilizador'"
          class="w-9 h-9 rounded-full object-cover border-2 border-[#C9A9A6]"
        />
        <span class="text-sm text-gray-900 font-medium max-w-[120px] overflow-hidden text-ellipsis whitespace-nowrap hidden sm:inline">{{ user?.name || 'Utilizador' }}</span>
        <svg class="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
        
        <!-- Menu dropdown do utilizador -->
        <div v-if="showUserMenu" class="absolute top-full right-0 mt-2 bg-white rounded-xl shadow-xl min-w-[160px] overflow-hidden z-[200]">
          <router-link to="/profile" class="flex items-center gap-3 px-4 py-3 text-gray-900 no-underline text-sm transition-colors hover:bg-gray-100">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Perfil
          </router-link>
          <button class="flex items-center gap-3 px-4 py-3 text-red-600 text-sm w-full border-none bg-transparent cursor-pointer text-left border-t border-gray-200 hover:bg-red-50" @click.stop="handleLogout">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sair
          </button>
        </div>
      </div>
    </div>

    <!-- Abas de navegação (escondíveis) - Estrutura reorganizada -->
    <div 
      class="bg-[#D4B5B2] shadow-md overflow-hidden transition-all duration-300 pointer-events-auto"
      :class="sidebarOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'"
    >
      <div class="flex items-center gap-2 px-4 py-2 flex-wrap">
        <!-- Início -->
        <router-link 
          to="/home" 
          class="flex items-center gap-2 px-4 py-2 text-gray-900 no-underline rounded-lg text-sm transition-all hover:bg-[#C9A9A6] hover:text-white"
          :class="{ 'bg-[#C9A9A6] !text-white': isActive('/home') }"
          title="Página inicial com resumo do sistema"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span>Início</span>
        </router-link>
        
        <!-- Separador visual -->
        <div class="w-px h-6 bg-gray-400/30 mx-1"></div>
        
        <!-- Secção de Ferramentas de Análise (agrupadas) -->
        <div class="flex items-center gap-1">
          <span class="text-xs text-gray-600 font-medium mr-1">Análise:</span>
          
          <!-- Explorar Dados -->
          <router-link 
            to="/data-explorer" 
            class="flex items-center gap-2 px-3 py-2 text-gray-900 no-underline rounded-lg text-sm transition-all hover:bg-[#C9A9A6] hover:text-white"
            :class="{ 'bg-[#C9A9A6] !text-white': isActive('/data-explorer') }"
            title="Explorar e filtrar listagens de alojamentos"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span>Explorar</span>
          </router-link>
          
          <!-- Mapas -->
          <router-link 
            to="/maps" 
            class="flex items-center gap-2 px-3 py-2 text-gray-900 no-underline rounded-lg text-sm transition-all hover:bg-[#C9A9A6] hover:text-white"
            :class="{ 'bg-[#C9A9A6] !text-white': isActive('/maps') }"
            title="Visualização geográfica dos alojamentos"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            <span>Mapas</span>
          </router-link>
          
          <!-- Gráficos -->
          <router-link 
            to="/graphs" 
            class="flex items-center gap-2 px-3 py-2 text-gray-900 no-underline rounded-lg text-sm transition-all hover:bg-[#C9A9A6] hover:text-white"
            :class="{ 'bg-[#C9A9A6] !text-white': isActive('/graphs') }"
            title="Gráficos e análises visuais dos dados"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span>Gráficos</span>
          </router-link>
          
          <!-- Anomalias -->
          <router-link 
            to="/anomalies" 
            class="flex items-center gap-2 px-3 py-2 text-gray-900 no-underline rounded-lg text-sm transition-all hover:bg-[#C9A9A6] hover:text-white"
            :class="{ 'bg-[#C9A9A6] !text-white': isActive('/anomalies') }"
            title="Deteção de anomalias e outliers nos dados"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>Anomalias</span>
          </router-link>
          
          <!-- Comparar -->
          <router-link 
            to="/comparison" 
            class="flex items-center gap-2 px-3 py-2 text-gray-900 no-underline rounded-lg text-sm transition-all hover:bg-[#C9A9A6] hover:text-white"
            :class="{ 'bg-[#C9A9A6] !text-white': isActive('/comparison') }"
            title="Comparação entre cidades"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
            <span>Comparar</span>
          </router-link>
        </div>
        
        <!-- Separador visual -->
        <div class="w-px h-6 bg-gray-400/30 mx-1"></div>
        
        <!-- FAQ & Suporte -->
        <router-link 
          to="/faq" 
          class="flex items-center gap-2 px-3 py-2 text-gray-900 no-underline rounded-lg text-sm transition-all hover:bg-[#C9A9A6] hover:text-white"
          :class="{ 'bg-[#C9A9A6] !text-white': isActive('/faq') }"
          title="Perguntas frequentes e suporte"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Ajuda</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
/**
 * @fileoverview Componente de navegação principal da aplicação.
 * 
 * Responsável por:
 * - Exibir logo e identidade da marca
 * - Fornecer navegação principal (reorganizada sem Dashboard)
 * - Menu do utilizador (perfil e logout)
 * - Controlo de visibilidade do sidebar
 * 
 * A navegação foi reorganizada para remover duplicação:
 * - Removido item "Dashboard" pois as ferramentas estão acessíveis diretamente
 * - Agrupadas ferramentas de análise com label visual
 */

import { useAuthStore } from '@/stores/auth.js';
import { useUIStore } from '@/stores/ui.js';

export default {
  name: 'NavBar',
  
  data() {
    return {
      /** Controla se o menu mobile está aberto */
      menuOpen: false,
      /** Controla se o dropdown do utilizador está visível */
      showUserMenu: false,
      /** Avatar padrão quando utilizador não tem avatar */
      defaultAvatar: '/default-avatar.svg'
    }
  },
  
  computed: {
    /**
     * Acesso ao store de autenticação
     * @returns {Object}
     */
    authStore() {
      return useAuthStore();
    },
    
    /**
     * Acesso ao store de UI
     * @returns {Object}
     */
    uiStore() {
      return useUIStore();
    },
    
    /**
     * Verifica se utilizador está autenticado
     * @returns {boolean}
     */
    isAuthenticated() {
      return this.authStore.isAuthenticated;
    },
    
    /**
     * Dados do perfil completo do utilizador
     * @returns {Object|null}
     */
    user() {
      return this.authStore.fullProfile;
    },
    
    /**
     * Estado atual do sidebar
     * @returns {boolean}
     */
    sidebarOpen() {
      return this.uiStore.sidebarOpen;
    }
  },
  
  /**
   * Adiciona listener para fechar menus ao clicar fora
   */
  mounted() {
    document.addEventListener('click', this.closeMenus);
  },
  
  /**
   * Remove listener ao destruir componente
   */
  beforeUnmount() {
    document.removeEventListener('click', this.closeMenus);
  },
  
  /**
   * Fecha menus ao mudar de rota
   */
  watch: {
    '$route'() {
      this.menuOpen = false;
      this.showUserMenu = false;
    }
  },
  
  methods: {
    /**
     * Verifica se uma rota está ativa
     * @param {string} path - Caminho a verificar
     * @returns {boolean}
     */
    isActive(path) {
      return this.$route.path === path;
    },
    
    /**
     * Navega para a página inicial
     */
    goHome() {
      this.$router.push('/home');
    },
    
    /**
     * Alterna menu mobile
     */
    toggleMenu() {
      this.menuOpen = !this.menuOpen;
    },
    
    /**
     * Alterna visibilidade do sidebar
     */
    toggleSidebar() {
      this.uiStore.toggleSidebar();
    },
    
    /**
     * Alterna dropdown do utilizador
     * @param {Event} event
     */
    toggleUserMenu(event) {
      event.stopPropagation();
      this.showUserMenu = !this.showUserMenu;
    },
    
    /**
     * Fecha todos os menus dropdown
     * @param {Event} event
     */
    closeMenus(event) {
      if (!event.target.closest('.user-menu')) {
        this.showUserMenu = false;
      }
    },
    
    /**
     * Processa logout do utilizador
     */
    handleLogout() {
      if (confirm('Tem a certeza que deseja terminar a sessão?')) {
        this.authStore.logout();
        this.$router.push('/');
      }
    }
  }
}
</script>

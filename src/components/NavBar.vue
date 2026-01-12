<template>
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
        >
          <span class="text-gray-700 text-sm">{{ sidebarOpen ? '▲' : '▼' }}</span>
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
        <span class="text-[0.7rem] text-gray-400">▼</span>
        
        <div v-if="showUserMenu" class="absolute top-full right-0 mt-2 bg-white rounded-xl shadow-xl min-w-[160px] overflow-hidden z-[200]">
          <router-link to="/profile" class="flex items-center gap-3 px-4 py-3 text-gray-900 no-underline text-sm transition-colors hover:bg-gray-100">
            <span>👤</span> Perfil
          </router-link>
          <button class="flex items-center gap-3 px-4 py-3 text-red-600 text-sm w-full border-none bg-transparent cursor-pointer text-left border-t border-gray-200 hover:bg-red-50" @click.stop="handleLogout">
            <span>🚪</span> Sair
          </button>
        </div>
      </div>
    </div>

    <!-- Abas de navegação (escondíveis) -->
    <div 
      class="bg-[#D4B5B2] shadow-md overflow-hidden transition-all duration-300 pointer-events-auto"
      :class="sidebarOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'"
    >
      <div class="flex items-center gap-2 px-4 py-2 flex-wrap">
        <router-link 
          to="/home" 
          class="flex items-center gap-2 px-4 py-2 text-gray-900 no-underline rounded-lg text-sm transition-all hover:bg-[#C9A9A6] hover:text-white"
          :class="{ 'bg-[#C9A9A6] !text-white': isActive('/home') }"
          title="Página inicial com resumo do sistema"
        >
          <span class="text-lg">🏠</span>
          <span>Início</span>
        </router-link>
        
        <router-link 
          to="/dashboard" 
          class="flex items-center gap-2 px-4 py-2 text-gray-900 no-underline rounded-lg text-sm transition-all hover:bg-[#C9A9A6] hover:text-white"
          :class="{ 'bg-[#C9A9A6] !text-white': isActive('/dashboard') }"
          title="Dashboard com estatísticas gerais"
        >
          <span class="text-lg">📊</span>
          <span>Dashboard</span>
        </router-link>
        
        <router-link 
          to="/data-explorer" 
          class="flex items-center gap-2 px-4 py-2 text-gray-900 no-underline rounded-lg text-sm transition-all hover:bg-[#C9A9A6] hover:text-white"
          :class="{ 'bg-[#C9A9A6] !text-white': isActive('/data-explorer') }"
          title="Explorar e filtrar listagens de alojamentos"
        >
          <span class="text-lg">🔍</span>
          <span>Explorar</span>
        </router-link>
        
        <router-link 
          to="/maps" 
          class="flex items-center gap-2 px-4 py-2 text-gray-900 no-underline rounded-lg text-sm transition-all hover:bg-[#C9A9A6] hover:text-white"
          :class="{ 'bg-[#C9A9A6] !text-white': isActive('/maps') }"
          title="Visualização geográfica dos alojamentos"
        >
          <span class="text-lg">🗺️</span>
          <span>Mapas</span>
        </router-link>
        
        <router-link 
          to="/graphs" 
          class="flex items-center gap-2 px-4 py-2 text-gray-900 no-underline rounded-lg text-sm transition-all hover:bg-[#C9A9A6] hover:text-white"
          :class="{ 'bg-[#C9A9A6] !text-white': isActive('/graphs') }"
          title="Gráficos e análises visuais dos dados"
        >
          <span class="text-lg">📈</span>
          <span>Gráficos</span>
        </router-link>
        
        <router-link 
          to="/anomalies" 
          class="flex items-center gap-2 px-4 py-2 text-gray-900 no-underline rounded-lg text-sm transition-all hover:bg-[#C9A9A6] hover:text-white"
          :class="{ 'bg-[#C9A9A6] !text-white': isActive('/anomalies') }"
          title="Deteção de anomalias e outliers nos dados"
        >
          <span class="text-lg">⚠️</span>
          <span>Anomalias</span>
        </router-link>
        
        <router-link 
          to="/faq" 
          class="flex items-center gap-2 px-4 py-2 text-gray-900 no-underline rounded-lg text-sm transition-all hover:bg-[#C9A9A6] hover:text-white"
          :class="{ 'bg-[#C9A9A6] !text-white': isActive('/faq') }"
          title="Perguntas frequentes e suporte"
        >
          <span class="text-lg">❓</span>
          <span>FAQ & Suporte</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth.js';
import { useUIStore } from '@/stores/ui.js';

export default {
  name: 'NavBar',
  data() {
    return {
      menuOpen: false,
      showUserMenu: false,
      defaultAvatar: '/default-avatar.svg'
    }
  },
  computed: {
    authStore() {
      return useAuthStore();
    },
    uiStore() {
      return useUIStore();
    },
    isAuthenticated() {
      return this.authStore.isAuthenticated;
    },
    user() {
      return this.authStore.fullProfile;
    },
    sidebarOpen() {
      return this.uiStore.sidebarOpen;
    }
  },
  mounted() {
    // Fechar menus ao clicar fora
    document.addEventListener('click', this.closeMenus);
  },
  beforeUnmount() {
    document.removeEventListener('click', this.closeMenus);
  },
  watch: {
    '$route'() {
      this.menuOpen = false;
      this.showUserMenu = false;
    }
  },
  methods: {
    isActive(path) {
      return this.$route.path === path;
    },
    goHome() {
      this.$router.push('/home');
    },
    toggleMenu() {
      this.menuOpen = !this.menuOpen;
    },
    toggleSidebar() {
      this.uiStore.toggleSidebar();
    },
    toggleUserMenu(event) {
      event.stopPropagation();
      this.showUserMenu = !this.showUserMenu;
    },
    closeMenus(event) {
      if (!event.target.closest('.user-menu')) {
        this.showUserMenu = false;
      }
    },
    handleLogout() {
      if (confirm('Tem a certeza que deseja terminar a sessão?')) {
        this.authStore.logout();
        this.$router.push('/');
      }
    }
  }
}
</script>

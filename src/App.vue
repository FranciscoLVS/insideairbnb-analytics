<template>
  <div id="app">
    <NavBar />
    <main 
      class="min-h-screen transition-all duration-300"
      :class="isAuthenticated ? (sidebarOpen ? 'pt-[110px]' : 'pt-[60px]') : 'pt-0'"
    >
      <router-view />
    </main>
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue';
import { useAuthStore } from '@/stores/auth.js';
import { useUIStore } from '@/stores/ui.js';

export default {
  name: 'App',
  components: {
    NavBar
  },
  computed: {
    isAuthenticated() {
      const authStore = useAuthStore();
      return authStore.isAuthenticated;
    },
    sidebarOpen() {
      const uiStore = useUIStore();
      return uiStore.sidebarOpen;
    }
  },
  mounted() {
    // Inicializar stores a partir do localStorage
    const authStore = useAuthStore();
    const uiStore = useUIStore();
    
    authStore.initFromStorage();
    uiStore.initFromStorage();
  }
}
</script>

<style>
#app {
  min-height: 100vh;
}
</style>

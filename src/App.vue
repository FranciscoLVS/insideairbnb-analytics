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
import { isAuthenticated } from '@/services/auth.js';

export default {
  name: 'App',
  components: {
    NavBar
  },
  data() {
    return {
      sidebarOpen: true,
      authenticated: false
    }
  },
  computed: {
    isAuthenticated() {
      return this.authenticated;
    }
  },
  mounted() {
    this.authenticated = isAuthenticated();
    // Carregar estado do sidebar do localStorage
    const savedSidebarState = localStorage.getItem('sidebarOpen');
    if (savedSidebarState !== null) {
      this.sidebarOpen = savedSidebarState === 'true';
    }
    // Escutar eventos do toggle da sidebar
    window.addEventListener('sidebar-toggle', this.handleSidebarToggle);
  },
  beforeUnmount() {
    window.removeEventListener('sidebar-toggle', this.handleSidebarToggle);
  },
  watch: {
    '$route'() {
      this.authenticated = isAuthenticated();
    }
  },
  methods: {
    handleSidebarToggle(event) {
      this.sidebarOpen = event.detail.open;
    }
  }
}
</script>

<style>
#app {
  min-height: 100vh;
}
</style>

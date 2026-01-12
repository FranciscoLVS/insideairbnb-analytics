<template>
  <div class="min-h-screen bg-[#D4B5B2] flex flex-col justify-center items-center relative overflow-hidden p-8">
    <!-- Background decorations -->
    <div class="absolute left-[-20px] bottom-5 w-[280px] h-[280px] opacity-20 text-[#9a7a7f]">
      <!-- House with suitcase -->
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M30 100 L100 40 L170 100" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <rect x="130" y="55" width="20" height="30" stroke="currentColor" stroke-width="4" fill="none"/>
        <rect x="45" y="100" width="110" height="80" stroke="currentColor" stroke-width="4" fill="none"/>
        <rect x="85" y="130" width="30" height="50" stroke="currentColor" stroke-width="4" fill="none"/>
        <circle cx="108" cy="155" r="3" fill="currentColor"/>
        <rect x="55" y="115" width="20" height="20" stroke="currentColor" stroke-width="3" fill="none"/>
        <rect x="125" y="115" width="20" height="20" stroke="currentColor" stroke-width="3" fill="none"/>
        <rect x="10" y="150" width="35" height="45" rx="3" stroke="currentColor" stroke-width="3" fill="none"/>
        <path d="M18 150 L18 145 Q18 140 23 140 L32 140 Q37 140 37 145 L37 150" stroke="currentColor" stroke-width="3" fill="none"/>
        <line x1="10" y1="165" x2="45" y2="165" stroke="currentColor" stroke-width="2"/>
        <line x1="10" y1="180" x2="45" y2="180" stroke="currentColor" stroke-width="2"/>
      </svg>
    </div>
    <div class="absolute right-[30px] top-[30px] w-[180px] h-[180px] opacity-20">
      <img src="/airbnb-icon.svg" alt="" class="w-full h-full opacity-30" />
    </div>

    <!-- Main content -->
    <div class="text-center z-10">
      <h1 class="text-5xl max-sm:text-3xl font-normal text-gray-900 mb-6 tracking-tight">InsideAirbnb Analytics</h1>
      <p class="text-lg text-gray-600 mb-12 font-normal">Explora dados, têndencias e estatísticas de alojamento</p>
      
      <div class="flex gap-6 justify-center flex-wrap max-sm:flex-col max-sm:w-full">
        <button 
          class="px-12 py-3.5 rounded-full text-base font-medium cursor-pointer transition-all duration-300 min-w-[140px] bg-white text-gray-900 border border-gray-200 hover:bg-gray-100 hover:-translate-y-0.5 max-sm:w-full"
          @click="goToLogin"
        >
          Login
        </button>
        <button 
          class="px-12 py-3.5 rounded-full text-base font-medium cursor-pointer transition-all duration-300 min-w-[140px] bg-indigo-600 text-white border-none hover:bg-indigo-700 hover:-translate-y-0.5 max-sm:w-full"
          @click="goToSignup"
        >
          Sign up
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LandingPage',
  methods: {
    goToLogin() {
      this.$router.push('/login')
    },
    goToSignup() {
      this.$router.push('/signup')
    }
  }
}
</script>

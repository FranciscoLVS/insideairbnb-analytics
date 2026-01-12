<template>
  <div class="relative" :class="containerClass">
    <button 
      :class="buttonClass"
      @click="toggleDropdown"
    >
      <slot name="button-content">
        {{ label ? `${label}: ` : '' }}{{ formatCityName(modelValue) }}
      </slot>
      <span v-if="showArrow" class="text-[0.7rem] ml-1">▼</span>
    </button>
    
    <transition name="dropdown">
      <div 
        v-if="isOpen" 
        class="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-lg overflow-hidden z-[100]"
        :class="dropdownClass"
      >
        <button 
          v-for="city in cities" 
          :key="city"
          class="block w-full px-4 py-2 border-none bg-transparent text-left cursor-pointer text-sm hover:bg-gray-100 transition-colors"
          :class="{ [activeClass]: city === modelValue }"
          @click="selectCity(city)"
        >
          {{ formatCityName(city) }}
        </button>
      </div>
    </transition>
  </div>
</template>

<script>
import { formatCityName as formatCity } from '../services/cities.js'

export default {
  name: 'CitySelector',
  props: {
    modelValue: {
      type: String,
      required: true
    },
    cities: {
      type: Array,
      default: () => []
    },
    label: {
      type: String,
      default: ''
    },
    showArrow: {
      type: Boolean,
      default: true
    },
    containerClass: {
      type: String,
      default: 'inline-block'
    },
    buttonClass: {
      type: String,
      default: 'px-4 py-1.5 rounded-lg border border-gray-200 bg-gray-100 text-sm cursor-pointer flex items-center gap-2'
    },
    dropdownClass: {
      type: String,
      default: 'min-w-[120px]'
    },
    activeClass: {
      type: String,
      default: 'bg-[#f8d0d0]'
    }
  },
  emits: ['update:modelValue'],
  data() {
    return {
      isOpen: false
    }
  },
  methods: {
    toggleDropdown() {
      this.isOpen = !this.isOpen
    },
    selectCity(city) {
      console.log('[CitySelector] Emitting city:', city)
      this.$emit('update:modelValue', city)
      this.isOpen = false
    },
    formatCityName(cityId) {
      return formatCity(cityId)
    },
    handleClickOutside(event) {
      if (!this.$el.contains(event.target)) {
        this.isOpen = false
      }
    }
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside)
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside)
  }
}
</script>

<style scoped>
.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>

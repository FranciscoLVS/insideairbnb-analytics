<template>
  <div class="min-h-screen bg-[#D4B5B2] flex justify-center items-center p-8">
    <div class="bg-white rounded-2xl px-12 py-10 w-full max-w-[500px] shadow-lg max-sm:px-6 max-sm:py-8">
      <div class="flex justify-between items-start mb-2">
        <h1 class="text-3xl font-normal text-gray-900 m-0">Sign up</h1>
        <button 
          class="bg-transparent border-none text-2xl cursor-pointer text-gray-900 p-1 transition-transform hover:-translate-x-1"
          @click="goBack"
          title="Voltar à página inicial"
          aria-label="Voltar"
        >
          <span>←</span>
        </button>
      </div>
      
      <p class="text-gray-600 text-base mb-6">Crie a sua conta para começar</p>

      <!-- Indicador de progresso -->
      <div class="mb-6">
        <div class="flex justify-between text-xs text-gray-500 mb-2">
          <span>Força do registo</span>
          <span>{{ formCompletionPercent }}% completo</span>
        </div>
        <div class="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            class="h-full transition-all duration-300 rounded-full"
            :class="progressBarColor"
            :style="{ width: formCompletionPercent + '%' }"
          ></div>
        </div>
      </div>
      
      <!-- Mensagem de erro com ícone -->
      <transition name="fade">
        <div v-if="error" class="bg-red-50 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm border border-red-200 flex items-start gap-3">
          <svg class="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div>
            <p class="font-medium mb-1">{{ errorTitle }}</p>
            <p class="text-red-600">{{ error }}</p>
          </div>
        </div>
      </transition>
      
      <!-- Mensagem de sucesso com ícone -->
      <transition name="fade">
        <div v-if="success" class="bg-green-50 text-green-700 px-4 py-3 rounded-lg mb-4 text-sm border border-green-200 flex items-start gap-3">
          <svg class="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p class="font-medium">{{ success }}</p>
            <p class="text-green-600 text-xs mt-1">A redirecionar para a página inicial...</p>
          </div>
        </div>
      </transition>
      
      <form @submit.prevent="handleSignup" class="flex flex-col gap-5" novalidate>
        <div class="flex flex-col gap-2">
          <label for="name" class="font-medium text-gray-900 text-base">Nome completo <span class="text-red-500">*</span></label>
          <div class="relative">
            <input 
              type="text" 
              id="name" 
              v-model="name"
              @blur="validateName"
              @input="clearFieldError('name')"
              placeholder="José Silva"
              :disabled="loading"
              :class="[
                'w-full px-4 py-3.5 border rounded-lg text-base bg-gray-50 transition-all focus:outline-none focus:ring-2 placeholder:text-gray-400 disabled:opacity-60',
                fieldErrors.name ? 'border-red-400 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-indigo-600 focus:ring-indigo-600/10'
              ]"
              aria-describedby="name-error"
            />
            <span v-if="fieldErrors.name" class="absolute right-3 top-1/2 -translate-y-1/2 text-red-500">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </span>
            <span v-else-if="name && !fieldErrors.name" class="absolute right-3 top-1/2 -translate-y-1/2 text-green-500">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </span>
          </div>
          <p v-if="fieldErrors.name" id="name-error" class="text-red-500 text-xs mt-1 flex items-center gap-1">
            <span>•</span> {{ fieldErrors.name }}
          </p>
        </div>

        <div class="flex flex-col gap-2">
          <label for="email" class="font-medium text-gray-900 text-base">Email <span class="text-red-500">*</span></label>
          <div class="relative">
            <input 
              type="email" 
              id="email" 
              v-model="email"
              @blur="validateEmail"
              @input="clearFieldError('email')"
              placeholder="jose.silva@example.com"
              :disabled="loading"
              :class="[
                'w-full px-4 py-3.5 border rounded-lg text-base bg-gray-50 transition-all focus:outline-none focus:ring-2 placeholder:text-gray-400 disabled:opacity-60',
                fieldErrors.email ? 'border-red-400 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-indigo-600 focus:ring-indigo-600/10'
              ]"
              aria-describedby="email-error email-hint"
            />
            <span v-if="fieldErrors.email" class="absolute right-3 top-1/2 -translate-y-1/2 text-red-500">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </span>
            <span v-else-if="email && !fieldErrors.email" class="absolute right-3 top-1/2 -translate-y-1/2 text-green-500">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </span>
          </div>
          <p v-if="fieldErrors.email" id="email-error" class="text-red-500 text-xs mt-1 flex items-center gap-1">
            <span>•</span> {{ fieldErrors.email }}
          </p>
          <p v-else id="email-hint" class="text-gray-400 text-xs">Utilizaremos este email para comunicações importantes</p>
        </div>
        
        <div class="flex flex-col gap-2">
          <label for="password" class="font-medium text-gray-900 text-base">Password <span class="text-red-500">*</span></label>
          <div class="relative">
            <input 
              :type="showPassword ? 'text' : 'password'" 
              id="password" 
              v-model="password"
              @blur="validatePassword"
              @input="onPasswordInput"
              placeholder="Mínimo 6 caracteres"
              :disabled="loading"
              :class="[
                'w-full px-4 py-3.5 pr-20 border rounded-lg text-base bg-gray-50 transition-all focus:outline-none focus:ring-2 placeholder:text-gray-400 disabled:opacity-60',
                fieldErrors.password ? 'border-red-400 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-indigo-600 focus:ring-indigo-600/10'
              ]"
              aria-describedby="password-error password-strength"
            />
            <button 
              type="button" 
              @click="showPassword = !showPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 bg-transparent border-none cursor-pointer"
              :title="showPassword ? 'Esconder password' : 'Mostrar password'"
            >
              <svg v-if="showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
              <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          </div>
          <p v-if="fieldErrors.password" id="password-error" class="text-red-500 text-xs mt-1 flex items-center gap-1">
            <span>•</span> {{ fieldErrors.password }}
          </p>
          <!-- Indicador de força da password -->
          <div v-if="password" id="password-strength" class="mt-2">
            <div class="flex gap-1 mb-1">
              <div v-for="i in 4" :key="i" class="h-1 flex-1 rounded-full transition-all" :class="i <= passwordStrength ? passwordStrengthColor : 'bg-gray-200'"></div>
            </div>
            <p class="text-xs" :class="passwordStrengthTextColor">{{ passwordStrengthText }}</p>
          </div>
        </div>

        <div class="flex flex-col gap-2">
          <label for="confirmPassword" class="font-medium text-gray-900 text-base">Confirmar Password <span class="text-red-500">*</span></label>
          <div class="relative">
            <input 
              :type="showConfirmPassword ? 'text' : 'password'" 
              id="confirmPassword" 
              v-model="confirmPassword"
              @blur="validateConfirmPassword"
              @input="clearFieldError('confirmPassword')"
              placeholder="Repita a password"
              :disabled="loading"
              :class="[
                'w-full px-4 py-3.5 pr-20 border rounded-lg text-base bg-gray-50 transition-all focus:outline-none focus:ring-2 placeholder:text-gray-400 disabled:opacity-60',
                fieldErrors.confirmPassword ? 'border-red-400 focus:border-red-500 focus:ring-red-200' : (confirmPassword && password === confirmPassword ? 'border-green-400 focus:border-green-500 focus:ring-green-200' : 'border-gray-200 focus:border-indigo-600 focus:ring-indigo-600/10')
              ]"
              aria-describedby="confirm-password-error"
            />
            <button 
              type="button" 
              @click="showConfirmPassword = !showConfirmPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 bg-transparent border-none cursor-pointer"
              :title="showConfirmPassword ? 'Esconder password' : 'Mostrar password'"
            >
              <svg v-if="showConfirmPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
              <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          </div>
          <p v-if="fieldErrors.confirmPassword" id="confirm-password-error" class="text-red-500 text-xs mt-1 flex items-center gap-1">
            <span>•</span> {{ fieldErrors.confirmPassword }}
          </p>
          <p v-else-if="confirmPassword && password === confirmPassword" class="text-green-500 text-xs mt-1 flex items-center gap-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
            As passwords coincidem
          </p>
        </div>
        
        <div class="flex items-center gap-4 mt-2 max-sm:flex-col max-sm:items-stretch">
          <button 
            type="button" 
            class="px-7 py-3 rounded-full text-base font-medium cursor-pointer transition-all bg-transparent text-gray-600 border border-gray-200 hover:bg-gray-100 disabled:opacity-60 disabled:cursor-not-allowed"
            @click="clearForm" 
            :disabled="loading"
          >
            Clear
          </button>
          <button 
            type="submit" 
            class="px-7 py-3 rounded-full text-base font-medium cursor-pointer transition-all bg-indigo-600 text-white border-none hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed"
            :disabled="loading"
          >
            {{ loading ? 'A criar...' : 'Criar conta' }}
          </button>
        </div>
      </form>
      
      <div class="mt-6 text-center text-gray-600 text-sm">
        Já tem uma conta? <router-link to="/login" class="text-indigo-600 no-underline font-medium hover:underline">Faça login</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth.js';

export default {
  name: 'SignupPage',
  
  /**
   * Setup para inicializar a store uma única vez
   */
  setup() {
    const authStore = useAuthStore();
    return { authStore };
  },
  
  data() {
    return {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      loading: false,
      error: '',
      errorTitle: '',
      success: '',
      showPassword: false,
      showConfirmPassword: false,
      fieldErrors: {
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
      }
    }
  },
  computed: {
    passwordStrength() {
      let strength = 0;
      if (this.password.length >= 6) strength++;
      if (this.password.length >= 8) strength++;
      if (/[A-Z]/.test(this.password) && /[a-z]/.test(this.password)) strength++;
      if (/[0-9]/.test(this.password) || /[^A-Za-z0-9]/.test(this.password)) strength++;
      return strength;
    },
    passwordStrengthText() {
      const texts = ['Muito fraca', 'Fraca', 'Razoável', 'Forte', 'Muito forte'];
      return texts[this.passwordStrength];
    },
    passwordStrengthColor() {
      const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-400', 'bg-green-600'];
      return colors[this.passwordStrength];
    },
    passwordStrengthTextColor() {
      const colors = ['text-red-500', 'text-orange-500', 'text-yellow-600', 'text-green-500', 'text-green-600'];
      return colors[this.passwordStrength];
    },
    formCompletionPercent() {
      let completed = 0;
      if (this.name && !this.fieldErrors.name) completed += 25;
      if (this.email && !this.fieldErrors.email) completed += 25;
      if (this.password && this.password.length >= 6) completed += 25;
      if (this.confirmPassword && this.password === this.confirmPassword) completed += 25;
      return completed;
    },
    progressBarColor() {
      if (this.formCompletionPercent < 50) return 'bg-red-400';
      if (this.formCompletionPercent < 75) return 'bg-yellow-400';
      if (this.formCompletionPercent < 100) return 'bg-green-400';
      return 'bg-green-500';
    }
  },
  methods: {
    validateName() {
      if (!this.name.trim()) {
        this.fieldErrors.name = 'O nome é obrigatório';
        return false;
      }
      if (this.name.trim().length < 2) {
        this.fieldErrors.name = 'O nome deve ter pelo menos 2 caracteres';
        return false;
      }
      if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(this.name)) {
        this.fieldErrors.name = 'O nome só pode conter letras e espaços';
        return false;
      }
      this.fieldErrors.name = '';
      return true;
    },
    validateEmail() {
      if (!this.email.trim()) {
        this.fieldErrors.email = 'O email é obrigatório';
        return false;
      }
      
      // Verificar se tem @
      if (!this.email.includes('@')) {
        this.fieldErrors.email = 'O email deve conter o símbolo @. Exemplo: nome@dominio.com';
        return false;
      }
      
      // Verificar formato completo
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.email)) {
        if (!this.email.includes('.')) {
          this.fieldErrors.email = 'O email deve conter um domínio válido (ex: .com, .pt)';
        } else {
          this.fieldErrors.email = 'Formato de email inválido. Exemplo: nome@dominio.com';
        }
        return false;
      }
      
      this.fieldErrors.email = '';
      return true;
    },
    validatePassword() {
      if (!this.password) {
        this.fieldErrors.password = 'A password é obrigatória';
        return false;
      }
      if (this.password.length < 6) {
        this.fieldErrors.password = `A password deve ter pelo menos 6 caracteres (tem ${this.password.length})`;
        return false;
      }
      this.fieldErrors.password = '';
      return true;
    },
    validateConfirmPassword() {
      if (!this.confirmPassword) {
        this.fieldErrors.confirmPassword = 'Por favor confirme a password';
        return false;
      }
      if (this.password !== this.confirmPassword) {
        this.fieldErrors.confirmPassword = 'As passwords não coincidem. Verifique se escreveu corretamente.';
        return false;
      }
      this.fieldErrors.confirmPassword = '';
      return true;
    },
    clearFieldError(field) {
      this.fieldErrors[field] = '';
      this.error = '';
    },
    onPasswordInput() {
      this.clearFieldError('password');
      // Re-validar confirmação se já tiver sido preenchida
      if (this.confirmPassword) {
        this.validateConfirmPassword();
      }
    },
    validateForm() {
      const isNameValid = this.validateName();
      const isEmailValid = this.validateEmail();
      const isPasswordValid = this.validatePassword();
      const isConfirmPasswordValid = this.validateConfirmPassword();
      return isNameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid;
    },
    async handleSignup() {
      this.error = '';
      this.errorTitle = '';
      this.success = '';
      
      // Validar todos os campos
      if (!this.validateForm()) {
        this.errorTitle = 'Formulário incompleto';
        this.error = 'Por favor corrija os erros indicados acima antes de continuar.';
        return;
      }
      
      this.loading = true;
      
      try {
        const result = await this.authStore.register({
          name: this.name,
          email: this.email,
          password: this.password
        });
        
        if (result.success) {
          this.success = `Conta criada com sucesso! Bem-vindo(a), ${result.user.name}!`;
          setTimeout(() => {
            this.$router.push('/home');
          }, 1500);
        } else {
          this.errorTitle = 'Erro ao criar conta';
          if (result.message.includes('já existe') || result.message.includes('already')) {
            this.error = 'Já existe uma conta com este email. Tente fazer login ou utilize outro email.';
            this.fieldErrors.email = 'Este email já está registado';
          } else {
            this.error = result.message;
          }
        }
      } catch (err) {
        this.errorTitle = 'Erro de conexão';
        this.error = 'Não foi possível conectar ao servidor. Verifique a sua ligação à internet ou se o servidor está em execução.';
        console.error('Signup error:', err);
      } finally {
        this.loading = false;
      }
    },
    clearForm() {
      if (this.name || this.email || this.password || this.confirmPassword) {
        if (confirm('Tem a certeza que deseja limpar todos os campos?')) {
          this.name = '';
          this.email = '';
          this.password = '';
          this.confirmPassword = '';
          this.error = '';
          this.errorTitle = '';
          this.success = '';
          this.fieldErrors = { name: '', email: '', password: '', confirmPassword: '' };
        }
      }
    },
    goBack() {
      if (this.name || this.email || this.password || this.confirmPassword) {
        if (confirm('Tem dados não guardados. Tem a certeza que deseja sair?')) {
          this.$router.push('/');
        }
      } else {
        this.$router.push('/');
      }
    }
  }
}
</script>

<template>
  <div class="min-h-screen bg-[#D4B5B2] flex justify-center items-center p-8">
    <div class="bg-white rounded-2xl px-12 py-10 w-full max-w-[500px] shadow-lg max-sm:px-6 max-sm:py-8">
      <div class="flex justify-between items-start mb-2">
        <h1 class="text-3xl font-normal text-gray-900 m-0">Login</h1>
        <button 
          class="bg-transparent border-none text-2xl cursor-pointer text-gray-900 p-1 transition-transform hover:-translate-x-1"
          @click="goBack"
          title="Voltar à página inicial"
          aria-label="Voltar"
        >
          <span>←</span>
        </button>
      </div>
      
      <p class="text-gray-600 text-base mb-8">Entre com o seu nome de utilizador e palavra-passe</p>
      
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
            <p class="text-green-600 text-xs mt-1">A redirecionar...</p>
          </div>
        </div>
      </transition>
      
      <form @submit.prevent="handleLogin" class="flex flex-col gap-6" novalidate>
        <div class="flex flex-col gap-2">
          <label for="username" class="font-medium text-gray-900 text-base">Username ou Email <span class="text-red-500">*</span></label>
          <div class="relative">
            <input 
              type="text" 
              id="username" 
              v-model="username"
              @blur="validateUsername"
              @input="clearFieldError('username')"
              placeholder="admin ou admin@insideairbnb.com"
              :disabled="loading"
              :class="[
                'w-full px-4 py-3.5 border rounded-lg text-base bg-gray-50 transition-all focus:outline-none focus:ring-2 placeholder:text-gray-400 disabled:opacity-60',
                fieldErrors.username ? 'border-red-400 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-indigo-600 focus:ring-indigo-600/10'
              ]"
              aria-describedby="username-error"
            />
            <span v-if="fieldErrors.username" class="absolute right-3 top-1/2 -translate-y-1/2 text-red-500">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </span>
            <span v-else-if="username && !fieldErrors.username" class="absolute right-3 top-1/2 -translate-y-1/2 text-green-500">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </span>
          </div>
          <p v-if="fieldErrors.username" id="username-error" class="text-red-500 text-xs mt-1 flex items-center gap-1">
            <span>•</span> {{ fieldErrors.username }}
          </p>
        </div>
        
        <div class="flex flex-col gap-2">
          <label for="password" class="font-medium text-gray-900 text-base">Password <span class="text-red-500">*</span></label>
          <div class="relative">
            <input 
              :type="showPassword ? 'text' : 'password'" 
              id="password" 
              v-model="password"
              @blur="validatePassword"
              @input="clearFieldError('password')"
              placeholder="••••••••"
              :disabled="loading"
              :class="[
                'w-full px-4 py-3.5 pr-20 border rounded-lg text-base bg-gray-50 transition-all focus:outline-none focus:ring-2 placeholder:text-gray-400 disabled:opacity-60',
                fieldErrors.password ? 'border-red-400 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-indigo-600 focus:ring-indigo-600/10'
              ]"
              aria-describedby="password-error"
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
        </div>
        
        <div class="flex items-center gap-4 mt-2 flex-wrap max-sm:flex-col max-sm:items-stretch">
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
            {{ loading ? 'A entrar...' : 'Login' }}
          </button>
          <a 
            href="#" 
            class="text-gray-600 text-sm no-underline ml-auto hover:text-indigo-600 max-sm:ml-0 max-sm:text-center"
            @click.prevent="forgotPassword"
          >
            Esqueceu a palavra-passe ?
          </a>
        </div>
      </form>
    </div>

    <!-- Modal Verificar Email -->
    <div v-if="showForgotModal" class="fixed inset-0 bg-black/50 flex justify-center items-center z-[1000]" @click.self="closeForgotModal">
      <div class="bg-[#BBB791] text-white rounded-2xl px-12 py-8 text-center shadow-2xl">
        <p class="text-xl font-medium mb-6">Verificar email</p>
        <button 
          class="px-8 py-3 rounded-full text-base font-medium cursor-pointer transition-all bg-white text-[#7a7a5c] border-none hover:bg-gray-100"
          @click="closeForgotModal"
        >
          OK
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth.js';

export default {
  name: 'LoginPage',
  
  /**
   * Setup para inicializar a store uma única vez
   */
  setup() {
    const authStore = useAuthStore();
    return { authStore };
  },
  
  data() {
    return {
      username: '',
      password: '',
      loading: false,
      error: '',
      errorTitle: '',
      success: '',
      showForgotModal: false,
      showPassword: false,
      fieldErrors: {
        username: '',
        password: ''
      },
      attemptCount: 0
    }
  },
  computed: {},

  methods: {
    validateUsername() {
      if (!this.username.trim()) {
        this.fieldErrors.username = 'O campo username/email é obrigatório';
        return false;
      }
      
      // Se contém @, validar como email
      if (this.username.includes('@')) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(this.username)) {
          this.fieldErrors.username = 'Formato de email inválido. Exemplo: nome@dominio.com';
          return false;
        }
      } else {
        // Validar como username
        if (this.username.length < 3) {
          this.fieldErrors.username = 'O username deve ter pelo menos 3 caracteres';
          return false;
        }
        if (!/^[a-zA-Z0-9_]+$/.test(this.username)) {
          this.fieldErrors.username = 'O username só pode conter letras, números e underscore (_)';
          return false;
        }
      }
      
      this.fieldErrors.username = '';
      return true;
    },
    validatePassword() {
      if (!this.password) {
        this.fieldErrors.password = 'A password é obrigatória';
        return false;
      }
      if (this.password.length < 4) {
        this.fieldErrors.password = 'A password deve ter pelo menos 4 caracteres';
        return false;
      }
      
      this.fieldErrors.password = '';
      return true;
    },
    clearFieldError(field) {
      this.fieldErrors[field] = '';
      this.error = '';
    },
    validateForm() {
      const isUsernameValid = this.validateUsername();
      const isPasswordValid = this.validatePassword();
      return isUsernameValid && isPasswordValid;
    },
    async handleLogin() {
      this.error = '';
      this.errorTitle = '';
      this.success = '';
      
      // Validar todos os campos
      if (!this.validateForm()) {
        this.errorTitle = 'Campos inválidos';
        this.error = 'Por favor corrija os erros indicados acima antes de continuar.';
        return;
      }
      
      this.loading = true;
      this.attemptCount++;
      
      try {
        const result = await this.authStore.login(this.username, this.password);
        
        if (result.success) {
          this.success = `Bem-vindo de volta, ${result.user.name}!`;
          this.attemptCount = 0;
          setTimeout(() => {
            this.$router.push('/home');
          }, 1000);
        } else {
          this.errorTitle = 'Falha na autenticação';
          
          // Mensagens de erro mais específicas
          if (result.message.includes('não encontrado')) {
            this.error = `Não existe nenhuma conta com este ${this.username.includes('@') ? 'email' : 'username'}. Verifique se escreveu corretamente ou crie uma nova conta.`;
          } else if (result.message.includes('incorreta')) {
            this.error = 'A password está incorreta. Verifique se o Caps Lock está desligado e tente novamente.';
            if (this.attemptCount >= 3) {
              this.error += ' Se não se lembra da password, utilize a opção "Esqueceu a palavra-passe?".';
            }
          } else {
            this.error = result.message;
          }
        }
      } catch (err) {
        this.errorTitle = 'Erro de conexão';
        this.error = 'Não foi possível conectar ao servidor. Verifique a sua ligação à internet ou se o servidor está em execução.';
        console.error('Login error:', err);
      } finally {
        this.loading = false;
      }
    },
    clearForm() {
      this.username = '';
      this.password = '';
      this.error = '';
      this.errorTitle = '';
      this.success = '';
      this.fieldErrors = { username: '', password: '' };
    },
    goBack() {
      if (this.username || this.password) {
        if (confirm('Tem dados não guardados. Tem a certeza que deseja sair?')) {
          this.$router.push('/');
        }
      } else {
        this.$router.push('/');
      }
    },
    forgotPassword() {
      this.showForgotModal = true;
    },
    closeForgotModal() {
      this.showForgotModal = false;
    }
  }
}
</script>

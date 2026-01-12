<template>
  <div class="min-h-[calc(100vh-60px)] bg-gray-100">
    <!-- Barra com botão voltar -->
    <div class="bg-gray-100 px-8 pt-4 pb-2 max-md:px-6">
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

    <main class="p-8 pt-2 max-w-5xl mx-auto max-md:p-6 max-md:pt-2">
      <!-- Cabeçalho da página -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-semibold text-gray-900 mb-2 flex items-center justify-center gap-3">
          <svg class="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          FAQ & Suporte
        </h1>
        <p class="text-gray-600">Perguntas frequentes e apoio ao utilizador</p>
      </div>

      <div class="flex gap-6 max-lg:flex-col">
        <!-- FAQ Section -->
        <div class="flex-1">
          <div class="bg-white rounded-xl p-6 shadow-sm mb-6">
            <h2 class="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <svg class="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Perguntas Frequentes
            </h2>
            
            <div class="space-y-3">
              <!-- FAQ Item 1 -->
              <div class="border border-gray-200 rounded-lg overflow-hidden">
                <button 
                  class="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors text-left"
                  @click="toggleFAQ(0)"
                  :aria-expanded="openFAQ === 0"
                >
                  <span class="font-medium text-gray-900">Como faço login no sistema?</span>
                  <span class="text-gray-400 text-sm">{{ openFAQ === 0 ? '▲' : '▼' }}</span>
                </button>
                <div v-if="openFAQ === 0" class="p-4 pt-0 bg-gray-50 border-t border-gray-200">
                  <p class="text-gray-700 text-sm leading-relaxed">
                    Para fazer login, clique em "Login" na página inicial e utilize as seguintes credenciais de teste:<br>
                    <strong>Username:</strong> admin<br>
                    <strong>Password:</strong> admin123<br>
                    Também pode criar uma nova conta através da opção "Criar Conta".
                  </p>
                </div>
              </div>

              <!-- FAQ Item 2 -->
              <div class="border border-gray-200 rounded-lg overflow-hidden">
                <button 
                  class="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors text-left"
                  @click="toggleFAQ(1)"
                  :aria-expanded="openFAQ === 1"
                >
                  <span class="font-medium text-gray-900">O que são anomalias nos dados?</span>
                  <span class="text-gray-400 text-sm">{{ openFAQ === 1 ? '▲' : '▼' }}</span>
                </button>
                <div v-if="openFAQ === 1" class="p-4 pt-0 bg-gray-50 border-t border-gray-200">
                  <p class="text-gray-700 text-sm leading-relaxed">
                    Anomalias são valores atípicos nos dados que se desviam significativamente da média. 
                    No contexto do Airbnb, podem ser preços anormalmente altos/baixos, ocupações extremas 
                    ou número de reviews fora do padrão. A deteção de anomalias ajuda a identificar 
                    listagens que podem requerer atenção especial.
                  </p>
                </div>
              </div>

              <!-- FAQ Item 3 -->
              <div class="border border-gray-200 rounded-lg overflow-hidden">
                <button 
                  class="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors text-left"
                  @click="toggleFAQ(2)"
                  :aria-expanded="openFAQ === 2"
                >
                  <span class="font-medium text-gray-900">Como posso exportar dados?</span>
                  <span class="text-gray-400 text-sm">{{ openFAQ === 2 ? '▲' : '▼' }}</span>
                </button>
                <div v-if="openFAQ === 2" class="p-4 pt-0 bg-gray-50 border-t border-gray-200">
                  <p class="text-gray-700 text-sm leading-relaxed">
                    Na página "Explorar Dados" (Data Explorer), pode filtrar os alojamentos conforme as suas 
                    necessidades e depois clicar no botão "Exportar" para fazer download dos dados em formato CSV. 
                    Esta funcionalidade permite-lhe trabalhar com os dados offline ou integrá-los noutras ferramentas.
                  </p>
                </div>
              </div>

              <!-- FAQ Item 4 -->
              <div class="border border-gray-200 rounded-lg overflow-hidden">
                <button 
                  class="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors text-left"
                  @click="toggleFAQ(3)"
                  :aria-expanded="openFAQ === 3"
                >
                  <span class="font-medium text-gray-900">Que cidades estão disponíveis?</span>
                  <span class="text-gray-400 text-sm">{{ openFAQ === 3 ? '▲' : '▼' }}</span>
                </button>
                <div v-if="openFAQ === 3" class="p-4 pt-0 bg-gray-50 border-t border-gray-200">
                  <p class="text-gray-700 text-sm leading-relaxed">
                    Atualmente o sistema possui dados de 4 cidades:<br>
                    • <strong>Lisboa, Portugal</strong> - Capital portuguesa com grande oferta turística<br>
                    • <strong>Porto, Portugal</strong> - Cidade histórica no norte<br>
                    • <strong>Amsterdam, Holanda</strong> - Centro cultural europeu<br>
                    • <strong>Albany, EUA</strong> - Capital do estado de Nova Iorque<br>
                    Pode selecionar a cidade em cada visualização para explorar os dados específicos.
                  </p>
                </div>
              </div>

              <!-- FAQ Item 5 -->
              <div class="border border-gray-200 rounded-lg overflow-hidden">
                <button 
                  class="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors text-left"
                  @click="toggleFAQ(4)"
                  :aria-expanded="openFAQ === 4"
                >
                  <span class="font-medium text-gray-900">Como funciona o mapa de calor (heatmap)?</span>
                  <span class="text-gray-400 text-sm">{{ openFAQ === 4 ? '▲' : '▼' }}</span>
                </button>
                <div v-if="openFAQ === 4" class="p-4 pt-0 bg-gray-50 border-t border-gray-200">
                  <p class="text-gray-700 text-sm leading-relaxed">
                    O mapa de calor na página "Mapas" visualiza a densidade de alojamentos por bairro. 
                    Cores mais quentes (vermelho) indicam maior concentração de listagens, enquanto cores 
                    frias (verde) representam áreas com menos alojamentos. Isto ajuda a identificar zonas 
                    turísticas principais e a distribuição geográfica da oferta.
                  </p>
                </div>
              </div>

              <!-- FAQ Item 6 -->
              <div class="border border-gray-200 rounded-lg overflow-hidden">
                <button 
                  class="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors text-left"
                  @click="toggleFAQ(5)"
                  :aria-expanded="openFAQ === 5"
                >
                  <span class="font-medium text-gray-900">A minha sessão expirou. O que fazer?</span>
                  <span class="text-gray-400 text-sm">{{ openFAQ === 5 ? '▲' : '▼' }}</span>
                </button>
                <div v-if="openFAQ === 5" class="p-4 pt-0 bg-gray-50 border-t border-gray-200">
                  <p class="text-gray-700 text-sm leading-relaxed">
                    Por questões de segurança, as sessões expiram após 24 horas de inatividade. 
                    Se a sua sessão expirou, basta fazer login novamente com as suas credenciais. 
                    Os seus dados de perfil e preferências ficam guardados.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Support Ticket Section -->
        <div class="w-full lg:w-[380px]">
          <div class="bg-white rounded-xl p-6 shadow-sm sticky top-24">
            <h2 class="text-xl font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Enviar Ticket de Suporte
            </h2>
            <p class="text-gray-500 text-sm mb-4">Não encontrou resposta? Contacte-nos!</p>
            
            <!-- Success Message -->
            <transition name="fade">
              <div v-if="ticketSuccess" class="bg-green-50 text-green-700 px-4 py-3 rounded-lg mb-4 text-sm border border-green-200 flex items-start gap-3">
                <svg class="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p class="font-medium">Ticket enviado com sucesso!</p>
                  <p class="text-green-600 text-xs mt-1">Receberá resposta no email registado.</p>
                </div>
              </div>
            </transition>

            <!-- Error Message -->
            <transition name="fade">
              <div v-if="ticketError" class="bg-red-50 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm border border-red-200 flex items-start gap-3">
                <svg class="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div>
                  <p class="font-medium">Erro ao enviar</p>
                  <p class="text-red-600 text-xs mt-1">{{ ticketError }}</p>
                </div>
              </div>
            </transition>

            <form @submit.prevent="handleTicketSubmit" class="flex flex-col gap-4">
              <div class="flex flex-col gap-2">
                <label for="ticketSubject" class="text-sm font-medium text-gray-900">
                  Assunto <span class="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  id="ticketSubject" 
                  v-model="ticket.subject"
                  placeholder="Ex: Problema ao exportar dados"
                  maxlength="100"
                  :disabled="ticketLoading"
                  :class="[
                    'px-4 py-3 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2',
                    ticketFieldErrors.subject ? 'border-red-400 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-[#D4B5B2] focus:ring-[#D4B5B2]/10'
                  ]"
                />
                <p v-if="ticketFieldErrors.subject" class="text-red-500 text-xs">{{ ticketFieldErrors.subject }}</p>
              </div>

              <div class="flex flex-col gap-2">
                <label for="ticketCategory" class="text-sm font-medium text-gray-900">
                  Categoria <span class="text-red-500">*</span>
                </label>
                <select 
                  id="ticketCategory" 
                  v-model="ticket.category"
                  :disabled="ticketLoading"
                  class="px-4 py-3 border border-gray-200 rounded-xl text-sm transition-all focus:outline-none focus:border-[#D4B5B2] focus:ring-2 focus:ring-[#D4B5B2]/10"
                >
                  <option value="">Selecione uma categoria</option>
                  <option value="technical">Problema Técnico</option>
                  <option value="data">Questão sobre Dados</option>
                  <option value="account">Conta e Perfil</option>
                  <option value="feature">Pedido de Funcionalidade</option>
                  <option value="other">Outro</option>
                </select>
                <p v-if="ticketFieldErrors.category" class="text-red-500 text-xs">{{ ticketFieldErrors.category }}</p>
              </div>

              <div class="flex flex-col gap-2">
                <label for="ticketMessage" class="text-sm font-medium text-gray-900">
                  Mensagem <span class="text-red-500">*</span>
                </label>
                <textarea 
                  id="ticketMessage" 
                  v-model="ticket.message"
                  placeholder="Descreva o seu problema ou questão em detalhe..."
                  rows="6"
                  maxlength="1000"
                  :disabled="ticketLoading"
                  :class="[
                    'px-4 py-3 border rounded-xl text-sm resize-none transition-all focus:outline-none focus:ring-2',
                    ticketFieldErrors.message ? 'border-red-400 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-[#D4B5B2] focus:ring-[#D4B5B2]/10'
                  ]"
                ></textarea>
                <div class="flex justify-between items-center">
                  <p v-if="ticketFieldErrors.message" class="text-red-500 text-xs">{{ ticketFieldErrors.message }}</p>
                  <span class="text-xs text-gray-400 ml-auto">{{ ticket.message.length }}/1000</span>
                </div>
              </div>

              <div class="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs text-blue-700">
                <p class="flex items-start gap-2">
                  <svg class="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>A resposta será enviada para o email associado à sua conta: <strong>{{ userEmail }}</strong></span>
                </p>
              </div>

              <button 
                type="submit" 
                :disabled="ticketLoading"
                class="w-full py-3 px-6 rounded-full text-base font-medium cursor-pointer transition-all bg-[#D4B5B2] text-gray-900 border-none hover:bg-[#C9A9A6] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {{ ticketLoading ? 'A enviar...' : 'Enviar Ticket' }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
/**
 * @fileoverview Página de FAQ e Suporte ao Utilizador.
 * 
 * Funcionalidades:
 * - Lista de perguntas frequentes com acordeão
 * - Formulário para envio de tickets de suporte
 * - Validação de campos do formulário
 */

import { useAuthStore } from '@/stores/auth.js';

export default {
  name: 'FAQPage',
  
  /**
   * Setup para inicializar a store uma única vez
   */
  setup() {
    const authStore = useAuthStore();
    return { authStore };
  },
  
  data() {
    return {
      openFAQ: null,
      ticket: {
        subject: '',
        category: '',
        message: ''
      },
      ticketLoading: false,
      ticketSuccess: false,
      ticketError: '',
      ticketFieldErrors: {
        subject: '',
        category: '',
        message: ''
      }
    }
  },
  computed: {
    user() {
      return this.authStore.currentUser;
    },
    userEmail() {
      return this.user?.email || 'email@exemplo.com';
    }
  },
  methods: {
    toggleFAQ(index) {
      this.openFAQ = this.openFAQ === index ? null : index;
    },
    validateTicket() {
      let isValid = true;
      this.ticketFieldErrors = {
        subject: '',
        category: '',
        message: ''
      };

      if (!this.ticket.subject.trim()) {
        this.ticketFieldErrors.subject = 'O assunto é obrigatório';
        isValid = false;
      } else if (this.ticket.subject.trim().length < 5) {
        this.ticketFieldErrors.subject = 'O assunto deve ter pelo menos 5 caracteres';
        isValid = false;
      }

      if (!this.ticket.category) {
        this.ticketFieldErrors.category = 'Selecione uma categoria';
        isValid = false;
      }

      if (!this.ticket.message.trim()) {
        this.ticketFieldErrors.message = 'A mensagem é obrigatória';
        isValid = false;
      } else if (this.ticket.message.trim().length < 20) {
        this.ticketFieldErrors.message = 'A mensagem deve ter pelo menos 20 caracteres';
        isValid = false;
      }

      return isValid;
    },
    async handleTicketSubmit() {
      this.ticketSuccess = false;
      this.ticketError = '';

      if (!this.validateTicket()) {
        this.ticketError = 'Por favor preencha todos os campos corretamente';
        return;
      }

      this.ticketLoading = true;

      // Simular envio (delay de 1.5 segundos)
      setTimeout(() => {
        // Simular sucesso (não guarda realmente)
        this.ticketSuccess = true;
        this.ticketLoading = false;

        // Limpar formulário
        this.ticket = {
          subject: '',
          category: '',
          message: ''
        };

        // Limpar mensagem de sucesso após 5 segundos
        setTimeout(() => {
          this.ticketSuccess = false;
        }, 5000);
      }, 1500);
    }
  }
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>

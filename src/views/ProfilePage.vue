<template>
  <div class="min-h-[calc(100vh-60px)] bg-gray-100">
    <!-- Main content -->
    <main class="p-8 flex justify-center">
      <div class="bg-white rounded-2xl p-10 flex gap-12 max-w-[900px] w-full shadow-md max-md:flex-col max-md:p-6">
        <!-- Left section - Personal info -->
        <div class="flex-shrink-0 w-[250px] max-md:w-full max-md:text-center">
          <div class="mb-4 relative w-[150px] h-[150px] cursor-pointer group max-md:mx-auto" @click="triggerFileUpload">
            <img 
              :src="profile.avatar || defaultAvatar" 
              :alt="profile.name"
              class="w-[150px] h-[150px] rounded-2xl object-cover"
            />
            <div class="absolute top-0 left-0 w-full h-full rounded-2xl bg-[#D4B5B2] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <svg class="w-[40px] h-[40px] text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
            </div>
            <input 
              type="file" 
              ref="fileInput" 
              @change="handleFileUpload" 
              accept="image/*" 
              class="hidden"
            />
          </div>
          
          <h2 class="text-2xl font-semibold text-gray-900 mb-1">{{ profile.name || 'Nome não definido' }}</h2>
          <p v-if="profile.age || profile.occupation || profile.location" class="text-sm text-gray-400 leading-relaxed mb-6">
            <span v-if="profile.age">{{ profile.age }}</span>
            <span v-if="profile.age && profile.occupation"> • </span>
            <span v-if="profile.occupation">{{ profile.occupation }}</span>
            <br v-if="profile.location && (profile.age || profile.occupation)"/>
            <span v-if="profile.location">{{ profile.location }}</span>
          </p>
          
          <div v-if="profile.education" class="mb-6">
            <h3 class="text-sm font-bold text-gray-900 mb-2">Educação</h3>
            <p class="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{{ profile.education }}</p>
          </div>
          
          <div v-if="profile.civilStatus" class="mb-6">
            <h3 class="text-sm font-bold text-gray-900 mb-2">Estado Civil</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ profile.civilStatus }}</p>
          </div>
        </div>

        <!-- Right section - Professional info -->
        <div class="flex-1 flex flex-col">
          <div v-if="profile.professionalContext" class="mb-6">
            <h3 class="text-sm font-medium italic text-gray-900 mb-2">Contexto Profissional</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ profile.professionalContext }}</p>
          </div>
          
          <div v-if="profile.skills && profile.skills.length > 0" class="mb-6">
            <h3 class="text-sm font-medium italic text-gray-900 mb-2">Competências Técnicas</h3>
            <div class="flex flex-wrap gap-2">
              <span 
                class="px-4 py-2 bg-gray-100 border border-gray-200 rounded-full text-sm text-gray-900" 
                v-for="skill in profile.skills" 
                :key="skill"
              >{{ skill }}</span>
            </div>
          </div>
          
          <div v-if="profile.aboutMe" class="mb-6">
            <h3 class="text-sm font-medium italic text-gray-900 mb-2">Sobre mim</h3>
            <p class="text-sm text-gray-600 leading-relaxed italic">{{ profile.aboutMe }}</p>
          </div>

          <!-- Empty profile message -->
          <div v-if="isProfileEmpty" class="mb-6 p-6 bg-gray-50 rounded-xl border border-gray-200 text-center">
            <p class="text-gray-500 text-sm">O seu perfil está vazio. Clique em "Editar" para adicionar informações.</p>
          </div>

          <div class="flex gap-4 mt-auto justify-end max-md:justify-center">
            <button class="px-8 py-3 rounded-full text-base font-medium cursor-pointer transition-all bg-[#C4A3A0] text-white border-none hover:bg-[#C9A9A6] hover:-translate-y-0.5" @click="openEditModal">Editar</button>
            <button class="px-8 py-3 rounded-full text-base font-medium cursor-pointer transition-all bg-gray-400 text-white border-none hover:bg-gray-500 hover:-translate-y-0.5" @click="goBack">Voltar</button>
          </div>
        </div>
      </div>
    </main>

    <!-- Edit Modal -->
    <div v-if="showEditModal" class="fixed inset-0 bg-black/50 flex justify-center items-center z-[1000] p-4" @click.self="closeEditModal">
      <div class="bg-white rounded-2xl p-8 max-w-[600px] w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-semibold text-gray-900">Editar Perfil</h2>
          <button class="bg-transparent border-none text-2xl cursor-pointer text-gray-400 hover:text-gray-900 transition-colors" @click="closeEditModal">&times;</button>
        </div>
        
        <form @submit.prevent="saveProfile" class="flex flex-col gap-4">
          <!-- Mensagem de erro no modal -->
          <transition name="fade">
            <div v-if="editError" class="bg-red-50 text-red-700 px-4 py-3 rounded-lg text-sm border border-red-200 flex items-start gap-3">
              <svg class="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <p class="font-medium">Erro na validação</p>
                <p class="text-red-600">{{ editError }}</p>
              </div>
            </div>
          </transition>

          <div class="flex gap-4 max-md:flex-col">
            <div class="flex-1 flex flex-col gap-2">
              <label for="name" class="text-sm font-medium text-gray-900">Nome <span class="text-red-500">*</span></label>
              <div class="relative">
                <input 
                  type="text" 
                  id="name" 
                  v-model="editForm.name" 
                  @blur="validateEditName"
                  @input="clearEditError('name')"
                  :class="[
                    'w-full px-4 py-3 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2',
                    editFieldErrors.name ? 'border-red-400 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-[#C9A9A6] focus:ring-[#FF5A5F]/10'
                  ]"
                />
                <span v-if="editFieldErrors.name" class="absolute right-3 top-1/2 -translate-y-1/2 text-red-500">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
              </div>
              <p v-if="editFieldErrors.name" class="text-red-500 text-xs">{{ editFieldErrors.name }}</p>
            </div>
            <div class="w-[100px] flex flex-col gap-2 max-md:flex-1">
              <label for="age" class="text-sm font-medium text-gray-900">Idade</label>
              <input 
                type="number" 
                id="age" 
                v-model="editForm.age" 
                min="18" 
                max="120" 
                @blur="validateEditAge"
                :class="[
                  'px-4 py-3 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2',
                  editFieldErrors.age ? 'border-red-400 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-[#C9A9A6] focus:ring-[#FF5A5F]/10'
                ]"
              />
              <p v-if="editFieldErrors.age" class="text-red-500 text-xs">{{ editFieldErrors.age }}</p>
            </div>
          </div>

          <div class="flex gap-4 max-md:flex-col">
            <div class="flex-1 flex flex-col gap-2">
              <label for="occupation" class="text-sm font-medium text-gray-900">Ocupação</label>
              <input type="text" id="occupation" v-model="editForm.occupation" placeholder="Ex: Investigador de Pós-Doutoramento" class="px-4 py-3 border border-gray-200 rounded-xl text-sm transition-all focus:outline-none focus:border-[#C9A9A6] focus:ring-2 focus:ring-[#FF5A5F]/10" />
            </div>
            <div class="flex-1 flex flex-col gap-2">
              <label for="location" class="text-sm font-medium text-gray-900">Localização</label>
              <input type="text" id="location" v-model="editForm.location" placeholder="Ex: Porto, Portugal" class="px-4 py-3 border border-gray-200 rounded-xl text-sm transition-all focus:outline-none focus:border-[#C9A9A6] focus:ring-2 focus:ring-[#FF5A5F]/10" />
            </div>
          </div>

          <div class="flex flex-col gap-2">
            <label for="education" class="text-sm font-medium text-gray-900">Educação</label>
            <textarea id="education" v-model="editForm.education" rows="2" placeholder="Ex: Doutoramento em..." class="px-4 py-3 border border-gray-200 rounded-xl text-sm resize-y transition-all focus:outline-none focus:border-[#C9A9A6] focus:ring-2 focus:ring-[#FF5A5F]/10"></textarea>
          </div>

          <div class="flex flex-col gap-2">
            <label for="civilStatus" class="text-sm font-medium text-gray-900">Estado Civil</label>
            <select id="civilStatus" v-model="editForm.civilStatus" class="px-4 py-3 border border-gray-200 rounded-xl text-sm transition-all focus:outline-none focus:border-[#C9A9A6] focus:ring-2 focus:ring-[#FF5A5F]/10">
              <option value="Solteiro">Solteiro</option>
              <option value="Casado">Casado</option>
              <option value="Divorciado">Divorciado</option>
              <option value="Viúvo">Viúvo</option>
              <option value="União de Facto">União de Facto</option>
            </select>
          </div>

          <div class="flex flex-col gap-2">
            <label for="professionalContext" class="text-sm font-medium text-gray-900">Contexto Profissional</label>
            <textarea id="professionalContext" v-model="editForm.professionalContext" rows="2" placeholder="Descreva o seu contexto profissional..." class="px-4 py-3 border border-gray-200 rounded-xl text-sm resize-y transition-all focus:outline-none focus:border-[#C9A9A6] focus:ring-2 focus:ring-[#FF5A5F]/10"></textarea>
          </div>

          <div class="flex flex-col gap-2">
            <label class="text-sm font-medium text-gray-900">Competências Técnicas</label>
            <div class="flex flex-col gap-3">
              <div class="flex flex-wrap gap-2">
                <span 
                  v-for="(skill, index) in editForm.skills" 
                  :key="index" 
                  class="px-4 py-2 bg-gray-100 border border-gray-200 rounded-full text-sm text-gray-900 flex items-center gap-2 pr-2"
                >
                  {{ skill }}
                  <button type="button" class="bg-transparent border-none text-base cursor-pointer text-gray-400 p-0 leading-none hover:text-red-600 transition-colors" @click="removeSkill(index)">&times;</button>
                </span>
              </div>
              <div class="flex gap-2">
                <input 
                  type="text" 
                  v-model="newSkill" 
                  placeholder="Adicionar competência..."
                  @keydown.enter.prevent="addSkill"
                  class="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-sm transition-all focus:outline-none focus:border-[#C9A9A6] focus:ring-2 focus:ring-[#FF5A5F]/10"
                />
                <button type="button" class="bg-[#C9A9A6] text-white border-none rounded-xl px-4 text-xl cursor-pointer hover:bg-[#C4A3A0] transition-colors" @click="addSkill">+</button>
              </div>
            </div>
          </div>

          <div class="flex flex-col gap-2">
            <label for="aboutMe" class="text-sm font-medium text-gray-900">Sobre mim</label>
            <textarea id="aboutMe" v-model="editForm.aboutMe" rows="2" placeholder="Escreva algo sobre si..." class="px-4 py-3 border border-gray-200 rounded-xl text-sm resize-y transition-all focus:outline-none focus:border-[#C9A9A6] focus:ring-2 focus:ring-[#FF5A5F]/10"></textarea>
          </div>

          <div class="flex justify-end gap-4 mt-4 pt-4 border-t border-gray-200">
            <button type="button" class="px-8 py-3 rounded-full text-base font-medium cursor-pointer transition-all bg-gray-100 text-gray-600 border border-gray-200 hover:bg-gray-200" @click="confirmCloseEditModal">Cancelar</button>
            <button type="submit" class="px-8 py-3 rounded-full text-base font-medium cursor-pointer transition-all bg-[#C9A9A6] text-white border-none hover:bg-[#C4A3A0] hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed" :disabled="saving">
              {{ saving ? 'A guardar...' : 'Guardar' }}
            </button>
          </div>
        </form>

        <!-- Mensagem de sucesso -->
        <transition name="fade">
          <div v-if="saveSuccess" class="mt-4 bg-green-50 text-green-700 px-4 py-3 rounded-lg text-sm border border-green-200 flex items-center gap-2">
            <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Perfil atualizado com sucesso!</span>
          </div>
        </transition>
      </div>
    </div>

    <!-- Toast de confirmação de upload de imagem -->
    <transition name="toast">
      <div v-if="showImageToast" class="fixed bottom-5 right-5 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-3 z-[1001]">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span>Imagem de perfil atualizada!</span>
      </div>
    </transition>

    <!-- Toast de erro -->
    <transition name="toast">
      <div v-if="showErrorToast" class="fixed bottom-5 right-5 bg-red-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-3 z-[1001]">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <span>{{ errorToastMessage }}</span>
      </div>
    </transition>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth.js';

export default {
  name: 'ProfilePage',
  
  /**
   * Setup para inicializar a store uma única vez
   */
  setup() {
    const authStore = useAuthStore();
    return { authStore };
  },
  
  data() {
    return {
      defaultAvatar: '/default-avatar.svg',
      showEditModal: false,
      saving: false,
      newSkill: '',
      profile: {
        name: '',
        age: null,
        occupation: '',
        location: '',
        education: '',
        civilStatus: '',
        professionalContext: '',
        skills: [],
        aboutMe: '',
        avatar: ''
      },
      editForm: {},
      editError: '',
      editFieldErrors: {
        name: '',
        age: ''
      },
      saveSuccess: false,
      showImageToast: false,
      showErrorToast: false,
      errorToastMessage: '',
      hasUnsavedChanges: false
    }
  },
  computed: {
    user() {
      return this.authStore.currentUser;
    },
    session() {
      return this.authStore.session;
    },
    isProfileEmpty() {
      return !this.profile.professionalContext && 
             !this.profile.aboutMe && 
             (!this.profile.skills || this.profile.skills.length === 0);
    }
  },
  mounted() {
    this.loadUserData();
  },
  methods: {
    loadUserData() {
      if (!this.user) {
        this.$router.push('/login');
        return;
      }
      
      // Carregar perfil completo usando a store
      const fullProfile = this.authStore.fullProfile;
      if (fullProfile) {
        // Mapear campos do db.json para campos do frontend
        // db.json usa: technicalSkills, familySituation, bio, quote, needs
        // frontend usa: skills, civilStatus, aboutMe
        this.profile = {
          name: fullProfile.name || '',
          age: fullProfile.age || null,
          occupation: fullProfile.occupation || '',
          location: fullProfile.location || '',
          education: fullProfile.education || '',
          civilStatus: fullProfile.familySituation || fullProfile.civilStatus || '',
          professionalContext: fullProfile.professionalContext || '',
          skills: fullProfile.technicalSkills || fullProfile.skills || [],
          aboutMe: fullProfile.bio || fullProfile.aboutMe || '',
          avatar: fullProfile.avatar || '',
          quote: fullProfile.quote || '',
          needs: fullProfile.needs || []
        };
      }
    },
    validateEditName() {
      if (!this.editForm.name || !this.editForm.name.trim()) {
        this.editFieldErrors.name = 'O nome é obrigatório';
        return false;
      }
      if (this.editForm.name.trim().length < 2) {
        this.editFieldErrors.name = 'O nome deve ter pelo menos 2 caracteres';
        return false;
      }
      this.editFieldErrors.name = '';
      return true;
    },
    validateEditAge() {
      if (this.editForm.age) {
        if (this.editForm.age < 18) {
          this.editFieldErrors.age = 'Idade mínima: 18 anos';
          return false;
        }
        if (this.editForm.age > 120) {
          this.editFieldErrors.age = 'Idade máxima: 120 anos';
          return false;
        }
      }
      this.editFieldErrors.age = '';
      return true;
    },
    clearEditError(field) {
      this.editFieldErrors[field] = '';
      this.editError = '';
      this.hasUnsavedChanges = true;
    },
    openEditModal() {
      // Clonar o perfil atual para edição
      this.editForm = {
        name: this.profile.name,
        age: this.profile.age,
        occupation: this.profile.occupation,
        location: this.profile.location,
        education: this.profile.education,
        civilStatus: this.profile.civilStatus,
        professionalContext: this.profile.professionalContext,
        skills: [...this.profile.skills],
        aboutMe: this.profile.aboutMe
      };
      this.newSkill = '';
      this.editError = '';
      this.editFieldErrors = { name: '', age: '' };
      this.hasUnsavedChanges = false;
      this.saveSuccess = false;
      this.showEditModal = true;
    },
    closeEditModal() {
      this.showEditModal = false;
      this.hasUnsavedChanges = false;
    },
    confirmCloseEditModal() {
      if (this.hasUnsavedChanges) {
        if (confirm('Tem alterações não guardadas. Tem a certeza que deseja sair sem guardar?')) {
          this.closeEditModal();
        }
      } else {
        this.closeEditModal();
      }
    },
    addSkill() {
      const skill = this.newSkill.trim();
      if (skill && !this.editForm.skills.includes(skill)) {
        this.editForm.skills.push(skill);
        this.newSkill = '';
        this.hasUnsavedChanges = true;
      } else if (this.editForm.skills.includes(skill)) {
        this.editError = 'Esta competência já foi adicionada';
        setTimeout(() => { this.editError = ''; }, 3000);
      }
    },
    removeSkill(index) {
      this.editForm.skills.splice(index, 1);
      this.hasUnsavedChanges = true;
    },
    async saveProfile() {
      this.editError = '';
      
      // Validar campos obrigatórios
      const isNameValid = this.validateEditName();
      const isAgeValid = this.validateEditAge();
      
      if (!isNameValid || !isAgeValid) {
        this.editError = 'Por favor corrija os erros indicados antes de guardar.';
        return;
      }
      
      this.saving = true;
      
      try {
        // Verificar se temos utilizador válido
        const currentUser = this.authStore.currentUser;
        console.log('[ProfilePage] Current user:', currentUser);
        
        if (!currentUser) {
          this.editError = 'Utilizador não autenticado. Por favor faça login novamente.';
          this.saving = false;
          return;
        }
        
        // Mapear campos do frontend para o formato do db.json
        // frontend usa: skills, civilStatus, aboutMe
        // db.json usa: technicalSkills, familySituation, bio
        const updatedProfile = {
          ...this.profile,
          name: this.editForm.name,
          age: this.editForm.age,
          occupation: this.editForm.occupation,
          location: this.editForm.location,
          education: this.editForm.education,
          // Guardar nos dois formatos para compatibilidade
          civilStatus: this.editForm.civilStatus,
          familySituation: this.editForm.civilStatus,
          professionalContext: this.editForm.professionalContext,
          skills: [...this.editForm.skills],
          technicalSkills: [...this.editForm.skills],
          aboutMe: this.editForm.aboutMe,
          bio: this.editForm.aboutMe
        };
        
        console.log('[ProfilePage] Saving profile:', updatedProfile);
        
        // Usar a store para guardar o perfil na API (db.json)
        const saveResult = await this.authStore.saveProfile(updatedProfile);
        console.log('[ProfilePage] saveProfile result:', saveResult);
        
        if (!saveResult) {
          this.editError = 'Falha ao guardar perfil. Tente novamente.';
          this.saving = false;
          return;
        }
        
        // Atualizar perfil local apenas após sucesso
        this.profile = updatedProfile;
        
        // Breve delay para feedback visual
        await new Promise(resolve => setTimeout(resolve, 300));
        
        this.saveSuccess = true;
        this.hasUnsavedChanges = false;
        
        setTimeout(() => {
          this.closeEditModal();
          this.saveSuccess = false;
        }, 1000);
      } catch (error) {
        console.error('[ProfilePage] Erro inesperado ao guardar perfil:', error);
        console.error('[ProfilePage] Stack:', error.stack);
        console.error('[ProfilePage] authStore:', this.authStore);
        this.editError = `Erro inesperado: ${error.message || 'Tente novamente.'}`;
      } finally {
        this.saving = false;
      }
    },
    handleLogout() {
      if (confirm('Tem a certeza que deseja terminar a sessão?')) {
        this.authStore.logout();
        this.$router.push('/');
      }
    },
    goBack() {
      this.$router.push('/home');
    },
    triggerFileUpload() {
      this.$refs.fileInput.click();
    },
    showToast(type, message) {
      if (type === 'image') {
        this.showImageToast = true;
        setTimeout(() => { this.showImageToast = false; }, 3000);
      } else if (type === 'error') {
        this.errorToastMessage = message;
        this.showErrorToast = true;
        setTimeout(() => { this.showErrorToast = false; }, 4000);
      }
    },
    
    /**
     * Comprime e redimensiona uma imagem para reduzir o tamanho do base64
     * @param {string} base64 - Imagem em base64
     * @param {number} maxWidth - Largura máxima
     * @param {number} quality - Qualidade JPEG (0-1)
     * @returns {Promise<string>} Imagem comprimida em base64
     */
    compressImage(base64, maxWidth = 200, quality = 0.7) {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          
          // Redimensionar mantendo proporção
          if (width > maxWidth) {
            height = Math.round(height * (maxWidth / width));
            width = maxWidth;
          }
          
          canvas.width = width;
          canvas.height = height;
          
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          
          // Converter para JPEG com compressão
          const compressed = canvas.toDataURL('image/jpeg', quality);
          resolve(compressed);
        };
        img.onerror = reject;
        img.src = base64;
      });
    },
    
    handleFileUpload(event) {
      const file = event.target.files[0];
      if (file) {
        // Validar tipo de ficheiro
        if (!file.type.startsWith('image/')) {
          this.showToast('error', 'Por favor, selecione um ficheiro de imagem (JPG, PNG, GIF).');
          return;
        }
        
        // Validar tamanho (máx 5MB)
        if (file.size > 5 * 1024 * 1024) {
          this.showToast('error', 'A imagem é demasiado grande. Tamanho máximo: 5MB');
          return;
        }
        
        // Converter para base64, comprimir e guardar
        const reader = new FileReader();
        reader.onload = async (e) => {
          try {
            // Comprimir a imagem para reduzir tamanho
            const compressedAvatar = await this.compressImage(e.target.result, 200, 0.7);
            this.profile.avatar = compressedAvatar;
            
            // Usar a store para guardar o perfil com o novo avatar na API (db.json)
            await this.authStore.saveProfile(this.profile);
            
            // Mostrar toast de sucesso
            this.showToast('image');
          } catch (error) {
            console.error('[ProfilePage] Erro ao comprimir imagem:', error);
            this.showToast('error', 'Erro ao processar a imagem. Tente novamente.');
          }
        };
        reader.onerror = () => {
          this.showToast('error', 'Erro ao processar a imagem. Tente novamente.');
        };
        reader.readAsDataURL(file);
      }
    }
  }
}
</script>

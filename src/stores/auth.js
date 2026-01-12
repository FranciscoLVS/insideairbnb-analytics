/**
 * @fileoverview Store Pinia para gestão de autenticação e perfil do utilizador.
 * 
 * Este store é responsável por:
 * - Gestão do estado de autenticação (login/logout)
 * - Persistência da sessão no localStorage
 * - Gestão do perfil completo do utilizador
 * - Validação de sessões expiradas
 * 
 * @module stores/auth
 * @author InsideAirbnb Analytics Team
 */

import { defineStore } from 'pinia'
import { login as apiLogin, register as apiRegister, updateUser as apiUpdateUser, getUserById } from '@/services/api.js'

// ============================================================================
// CONSTANTES DE ARMAZENAMENTO
// ============================================================================

/** Chave para armazenar dados do utilizador autenticado */
const AUTH_KEY = 'auth_user'

/** Chave para armazenar dados da sessão ativa */
const SESSION_KEY = 'auth_session'

/** Duração da sessão em milissegundos (24 horas) */
const SESSION_DURATION = 24 * 60 * 60 * 1000

// ============================================================================
// DEFINIÇÃO DO STORE
// ============================================================================

/**
 * Store Pinia para autenticação de utilizadores.
 * 
 * Gere todo o ciclo de vida da autenticação, incluindo:
 * - Login e registo de utilizadores
 * - Persistência de sessão entre recarregamentos
 * - Gestão de perfil do utilizador
 * 
 * @example
 * ```javascript
 * import { useAuthStore } from '@/stores/auth.js'
 * 
 * const authStore = useAuthStore()
 * 
 * // Fazer login
 * const result = await authStore.login('admin', 'admin123')
 * if (result.success) {
 *   console.log('Login bem sucedido!')
 * }
 * 
 * // Verificar autenticação
 * if (authStore.isAuthenticated) {
 *   console.log('Utilizador:', authStore.currentUser.name)
 * }
 * ```
 */
export const useAuthStore = defineStore('auth', {
    // ========================================================================
    // ESTADO INICIAL
    // ========================================================================
    
    /**
     * Define o estado inicial do store
     * @returns {Object} Estado inicial com user, session e profile
     */
    state: () => ({
        /** 
         * Dados básicos do utilizador autenticado
         * @type {Object|null}
         */
        user: null,
        
        /** 
         * Dados da sessão atual (inclui timestamps de login/expiração)
         * @type {Object|null}
         */
        session: null,
        
        /** 
         * Dados adicionais do perfil do utilizador
         * @type {Object|null}
         */
        profile: null
    }),

    // ========================================================================
    // GETTERS (Propriedades Computadas)
    // ========================================================================
    
    getters: {
        /**
         * Verifica se o utilizador está autenticado com sessão válida
         * @param {Object} state - Estado atual do store
         * @returns {boolean} True se autenticado e sessão não expirada
         */
        isAuthenticated: (state) => {
            if (!state.session || !state.user) return false
            // Verificar se a sessão expirou
            if (state.session.expiresAt && new Date(state.session.expiresAt) < new Date()) {
                return false
            }
            return true
        },
        
        /**
         * Obtém os dados do utilizador atual
         * @param {Object} state - Estado atual do store
         * @returns {Object|null} Dados do utilizador ou null
         */
        currentUser: (state) => state.user,
        
        /**
         * Obtém o perfil completo (dados básicos + perfil adicional)
         * @param {Object} state - Estado atual do store
         * @returns {Object|null} Perfil completo ou null
         */
        fullProfile: (state) => {
            if (!state.user) return null
            return { ...state.user, ...state.profile }
        },
        
        /**
         * Obtém o email do utilizador
         * @param {Object} state - Estado atual do store
         * @returns {string} Email ou string vazia
         */
        userEmail: (state) => state.user?.email || ''
    },

    // ========================================================================
    // ACTIONS (Métodos)
    // ========================================================================
    
    actions: {
        /**
         * Inicializa o store a partir do localStorage.
         * Restaura sessão persistida se ainda for válida.
         * Deve ser chamado no mounted do componente App.
         * 
         * @returns {void}
         */
        initFromStorage() {
            try {
                const sessionData = localStorage.getItem(SESSION_KEY)
                if (sessionData) {
                    const session = JSON.parse(sessionData)
                    // Verificar se a sessão não expirou
                    if (session.expiresAt && new Date(session.expiresAt) > new Date()) {
                        this.session = session
                        this.user = session.user
                        // Carregar perfil adicional
                        this.loadProfile()
                    } else {
                        // Limpar sessão expirada
                        this.clearSession()
                    }
                }
            } catch (error) {
                console.error('[AuthStore] Erro ao restaurar sessão:', error)
                this.clearSession()
            }
        },

        /**
         * Carrega dados completos do perfil do utilizador da API (db.json).
         * Os dados são carregados do servidor para garantir consistência.
         * 
         * @returns {Promise<void>}
         */
        async loadProfile() {
            if (!this.user) return
            try {
                // Carregar dados completos do utilizador da API
                const fullUser = await getUserById(this.user.id)
                if (fullUser) {
                    // Extrair dados de perfil (excluindo password)
                    const { password: _, ...profileData } = fullUser
                    this.profile = profileData
                    // Atualizar também o user com os dados mais recentes
                    this.user = profileData
                    // Atualizar sessão com dados atualizados
                    if (this.session) {
                        this.session.user = profileData
                        localStorage.setItem(SESSION_KEY, JSON.stringify(this.session))
                    }
                }
            } catch (error) {
                console.error('[AuthStore] Erro ao carregar perfil da API:', error)
            }
        },

        /**
         * Realiza o login do utilizador.
         * 
         * @param {string} username - Username ou email do utilizador
         * @param {string} password - Password do utilizador
         * @returns {Promise<Object>} Resultado com success e user ou message
         * 
         * @example
         * const result = await authStore.login('admin', 'admin123')
         * if (result.success) {
         *   router.push('/home')
         * }
         */
        async login(username, password) {
            try {
                // Validação de entrada
                if (!username || !password) {
                    return { success: false, message: 'Username e password são obrigatórios' }
                }

                // Chamar API de login
                const result = await apiLogin(username, password)

                if (result.success) {
                    // Criar sessão com expiração
                    const session = {
                        user: result.user,
                        loginAt: new Date().toISOString(),
                        expiresAt: new Date(Date.now() + SESSION_DURATION).toISOString()
                    }

                    // Atualizar estado do store
                    this.session = session
                    this.user = result.user

                    // Persistir no localStorage
                    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
                    localStorage.setItem(AUTH_KEY, JSON.stringify(result.user))

                    // Carregar perfil adicional se existir
                    this.loadProfile()

                    return { success: true, user: result.user }
                }

                return { success: false, message: result.message || 'Credenciais inválidas' }
            } catch (error) {
                console.error('[AuthStore] Erro no login:', error)
                return { 
                    success: false, 
                    message: 'Erro ao conectar ao servidor. Verifique se o json-server está a correr.' 
                }
            }
        },

        /**
         * Regista um novo utilizador.
         * Após registo bem sucedido, faz login automático.
         * 
         * @param {Object} userData - Dados do novo utilizador
         * @param {string} userData.name - Nome completo
         * @param {string} userData.email - Email
         * @param {string} userData.password - Password (mínimo 6 caracteres)
         * @param {string} [userData.username] - Username (opcional, deriva do email)
         * @returns {Promise<Object>} Resultado com success e user ou message
         */
        async register(userData) {
            try {
                // Validações de entrada
                if (!userData.name || !userData.email || !userData.password) {
                    return { success: false, message: 'Todos os campos são obrigatórios' }
                }

                if (userData.password.length < 6) {
                    return { success: false, message: 'A password deve ter pelo menos 6 caracteres' }
                }

                // Validar formato de email
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
                if (!emailRegex.test(userData.email)) {
                    return { success: false, message: 'Email inválido' }
                }

                // Gerar username a partir do email se não fornecido
                const username = userData.username || userData.email.split('@')[0]

                const registrationData = {
                    username: username,
                    email: userData.email,
                    password: userData.password,
                    name: userData.name,
                    avatar: null
                }

                // Chamar API de registo
                const result = await apiRegister(registrationData)

                if (result.success) {
                    // Fazer login automático após registo
                    return await this.login(userData.email, userData.password)
                }

                return { success: false, message: result.message || 'Erro ao criar conta' }
            } catch (error) {
                console.error('[AuthStore] Erro no registo:', error)
                return { 
                    success: false, 
                    message: 'Erro ao conectar ao servidor. Verifique se o json-server está a correr.' 
                }
            }
        },

        /**
         * Termina a sessão do utilizador.
         * Remove todos os dados de autenticação do localStorage.
         * 
         * @returns {void}
         */
        logout() {
            this.user = null
            this.session = null
            this.profile = null

            localStorage.removeItem(SESSION_KEY)
            localStorage.removeItem(AUTH_KEY)
            localStorage.removeItem('user')
        },

        /**
         * Limpa a sessão atual sem remover perfis guardados.
         * Útil quando a sessão expira.
         * 
         * @returns {void}
         */
        clearSession() {
            this.user = null
            this.session = null
            this.profile = null

            localStorage.removeItem(SESSION_KEY)
            localStorage.removeItem(AUTH_KEY)
            localStorage.removeItem('user')
        },

        /**
         * Atualiza dados básicos do utilizador.
         * 
         * @param {Object} updates - Campos a atualizar
         * @returns {boolean} True se atualização foi bem sucedida
         */
        updateUser(updates) {
            if (!this.user) return false

            // Não guardar avatar grande no user
            const safeUpdates = { ...updates }
            if (safeUpdates.avatar && safeUpdates.avatar.length > 50000) {
                // Avatar muito grande, não guardar na sessão
                delete safeUpdates.avatar
            }

            this.user = { ...this.user, ...safeUpdates }

            // Atualizar sessão persistida
            try {
                if (this.session) {
                    this.session.user = this.user
                    localStorage.setItem(SESSION_KEY, JSON.stringify(this.session))
                }
                localStorage.setItem(AUTH_KEY, JSON.stringify(this.user))
            } catch (e) {
                console.warn('[AuthStore] Erro ao persistir user (quota?):', e.message)
                // Continuar mesmo se falhar a persistência
            }

            return true
        },

        /**
         * Guarda o perfil completo do utilizador.
         * Os dados são persistidos no db.json através da API.
         * 
         * @param {Object} profileData - Dados do perfil a guardar
         * @param {string} [profileData.name] - Nome completo
         * @param {string} [profileData.age] - Idade
         * @param {string} [profileData.occupation] - Ocupação profissional
         * @param {string} [profileData.location] - Localização
         * @param {string} [profileData.education] - Formação académica
         * @param {string} [profileData.familySituation] - Situação familiar
         * @param {string} [profileData.professionalContext] - Contexto profissional
         * @param {Array<string>} [profileData.technicalSkills] - Lista de competências técnicas
         * @param {Array<string>} [profileData.needs] - Necessidades
         * @param {string} [profileData.quote] - Citação
         * @param {string} [profileData.bio] - Biografia/descrição pessoal
         * @param {string} [profileData.avatar] - URL ou base64 do avatar
         * @returns {Promise<boolean>} True se guardado com sucesso
         */
        async saveProfile(profileData) {
            if (!this.user) return false

            try {
                // Guardar na API (db.json)
                const result = await apiUpdateUser(this.user.id, profileData)
                
                if (result.success) {
                    // Atualizar estado local
                    this.profile = { ...this.profile, ...profileData }
                    this.user = { ...this.user, ...profileData }
                    
                    // Atualizar sessão persistida (apenas para manter a sessão ativa)
                    if (this.session) {
                        this.session.user = this.user
                        localStorage.setItem(SESSION_KEY, JSON.stringify(this.session))
                    }
                    
                    console.log('[AuthStore] Perfil guardado com sucesso na API')
                    return true
                } else {
                    console.error('[AuthStore] Erro ao guardar perfil na API:', result.message)
                    return false
                }
            } catch (error) {
                console.error('[AuthStore] Erro ao guardar perfil:', error)
                return false
            }
        },

        /**
         * Atualiza campos específicos do utilizador na API.
         * 
         * @param {Object} updates - Campos a atualizar
         * @returns {Promise<boolean>} True se atualização foi bem sucedida
         */
        async updateUserInAPI(updates) {
            if (!this.user) return false

            try {
                const result = await apiUpdateUser(this.user.id, updates)
                
                if (result.success) {
                    this.user = { ...this.user, ...updates }
                    this.profile = { ...this.profile, ...updates }
                    
                    if (this.session) {
                        this.session.user = this.user
                        localStorage.setItem(SESSION_KEY, JSON.stringify(this.session))
                    }
                    
                    return true
                }
                return false
            } catch (error) {
                console.error('[AuthStore] Erro ao atualizar utilizador na API:', error)
                return false
            }
        }
    }
})

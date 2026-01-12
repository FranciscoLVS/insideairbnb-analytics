import { defineStore } from 'pinia'
import { login as apiLogin, register as apiRegister } from '@/services/api.js'

const AUTH_KEY = 'auth_user'
const SESSION_KEY = 'auth_session'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null,
        session: null,
        profile: null
    }),

    getters: {
        isAuthenticated: (state) => {
            if (!state.session || !state.user) return false
            // Verificar se a sessão expirou
            if (state.session.expiresAt && new Date(state.session.expiresAt) < new Date()) {
                return false
            }
            return true
        },
        currentUser: (state) => state.user,
        fullProfile: (state) => {
            if (!state.user) return null
            return { ...state.user, ...state.profile }
        },
        userEmail: (state) => state.user?.email || ''
    },

    actions: {
        // Inicializar estado a partir do localStorage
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
                console.error('Erro ao restaurar sessão:', error)
                this.clearSession()
            }
        },

        // Carregar perfil adicional do localStorage
        loadProfile() {
            if (!this.user) return
            try {
                const profileKey = `userProfile_${this.user.id}`
                const savedProfile = localStorage.getItem(profileKey)
                if (savedProfile) {
                    this.profile = JSON.parse(savedProfile)
                }
            } catch (error) {
                console.error('Erro ao carregar perfil:', error)
            }
        },

        // Login
        async login(username, password) {
            try {
                if (!username || !password) {
                    return { success: false, message: 'Username e password são obrigatórios' }
                }

                const result = await apiLogin(username, password)

                if (result.success) {
                    // Criar sessão
                    const session = {
                        user: result.user,
                        loginAt: new Date().toISOString(),
                        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
                    }

                    // Atualizar estado
                    this.session = session
                    this.user = result.user

                    // Persistir no localStorage
                    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
                    localStorage.setItem(AUTH_KEY, JSON.stringify(result.user))

                    // Carregar perfil adicional
                    this.loadProfile()

                    return { success: true, user: result.user }
                }

                return { success: false, message: result.message || 'Credenciais inválidas' }
            } catch (error) {
                console.error('Erro no login:', error)
                return { success: false, message: 'Erro ao conectar ao servidor. Verifique se o json-server está a correr.' }
            }
        },

        // Registro
        async register(userData) {
            try {
                if (!userData.name || !userData.email || !userData.password) {
                    return { success: false, message: 'Todos os campos são obrigatórios' }
                }

                if (userData.password.length < 6) {
                    return { success: false, message: 'A password deve ter pelo menos 6 caracteres' }
                }

                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
                if (!emailRegex.test(userData.email)) {
                    return { success: false, message: 'Email inválido' }
                }

                const username = userData.username || userData.email.split('@')[0]

                const registrationData = {
                    username: username,
                    email: userData.email,
                    password: userData.password,
                    name: userData.name,
                    avatar: null
                }

                const result = await apiRegister(registrationData)

                if (result.success) {
                    // Fazer login automático após registo
                    return await this.login(userData.email, userData.password)
                }

                return { success: false, message: result.message || 'Erro ao criar conta' }
            } catch (error) {
                console.error('Erro no registo:', error)
                return { success: false, message: 'Erro ao conectar ao servidor. Verifique se o json-server está a correr.' }
            }
        },

        // Logout
        logout() {
            this.user = null
            this.session = null
            this.profile = null

            localStorage.removeItem(SESSION_KEY)
            localStorage.removeItem(AUTH_KEY)
            localStorage.removeItem('user')
        },

        // Limpar sessão (sem limpar perfis guardados)
        clearSession() {
            this.user = null
            this.session = null
            this.profile = null

            localStorage.removeItem(SESSION_KEY)
            localStorage.removeItem(AUTH_KEY)
            localStorage.removeItem('user')
        },

        // Atualizar dados do utilizador
        updateUser(updates) {
            if (!this.user) return false

            this.user = { ...this.user, ...updates }

            // Atualizar sessão
            if (this.session) {
                this.session.user = this.user
                localStorage.setItem(SESSION_KEY, JSON.stringify(this.session))
            }

            localStorage.setItem(AUTH_KEY, JSON.stringify(this.user))

            return true
        },

        // Guardar perfil completo
        saveProfile(profileData) {
            if (!this.user) return false

            this.profile = profileData

            // Guardar perfil no localStorage
            const profileKey = `userProfile_${this.user.id}`
            localStorage.setItem(profileKey, JSON.stringify(profileData))

            // Atualizar dados básicos do utilizador (nome e avatar)
            if (profileData.name || profileData.avatar) {
                this.updateUser({
                    name: profileData.name || this.user.name,
                    avatar: profileData.avatar || this.user.avatar
                })
            }

            return true
        }
    }
})

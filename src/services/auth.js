/**
 * Serviço de Autenticação
 * 
 * Gere o estado de autenticação do utilizador, incluindo login, logout,
 * registo e verificação de sessão.
 */

import { login as apiLogin, register as apiRegister, getUsers } from './api.js';

const AUTH_KEY = 'auth_user';
const SESSION_KEY = 'auth_session';

/**
 * Verifica se o utilizador está autenticado
 */
export function isAuthenticated() {
    const session = getSession();
    return session !== null && session.user !== null;
}

/**
 * Obtém a sessão atual
 */
export function getSession() {
    try {
        const sessionData = localStorage.getItem(SESSION_KEY);
        if (!sessionData) return null;

        const session = JSON.parse(sessionData);

        // Verificar se a sessão expirou (24 horas)
        if (session.expiresAt && new Date(session.expiresAt) < new Date()) {
            logout();
            return null;
        }

        return session;
    } catch (error) {
        console.error('Erro ao obter sessão:', error);
        return null;
    }
}

/**
 * Obtém o utilizador atual
 */
export function getCurrentUser() {
    const session = getSession();
    return session?.user || null;
}

/**
 * Realiza o login do utilizador
 * @param {string} username - Username ou email
 * @param {string} password - Password
 * @returns {Promise<{success: boolean, user?: object, message?: string}>}
 */
export async function login(username, password) {
    try {
        // Validação básica
        if (!username || !password) {
            return { success: false, message: 'Username e password são obrigatórios' };
        }

        // Chamar API de login
        const result = await apiLogin(username, password);

        if (result.success) {
            // Criar sessão
            const session = {
                user: result.user,
                loginAt: new Date().toISOString(),
                expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 horas
            };

            localStorage.setItem(SESSION_KEY, JSON.stringify(session));

            // Também guardar user para compatibilidade com código existente
            localStorage.setItem(AUTH_KEY, JSON.stringify(result.user));
            localStorage.setItem('user', JSON.stringify(result.user));

            return { success: true, user: result.user };
        }

        return { success: false, message: result.message || 'Credenciais inválidas' };
    } catch (error) {
        console.error('Erro no login:', error);
        return { success: false, message: 'Erro ao conectar ao servidor. Verifique se o json-server está a correr.' };
    }
}

/**
 * Realiza o registo de um novo utilizador
 * @param {object} userData - Dados do utilizador
 * @returns {Promise<{success: boolean, user?: object, message?: string}>}
 */
export async function register(userData) {
    try {
        // Validações
        if (!userData.name || !userData.email || !userData.password) {
            return { success: false, message: 'Todos os campos são obrigatórios' };
        }

        if (userData.password.length < 6) {
            return { success: false, message: 'A password deve ter pelo menos 6 caracteres' };
        }

        // Validar formato de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(userData.email)) {
            return { success: false, message: 'Email inválido' };
        }

        // Gerar username a partir do email se não fornecido
        const username = userData.username || userData.email.split('@')[0];

        // Avatar começa vazio - utilizador pode fazer upload depois
        const avatar = null;

        // Preparar dados para registo
        const registrationData = {
            username: username,
            email: userData.email,
            password: userData.password,
            name: userData.name,
            avatar: avatar
        };

        // Chamar API de registo
        const result = await apiRegister(registrationData);

        if (result.success) {
            // Fazer login automático após registo
            const loginResult = await login(userData.email, userData.password);
            return loginResult;
        }

        return { success: false, message: result.message || 'Erro ao criar conta' };
    } catch (error) {
        console.error('Erro no registo:', error);
        return { success: false, message: 'Erro ao conectar ao servidor. Verifique se o json-server está a correr.' };
    }
}

/**
 * Realiza o logout do utilizador
 */
export function logout() {
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem('user');
}

/**
 * Verifica se um username/email já existe
 * @param {string} usernameOrEmail - Username ou email a verificar
 * @returns {Promise<boolean>}
 */
export async function checkUserExists(usernameOrEmail) {
    try {
        const users = await getUsers();
        return users.some(u =>
            u.username === usernameOrEmail || u.email === usernameOrEmail
        );
    } catch (error) {
        console.error('Erro ao verificar utilizador:', error);
        return false;
    }
}

/**
 * Atualiza os dados do utilizador atual
 * @param {object} updates - Campos a atualizar
 */
export function updateCurrentUser(updates) {
    const session = getSession();
    if (!session) return false;

    const updatedUser = { ...session.user, ...updates };
    session.user = updatedUser;

    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    localStorage.setItem(AUTH_KEY, JSON.stringify(updatedUser));
    localStorage.setItem('user', JSON.stringify(updatedUser));

    // Disparar evento para notificar componentes
    window.dispatchEvent(new CustomEvent('user-updated', { detail: updatedUser }));

    return true;
}

/**
 * Obtém os dados completos do perfil do utilizador atual
 * Inclui dados da sessão + dados guardados no perfil local
 */
export function getFullUserProfile() {
    const user = getCurrentUser();
    if (!user) return null;

    // Carregar dados adicionais do perfil guardados localmente
    const profileKey = `userProfile_${user.id}`;
    const savedProfile = localStorage.getItem(profileKey);

    if (savedProfile) {
        const profileData = JSON.parse(savedProfile);
        return { ...user, ...profileData };
    }

    return user;
}

/**
 * Guarda os dados completos do perfil do utilizador
 * @param {object} profileData - Dados do perfil
 */
export function saveUserProfile(profileData) {
    const user = getCurrentUser();
    if (!user) return false;

    // Guardar perfil localmente
    const profileKey = `userProfile_${user.id}`;
    localStorage.setItem(profileKey, JSON.stringify(profileData));

    // Atualizar dados básicos na sessão (nome e avatar)
    if (profileData.name || profileData.avatar) {
        updateCurrentUser({
            name: profileData.name || user.name,
            avatar: profileData.avatar || user.avatar
        });
    }

    return true;
}

export default {
    isAuthenticated,
    getSession,
    getCurrentUser,
    login,
    register,
    logout,
    checkUserExists,
    updateCurrentUser,
    getFullUserProfile,
    saveUserProfile
};

/**
 * Serviço de Autenticação - API Layer
 * 
 * Comunicação com o json-server para autenticação.
 * O estado de autenticação é gerido pela store Pinia (stores/auth.js).
 * 
 * Este serviço é usado internamente pela auth store.
 */

import { login as apiLogin, register as apiRegister, getUsers } from './api.js';

/**
 * Realiza o login do utilizador via API
 * @param {string} username - Username ou email
 * @param {string} password - Password
 * @returns {Promise<{success: boolean, user?: object, message?: string}>}
 */
export async function loginAPI(username, password) {
    try {
        if (!username || !password) {
            return { success: false, message: 'Username e password são obrigatórios' };
        }

        const result = await apiLogin(username, password);
        return result;
    } catch (error) {
        console.error('Erro no login:', error);
        return { success: false, message: 'Erro ao conectar ao servidor. Verifique se o json-server está a correr.' };
    }
}

/**
 * Realiza o registo de um novo utilizador via API
 * @param {object} userData - Dados do utilizador
 * @returns {Promise<{success: boolean, user?: object, message?: string}>}
 */
export async function registerAPI(userData) {
    try {
        if (!userData.name || !userData.email || !userData.password) {
            return { success: false, message: 'Todos os campos são obrigatórios' };
        }

        if (userData.password.length < 6) {
            return { success: false, message: 'A password deve ter pelo menos 6 caracteres' };
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(userData.email)) {
            return { success: false, message: 'Email inválido' };
        }

        const username = userData.username || userData.email.split('@')[0];

        const registrationData = {
            username: username,
            email: userData.email,
            password: userData.password,
            name: userData.name,
            avatar: null
        };

        const result = await apiRegister(registrationData);

        if (result.success) {
            // Retornar dados para a store fazer o login
            return {
                success: true,
                user: result.user,
                credentials: { email: userData.email, password: userData.password }
            };
        }

        return { success: false, message: result.message || 'Erro ao criar conta' };
    } catch (error) {
        console.error('Erro no registo:', error);
        return { success: false, message: 'Erro ao conectar ao servidor. Verifique se o json-server está a correr.' };
    }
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

export default {
    loginAPI,
    registerAPI,
    checkUserExists
};

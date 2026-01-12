/**
 * Serviço de API para comunicar com o json-server
 * 
 * Este serviço fornece métodos para interagir com a REST API
 * criada pelo json-server a partir do ficheiro db.json
 */

const API_BASE_URL = 'http://localhost:3001';

/**
 * Função auxiliar para fazer requests HTTP
 */
async function fetchAPI(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;

    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const response = await fetch(url, { ...defaultOptions, ...options });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
}

// ==================== CITIES ====================

/**
 * Obter todas as cidades
 */
export async function getCities() {
    return fetchAPI('/cities');
}

/**
 * Obter uma cidade por ID
 */
export async function getCity(cityId) {
    return fetchAPI(`/cities/${cityId}`);
}

// ==================== LISTINGS ====================

/**
 * Obter todos os listings
 * @param {Object} params - Parâmetros de query (filtros, paginação, etc.)
 */
export async function getListings(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString ? `/listings?${queryString}` : '/listings';
    return fetchAPI(endpoint);
}

/**
 * Obter listings de uma cidade específica
 */
export async function getListingsByCity(cityId, params = {}) {
    return getListings({ city_id: cityId, ...params });
}

/**
 * Obter um listing por ID
 */
export async function getListing(listingId) {
    return fetchAPI(`/listings/${listingId}`);
}

/**
 * Pesquisar listings
 * @param {string} query - Texto a pesquisar
 */
export async function searchListings(query) {
    return fetchAPI(`/listings?q=${encodeURIComponent(query)}`);
}

/**
 * Obter listings por tipo de quarto
 */
export async function getListingsByRoomType(roomType, cityId = null) {
    const params = { room_type: roomType };
    if (cityId) params.city_id = cityId;
    return getListings(params);
}

/**
 * Obter listings paginados
 */
export async function getListingsPaginated(page = 1, limit = 20, cityId = null) {
    const params = { _page: page, _limit: limit };
    if (cityId) params.city_id = cityId;
    return getListings(params);
}

/**
 * Obter listings ordenados
 * @param {string} field - Campo para ordenar
 * @param {string} order - 'asc' ou 'desc'
 */
export async function getListingsSorted(field, order = 'asc', cityId = null) {
    const params = { _sort: field, _order: order };
    if (cityId) params.city_id = cityId;
    return getListings(params);
}

/**
 * Obter listings por faixa de preço
 */
export async function getListingsByPriceRange(minPrice, maxPrice, cityId = null) {
    const params = { price_gte: minPrice, price_lte: maxPrice };
    if (cityId) params.city_id = cityId;
    return getListings(params);
}

// ==================== REVIEWS ====================

/**
 * Obter reviews
 */
export async function getReviews(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString ? `/reviews?${queryString}` : '/reviews';
    return fetchAPI(endpoint);
}

/**
 * Obter reviews de um listing específico
 */
export async function getReviewsByListing(listingId) {
    return getReviews({ listing_id: listingId });
}

/**
 * Obter reviews de uma cidade
 */
export async function getReviewsByCity(cityId, params = {}) {
    return getReviews({ city_id: cityId, ...params });
}

// ==================== NEIGHBOURHOODS ====================

/**
 * Obter todos os neighbourhoods
 */
export async function getNeighbourhoods(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString ? `/neighbourhoods?${queryString}` : '/neighbourhoods';
    return fetchAPI(endpoint);
}

/**
 * Obter neighbourhoods de uma cidade
 */
export async function getNeighbourhoodsByCity(cityId) {
    return getNeighbourhoods({ city_id: cityId });
}

// ==================== STATS ====================

/**
 * Obter estatísticas de todas as cidades
 */
export async function getStats() {
    return fetchAPI('/stats');
}

/**
 * Obter estatísticas de uma cidade
 */
export async function getStatsByCity(cityId) {
    return fetchAPI(`/stats/${cityId}`);
}

// ==================== USERS ====================

/**
 * Obter todos os utilizadores
 */
export async function getUsers() {
    return fetchAPI('/users');
}

/**
 * Login (simples para mockup)
 */
export async function login(username, password) {
    const users = await getUsers();
    const user = users.find(u =>
        (u.username === username || u.email === username) && u.password === password
    );

    if (user) {
        // Remover password do objeto retornado
        const { password: _, ...userWithoutPassword } = user;
        return { success: true, user: userWithoutPassword };
    }

    return { success: false, message: 'Credenciais inválidas' };
}

/**
 * Registar novo utilizador
 */
export async function register(userData) {
    const users = await getUsers();

    // Verificar se utilizador já existe
    const exists = users.some(u => u.username === userData.username || u.email === userData.email);
    if (exists) {
        return { success: false, message: 'Utilizador ou email já existe' };
    }

    // Gerar novo ID (json-server v1 usa strings para IDs)
    const maxId = users.reduce((max, u) => {
        const id = parseInt(u.id) || 0;
        return id > max ? id : max;
    }, 0);

    // Criar novo utilizador
    const newUser = {
        ...userData,
        id: String(maxId + 1)
    };

    const created = await fetchAPI('/users', {
        method: 'POST',
        body: JSON.stringify(newUser)
    });

    const { password: _, ...userWithoutPassword } = created;
    return { success: true, user: userWithoutPassword };
}

// ==================== FAVORITES ====================

/**
 * Obter favoritos de um utilizador
 */
export async function getFavorites(userId) {
    return fetchAPI(`/favorites?userId=${userId}`);
}

/**
 * Adicionar favorito
 */
export async function addFavorite(userId, listingId) {
    const favorites = await getFavorites(userId);
    const exists = favorites.some(f => f.listingId === listingId);

    if (exists) {
        return { success: false, message: 'Já está nos favoritos' };
    }

    const newFavorite = {
        id: Date.now(),
        userId,
        listingId,
        addedAt: new Date().toISOString()
    };

    await fetchAPI('/favorites', {
        method: 'POST',
        body: JSON.stringify(newFavorite)
    });

    return { success: true, favorite: newFavorite };
}

/**
 * Remover favorito
 */
export async function removeFavorite(favoriteId) {
    await fetchAPI(`/favorites/${favoriteId}`, {
        method: 'DELETE'
    });
    return { success: true };
}

// ==================== ANOMALIES ====================

/**
 * Obter todas as anomalias
 */
export async function getAnomalies(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString ? `/anomalies?${queryString}` : '/anomalies';
    return fetchAPI(endpoint);
}

/**
 * Obter anomalias por cidade
 */
export async function getAnomaliesByCity(cityId) {
    return getAnomalies({ city_id: cityId });
}

/**
 * Obter anomalias por tipo
 */
export async function getAnomaliesByType(type) {
    return getAnomalies({ type });
}

/**
 * Atualizar status de uma anomalia
 */
export async function updateAnomalyStatus(anomalyId, status) {
    return fetchAPI(`/anomalies/${anomalyId}`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
    });
}

/**
 * Criar nova anomalia
 */
export async function createAnomaly(anomalyData) {
    const newAnomaly = {
        ...anomalyData,
        id: Date.now(),
        detected_at: new Date().toISOString().split('T')[0],
        status: 'pending'
    };

    return fetchAPI('/anomalies', {
        method: 'POST',
        body: JSON.stringify(newAnomaly)
    });
}

// ==================== UTILITIES ====================

/**
 * Verificar se o servidor está online
 */
export async function checkServerHealth() {
    try {
        await fetchAPI('/cities');
        return { online: true };
    } catch (error) {
        return { online: false, error: error.message };
    }
}

/**
 * Obter resumo geral dos dados
 */
export async function getDashboardSummary() {
    const [cities, stats, listings] = await Promise.all([
        getCities(),
        getStats(),
        getListings({ _limit: 1 }) // Apenas para obter total
    ]);

    return {
        totalCities: cities.length,
        cities: cities.map(c => c.name),
        stats
    };
}

export default {
    // Cities
    getCities,
    getCity,

    // Listings
    getListings,
    getListingsByCity,
    getListing,
    searchListings,
    getListingsByRoomType,
    getListingsPaginated,
    getListingsSorted,
    getListingsByPriceRange,

    // Reviews
    getReviews,
    getReviewsByListing,
    getReviewsByCity,

    // Neighbourhoods
    getNeighbourhoods,
    getNeighbourhoodsByCity,

    // Stats
    getStats,
    getStatsByCity,

    // Users
    getUsers,
    login,
    register,

    // Favorites
    getFavorites,
    addFavorite,
    removeFavorite,

    // Anomalies
    getAnomalies,
    getAnomaliesByCity,
    getAnomaliesByType,
    updateAnomalyStatus,
    createAnomaly,

    // Utilities
    checkServerHealth,
    getDashboardSummary
};

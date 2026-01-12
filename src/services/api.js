/**
 * Serviço de API para comunicar com o json-server
 * 
 * Este serviço fornece métodos para interagir com a REST API
 * criada pelo json-server a partir do ficheiro db.json
 */

const API_BASE_URL = 'http://localhost:3001';

/** Tamanho máximo de batch para evitar timeout */
const MAX_BATCH_SIZE = 2000;

/** 
 * Cache de contagem de listings por cidade
 * Os valores foram pré-calculados do db.json
 * Nota: json-server 1.0 não suporta X-Total-Count
 */
const CITY_LISTING_COUNTS = {
    'Lisbon_Portugal': 25583,
    'Porto_Portugal': 14979,
    'Amsterdam_NorthHolland_TheNetherlands': 10502,
    'albany': 494
};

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

/**
 * Função auxiliar para obter o total de registos de um recurso
 * json-server retorna o total no header X-Total-Count
 */
async function fetchWithCount(endpoint) {
    const url = `${API_BASE_URL}${endpoint}`;
    const response = await fetch(url, {
        headers: { 'Content-Type': 'application/json' }
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const totalCount = response.headers.get('X-Total-Count');
    const data = await response.json();

    return {
        data,
        total: totalCount ? parseInt(totalCount) : data.length
    };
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
 * Obter listings de uma cidade específica com limite
 * @param {string} cityId - ID da cidade
 * @param {Object} params - Parâmetros adicionais
 */
export async function getListingsByCity(cityId, params = {}) {
    // Usar limite para evitar sobrecarga
    const defaultParams = { _limit: MAX_BATCH_SIZE };
    return getListings({ city_id: cityId, ...defaultParams, ...params });
}

/**
 * Obter TODOS os listings de uma cidade (sem limite)
 * Usa limite alto para carregar todos os dados de uma vez
 * @param {string} cityId - ID da cidade
 * @returns {Promise<Array>} Todos os listings da cidade
 */
export async function getAllListingsByCity(cityId) {
    // Usar limite muito alto para obter todos os listings
    // O json-server suporta limites grandes
    const listings = await getListings({
        city_id: cityId,
        _limit: 50000 // Limite alto para garantir que carrega tudo
    });

    console.log(`[API] Loaded ${listings.length} listings for ${cityId}`);
    return listings;
}

/**
 * Obter contagem total de listings de uma cidade
 * Usa cache pré-calculado porque json-server 1.0 não suporta X-Total-Count
 * @param {string} cityId - ID da cidade
 * @returns {Promise<number>} Total de listings
 */
export async function getListingsCountByCity(cityId) {
    // Usar cache pré-calculado
    if (CITY_LISTING_COUNTS[cityId]) {
        return CITY_LISTING_COUNTS[cityId];
    }

    // Fallback: carregar uma amostra e estimar
    console.warn(`[API] Cidade ${cityId} não está no cache, usando estimativa`);
    const listings = await getListings({ city_id: cityId, _limit: 100 });
    return listings.length;
}

/**
 * Obter estatísticas resumidas de uma cidade usando amostragem
 * Para cidades grandes, usa uma amostra representativa
 * @param {string} cityId - ID da cidade
 * @returns {Promise<Object>} Estatísticas agregadas
 */
export async function getCityStats(cityId) {
    try {
        // Primeiro obter o total
        const totalCount = await getListingsCountByCity(cityId);

        // Se poucos registos, carregar todos
        const sampleSize = Math.min(totalCount, MAX_BATCH_SIZE);

        // Carregar amostra
        const listings = await getListings({
            city_id: cityId,
            _limit: sampleSize
        });

        // Calcular estatísticas
        let totalPrice = 0;
        let priceCount = 0;
        let highOccupancy = 0;
        let priceOutliers = 0;
        let highReviews = 0;

        listings.forEach(l => {
            let price = l.price || 0;
            if (typeof price === 'string') {
                price = parseFloat(price.replace(/[$,]/g, ''));
            }
            if (!isNaN(price) && price > 0 && price < 5000) {
                totalPrice += price;
                priceCount++;
            }
        });

        const avgPrice = priceCount > 0 ? Math.round(totalPrice / priceCount) : 0;

        // Contar anomalias
        listings.forEach(l => {
            const availability = parseInt(l.availability_365);
            const reviews = parseInt(l.number_of_reviews);
            let price = l.price || 0;
            if (typeof price === 'string') {
                price = parseFloat(price.replace(/[$,]/g, ''));
            }

            if (!isNaN(availability) && availability < 30) {
                highOccupancy++;
            }
            if (!isNaN(price) && avgPrice > 0 && price > avgPrice * 2) {
                priceOutliers++;
            }
            if (!isNaN(reviews) && reviews > 500) {
                highReviews++;
            }
        });

        // Se usámos amostragem, extrapolar para o total
        const scaleFactor = totalCount / sampleSize;

        return {
            listings: totalCount,
            avgPrice,
            highOccupancy: Math.round(highOccupancy * scaleFactor),
            priceOutliers: Math.round(priceOutliers * scaleFactor),
            highReviews: Math.round(highReviews * scaleFactor),
            sampleSize,
            isEstimate: totalCount > sampleSize
        };
    } catch (error) {
        console.error(`[API] Erro ao obter estatísticas de ${cityId}:`, error);
        return {
            listings: 0,
            avgPrice: 0,
            highOccupancy: 0,
            priceOutliers: 0,
            highReviews: 0,
            sampleSize: 0,
            isEstimate: false
        };
    }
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

    // Criar novo utilizador com todos os campos de perfil
    const newUser = {
        ...userData,
        id: String(maxId + 1),
        avatar: userData.avatar || null,
        age: userData.age || null,
        occupation: userData.occupation || null,
        education: userData.education || null,
        location: userData.location || null,
        familySituation: userData.familySituation || null,
        professionalContext: userData.professionalContext || null,
        technicalSkills: userData.technicalSkills || null,
        needs: userData.needs || null,
        quote: userData.quote || null,
        bio: userData.bio || null
    };

    const created = await fetchAPI('/users', {
        method: 'POST',
        body: JSON.stringify(newUser)
    });

    const { password: _, ...userWithoutPassword } = created;
    return { success: true, user: userWithoutPassword };
}

/**
 * Atualizar dados de um utilizador existente
 * @param {string} userId - ID do utilizador
 * @param {Object} userData - Dados a atualizar
 * @returns {Promise<{success: boolean, user?: Object, message?: string}>}
 */
export async function updateUser(userId, userData) {
    try {
        // Usar PATCH para atualização parcial
        const updated = await fetchAPI(`/users/${userId}`, {
            method: 'PATCH',
            body: JSON.stringify(userData)
        });

        const { password: _, ...userWithoutPassword } = updated;
        return { success: true, user: userWithoutPassword };
    } catch (error) {
        console.error('[API] Erro ao atualizar utilizador:', error);
        return { success: false, message: 'Erro ao atualizar dados do utilizador' };
    }
}

/**
 * Obter dados completos de um utilizador por ID
 * @param {string} userId - ID do utilizador
 * @returns {Promise<Object>} Dados do utilizador
 */
export async function getUserById(userId) {
    return fetchAPI(`/users/${userId}`);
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
    getAllListingsByCity,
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
    getUserById,
    login,
    register,
    updateUser,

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

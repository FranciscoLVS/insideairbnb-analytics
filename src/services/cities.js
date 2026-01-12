/**
 * Serviço de cidades - Utiliza json-server
 * 
 * Este serviço fornece métodos para obter informações sobre as cidades
 * disponíveis através da API REST do json-server.
 */

import { getCities as apiGetCities, getListingsByCity } from './api.js';

// Cache para as cidades
let citiesCache = null;

/**
 * Mapeamento de IDs do json-server para metadados visuais
 * Os IDs no db.json são: Porto_Portugal, Lisbon_Portugal, Amsterdam_NorthHolland_TheNetherlands, albany
 */
const CITY_METADATA = {
    'Porto_Portugal': {
        name: 'Porto',
        country: 'Portugal',
        flag: '🇵🇹',
        currency: 'EUR',
        coordinates: { lat: 41.1579, lng: -8.6291 }
    },
    'Lisbon_Portugal': {
        name: 'Lisboa',
        country: 'Portugal',
        flag: '🇵🇹',
        currency: 'EUR',
        coordinates: { lat: 38.7223, lng: -9.1393 }
    },
    'Amsterdam_NorthHolland_TheNetherlands': {
        name: 'Amesterdão',
        country: 'Holanda',
        flag: '🇳🇱',
        currency: 'EUR',
        coordinates: { lat: 52.3676, lng: 4.9041 }
    },
    'albany': {
        name: 'Albany',
        country: 'EUA',
        flag: '🇺🇸',
        currency: 'USD',
        coordinates: { lat: 42.6526, lng: -73.7562 }
    },
    // Fallbacks para IDs antigos (compatibilidade)
    'porto': {
        name: 'Porto',
        country: 'Portugal',
        flag: '🇵🇹',
        currency: 'EUR',
        coordinates: { lat: 41.1579, lng: -8.6291 }
    },
    'lisbon': {
        name: 'Lisboa',
        country: 'Portugal',
        flag: '🇵🇹',
        currency: 'EUR',
        coordinates: { lat: 38.7223, lng: -9.1393 }
    },
    'amsterdam': {
        name: 'Amesterdão',
        country: 'Holanda',
        flag: '🇳🇱',
        currency: 'EUR',
        coordinates: { lat: 52.3676, lng: 4.9041 }
    }
};

/**
 * Descobre todas as cidades disponíveis via json-server
 */
export async function discoverCities() {
    if (citiesCache) {
        return citiesCache;
    }

    try {
        const cities = await apiGetCities();

        const enrichedCities = cities.map(city => {
            const metadata = CITY_METADATA[city.id] || {
                name: city.name,
                country: city.country,
                flag: '🏙️',
                currency: city.currency || 'EUR',
                coordinates: { lat: 0, lng: 0 }
            };

            return {
                id: city.id,
                name: metadata.name || city.name,
                country: metadata.country || city.country,
                flag: metadata.flag,
                currency: metadata.currency,
                coordinates: metadata.coordinates,
                region: city.region,
                timezone: city.timezone
            };
        });

        citiesCache = enrichedCities;
        return enrichedCities;
    } catch (error) {
        console.error('Erro ao carregar cidades do json-server:', error);
        // Fallback para cidades conhecidas se o servidor estiver offline
        return Object.entries(CITY_METADATA).map(([id, data]) => ({
            id,
            ...data
        }));
    }
}

/**
 * Obtém a lista de IDs das cidades disponíveis
 */
export async function getAvailableCityIds() {
    const cities = await discoverCities();
    return cities.map(c => c.id);
}

/**
 * Obtém informações completas de uma cidade
 */
export async function getCityInfo(cityId) {
    const cities = await discoverCities();
    return cities.find(c => c.id === cityId) || null;
}

/**
 * Obtém as coordenadas de uma cidade
 */
export async function getCityCoordinates(cityId) {
    const city = await getCityInfo(cityId);
    return city?.coordinates || { lat: 0, lng: 0 };
}

/**
 * Obtém o nome formatado de uma cidade
 */
export async function getCityName(cityId) {
    const city = await getCityInfo(cityId);
    return city?.name || cityId;
}

/**
 * Obtém o mapa de nomes das cidades para formatação
 */
export async function getCityNamesMap() {
    const cities = await discoverCities();
    const namesMap = {};
    cities.forEach(city => {
        namesMap[city.id] = city.name;
    });
    return namesMap;
}

/**
 * Obtém o mapa de coordenadas das cidades
 */
export async function getCityCoordinatesMap() {
    const cities = await discoverCities();
    const coordsMap = {};
    cities.forEach(city => {
        coordsMap[city.id] = city.coordinates;
    });
    return coordsMap;
}

/**
 * Obtém as cidades com todos os metadados para comparação
 */
export async function getCitiesForComparison() {
    const cities = await discoverCities();
    return cities.map(city => ({
        id: city.id,
        name: city.name,
        flag: city.flag
    }));
}

/**
 * Formata o nome de uma cidade de forma síncrona (usa metadados conhecidos)
 */
export function formatCityName(cityId) {
    if (CITY_METADATA[cityId]) {
        return CITY_METADATA[cityId].name;
    }
    // Fallback: capitalizar o ID
    return cityId.charAt(0).toUpperCase() + cityId.slice(1);
}

/**
 * Obtém a primeira cidade disponível (para default)
 */
export async function getDefaultCity() {
    const cities = await discoverCities();
    return cities.length > 0 ? cities[0].id : null;
}

/**
 * Limpa o cache de cidades
 */
export function clearCitiesCache() {
    citiesCache = null;
}

/**
 * Verifica se uma cidade específica existe
 */
export async function isCityValid(cityId) {
    const cities = await discoverCities();
    return cities.some(c => c.id === cityId);
}

/**
 * Obtém coordenadas de uma cidade a partir do primeiro listing
 */
export async function extractCityCoordinatesFromListings(cityId) {
    try {
        const listings = await getListingsByCity(cityId, { _limit: 1 });
        if (listings.length > 0) {
            return {
                lat: listings[0].latitude,
                lng: listings[0].longitude
            };
        }
    } catch (error) {
        console.warn('Não foi possível extrair coordenadas:', error);
    }
    return CITY_METADATA[cityId]?.coordinates || { lat: 0, lng: 0 };
}

export default {
    discoverCities,
    getAvailableCityIds,
    getCityInfo,
    getCityCoordinates,
    getCityName,
    getCityNamesMap,
    getCityCoordinatesMap,
    getCitiesForComparison,
    formatCityName,
    getDefaultCity,
    clearCitiesCache,
    isCityValid,
    extractCityCoordinatesFromListings
};

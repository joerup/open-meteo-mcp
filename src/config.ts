import dotenv from 'dotenv';
dotenv.config();

export interface Config {
    port: number;
    isProduction: boolean;
    apiUrls: {
        main: string;
        airQuality: string;
        marine: string;
        archive: string;
        seasonal: string;
        ensemble: string;
        geocoding: string;
        flood: string;
    };
}

export function loadConfig(): Config {
    const port = parseInt(process.env.PORT || '8080', 10);
    const isProduction = process.env.NODE_ENV === 'production';

    const apiUrls = {
        main: process.env.OPEN_METEO_API_URL || 'https://api.open-meteo.com',
        airQuality: process.env.OPEN_METEO_AIR_QUALITY_API_URL || 'https://air-quality-api.open-meteo.com',
        marine: process.env.OPEN_METEO_MARINE_API_URL || 'https://marine-api.open-meteo.com',
        archive: process.env.OPEN_METEO_ARCHIVE_API_URL || 'https://archive-api.open-meteo.com',
        seasonal: process.env.OPEN_METEO_SEASONAL_API_URL || 'https://seasonal-api.open-meteo.com',
        ensemble: process.env.OPEN_METEO_ENSEMBLE_API_URL || 'https://ensemble-api.open-meteo.com',
        geocoding: process.env.OPEN_METEO_GEOCODING_API_URL || 'https://geocoding-api.open-meteo.com',
        flood: process.env.OPEN_METEO_FLOOD_API_URL || 'https://flood-api.open-meteo.com',
    };

    return { port, isProduction, apiUrls };
}
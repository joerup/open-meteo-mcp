import { Tool, CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { OpenMeteoClient } from '../client.js';
import { 
  ForecastParamsSchema,
  ArchiveParamsSchema,
  AirQualityParamsSchema,
  MarineParamsSchema,
  ElevationParamsSchema,
  GeocodingParamsSchema,
  ForecastParams,
  ArchiveParams,
  AirQualityParams,
  MarineParams,
  ElevationParams,
  GeocodingParams
} from '../types.js';

// Tool definitions
export const weatherForecastToolDefinition: Tool = {
  name: 'weather_forecast',
  description: 'Get weather forecast data for coordinates using Open-Meteo API. Supports hourly and daily data with various weather variables.',
  inputSchema: {
    type: 'object',
    properties: {
      latitude: {
        type: 'number',
        minimum: -90,
        maximum: 90,
        description: 'Latitude in WGS84 coordinate system'
      },
      longitude: {
        type: 'number',
        minimum: -180,
        maximum: 180,
        description: 'Longitude in WGS84 coordinate system'
      },
      hourly: {
        type: 'array',
        items: {
          type: 'string',
          enum: [
            'temperature_2m', 'relative_humidity_2m', 'dewpoint_2m', 'apparent_temperature',
            'pressure_msl', 'surface_pressure', 'cloud_cover', 'wind_speed_10m', 'wind_direction_10m',
            'wind_gusts_10m', 'shortwave_radiation', 'precipitation', 'rain', 'snowfall',
            'precipitation_probability', 'weather_code', 'visibility', 'uv_index'
          ]
        },
        description: 'Hourly weather variables to retrieve'
      },
      daily: {
        type: 'array',
        items: {
          type: 'string',
          enum: [
            'temperature_2m_max', 'temperature_2m_min', 'apparent_temperature_max', 'apparent_temperature_min',
            'precipitation_sum', 'weather_code', 'sunrise', 'sunset', 'wind_speed_10m_max',
            'wind_gusts_10m_max', 'wind_direction_10m_dominant', 'shortwave_radiation_sum', 'uv_index_max'
          ]
        },
        description: 'Daily weather variables to retrieve'
      },
      current_weather: {
        type: 'boolean',
        description: 'Include current weather conditions'
      },
      temperature_unit: {
        type: 'string',
        enum: ['celsius', 'fahrenheit'],
        default: 'celsius',
        description: 'Temperature unit'
      },
      wind_speed_unit: {
        type: 'string',
        enum: ['kmh', 'ms', 'mph', 'kn'],
        default: 'kmh',
        description: 'Wind speed unit'
      },
      precipitation_unit: {
        type: 'string',
        enum: ['mm', 'inch'],
        default: 'mm',
        description: 'Precipitation unit'
      },
      timezone: {
        type: 'string',
        description: 'Timezone for timestamps (e.g., Europe/Paris, America/New_York)'
      },
      past_days: {
        type: 'integer',
        enum: [1, 2],
        description: 'Include past days data'
      },
      forecast_days: {
        type: 'integer',
        minimum: 1,
        maximum: 16,
        default: 7,
        description: 'Number of forecast days'
      }
    },
    required: ['latitude', 'longitude']
  }
};

export const weatherArchiveToolDefinition: Tool = {
  name: 'weather_archive',
  description: 'Get historical weather data from ERA5 reanalysis (1940-present) for specific coordinates and date range.',
  inputSchema: {
    type: 'object',
    properties: {
      latitude: {
        type: 'number',
        minimum: -90,
        maximum: 90,
        description: 'Latitude in WGS84 coordinate system'
      },
      longitude: {
        type: 'number',
        minimum: -180,
        maximum: 180,
        description: 'Longitude in WGS84 coordinate system'
      },
      start_date: {
        type: 'string',
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        description: 'Start date in YYYY-MM-DD format'
      },
      end_date: {
        type: 'string',
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        description: 'End date in YYYY-MM-DD format'
      },
      hourly: {
        type: 'array',
        items: {
          type: 'string',
          enum: [
            'temperature_2m', 'relative_humidity_2m', 'precipitation', 'pressure_msl',
            'wind_speed_10m', 'wind_direction_10m', 'shortwave_radiation'
          ]
        },
        description: 'Hourly weather variables to retrieve'
      },
      daily: {
        type: 'array',
        items: {
          type: 'string',
          enum: [
            'temperature_2m_max', 'temperature_2m_min', 'precipitation_sum',
            'wind_speed_10m_max', 'shortwave_radiation_sum'
          ]
        },
        description: 'Daily weather variables to retrieve'
      },
      temperature_unit: {
        type: 'string',
        enum: ['celsius', 'fahrenheit'],
        default: 'celsius'
      },
      timezone: {
        type: 'string',
        description: 'Timezone for timestamps'
      }
    },
    required: ['latitude', 'longitude', 'start_date', 'end_date']
  }
};

export const airQualityToolDefinition: Tool = {
  name: 'air_quality',
  description: 'Get air quality forecast data including PM2.5, PM10, ozone, nitrogen dioxide and other pollutants.',
  inputSchema: {
    type: 'object',
    properties: {
      latitude: {
        type: 'number',
        minimum: -90,
        maximum: 90,
        description: 'Latitude in WGS84 coordinate system'
      },
      longitude: {
        type: 'number',
        minimum: -180,
        maximum: 180,
        description: 'Longitude in WGS84 coordinate system'
      },
      hourly: {
        type: 'array',
        items: {
          type: 'string',
          enum: [
            'pm10', 'pm2_5', 'carbon_monoxide', 'nitrogen_dioxide', 'ozone',
            'sulphur_dioxide', 'ammonia', 'dust', 'aerosol_optical_depth'
          ]
        },
        description: 'Air quality variables to retrieve'
      },
      timezone: {
        type: 'string',
        description: 'Timezone for timestamps'
      },
      past_days: {
        type: 'integer',
        minimum: 1,
        maximum: 7,
        description: 'Include past days data'
      },
      forecast_days: {
        type: 'integer',
        minimum: 1,
        maximum: 16,
        default: 7,
        description: 'Number of forecast days'
      }
    },
    required: ['latitude', 'longitude']
  }
};

export const marineWeatherToolDefinition: Tool = {
  name: 'marine_weather',
  description: 'Get marine weather forecast including wave height, wave period, wave direction and sea surface temperature.',
  inputSchema: {
    type: 'object',
    properties: {
      latitude: {
        type: 'number',
        minimum: -90,
        maximum: 90,
        description: 'Latitude in WGS84 coordinate system'
      },
      longitude: {
        type: 'number',
        minimum: -180,
        maximum: 180,
        description: 'Longitude in WGS84 coordinate system'
      },
      hourly: {
        type: 'array',
        items: {
          type: 'string',
          enum: [
            'wave_height', 'wave_direction', 'wave_period',
            'wind_wave_height', 'wind_wave_direction', 'wind_wave_period',
            'swell_wave_height', 'swell_wave_direction', 'swell_wave_period',
            'sea_surface_temperature'
          ]
        },
        description: 'Marine weather variables to retrieve'
      },
      daily: {
        type: 'array',
        items: {
          type: 'string',
          enum: [
            'wave_height_max', 'wind_wave_height_max', 'swell_wave_height_max'
          ]
        },
        description: 'Daily marine weather variables to retrieve'
      },
      timezone: {
        type: 'string',
        description: 'Timezone for timestamps'
      },
      past_days: {
        type: 'integer',
        minimum: 1,
        maximum: 7,
        description: 'Include past days data'
      },
      forecast_days: {
        type: 'integer',
        minimum: 1,
        maximum: 16,
        default: 7,
        description: 'Number of forecast days'
      }
    },
    required: ['latitude', 'longitude']
  }
};

export const elevationToolDefinition: Tool = {
  name: 'elevation',
  description: 'Get elevation data for given coordinates using digital elevation models.',
  inputSchema: {
    type: 'object',
    properties: {
      latitude: {
        type: 'number',
        minimum: -90,
        maximum: 90,
        description: 'Latitude in WGS84 coordinate system'
      },
      longitude: {
        type: 'number',
        minimum: -180,
        maximum: 180,
        description: 'Longitude in WGS84 coordinate system'
      }
    },
    required: ['latitude', 'longitude']
  }
};

export const geocodingToolDefinition: Tool = {
  name: 'geocoding',
  description: 'Search for locations worldwide by place name or postal code. Returns geographic coordinates and detailed location information.',
  inputSchema: {
    type: 'object',
    properties: {
      name: {
        type: 'string',
        minLength: 2,
        description: 'Place name or postal code to search for. Minimum 2 characters required. Examples: "Paris", "Berlin", "75001", "10967"'
      },
      count: {
        type: 'integer',
        minimum: 1,
        maximum: 100,
        default: 10,
        description: 'Number of search results to return (maximum 100)'
      },
      language: {
        type: 'string',
        description: 'Language code for translated results (e.g., "fr", "en", "de"). Returns translated results if available, otherwise in English or native language.'
      },
      countryCode: {
        type: 'string',
        pattern: '^[A-Z]{2}$',
        description: 'ISO-3166-1 alpha2 country code to filter results (e.g., "FR", "DE", "US"). Limits search to a specific country.'
      },
      format: {
        type: 'string',
        enum: ['json', 'protobuf'],
        default: 'json',
        description: 'Return format for results'
      }
    },
    required: ['name']
  }
};

// Weather model tools (these use the same schema as weather forecast)
export const weatherModelToolDefinitions: Tool[] = [
  {
    name: 'dwd_icon_forecast',
    description: 'Get weather forecast from German DWD ICON model with high resolution data for Europe and global coverage.',
    inputSchema: weatherForecastToolDefinition.inputSchema
  },
  {
    name: 'gfs_forecast',
    description: 'Get weather forecast from US NOAA GFS model with global coverage and high-resolution data for North America.',
    inputSchema: weatherForecastToolDefinition.inputSchema
  },
  {
    name: 'meteofrance_forecast',
    description: 'Get weather forecast from French Météo-France models including AROME (high-resolution France) and ARPEGE (Europe).',
    inputSchema: weatherForecastToolDefinition.inputSchema
  },
  {
    name: 'ecmwf_forecast',
    description: 'Get weather forecast from European Centre for Medium-Range Weather Forecasts with high-quality global forecasts.',
    inputSchema: weatherForecastToolDefinition.inputSchema
  },
  {
    name: 'jma_forecast',
    description: 'Get weather forecast from Japan Meteorological Agency with high-resolution data for Japan and Asia.',
    inputSchema: weatherForecastToolDefinition.inputSchema
  },
  {
    name: 'metno_forecast',
    description: 'Get weather forecast from Norwegian weather service with high-resolution data for Nordic countries.',
    inputSchema: weatherForecastToolDefinition.inputSchema
  },
  {
    name: 'gem_forecast',
    description: 'Get weather forecast from Canadian weather service GEM model with high-resolution data for Canada and North America.',
    inputSchema: weatherForecastToolDefinition.inputSchema
  }
];

// Additional advanced tools would be defined here (flood, seasonal, climate, ensemble)
// For brevity, I'll include just the most commonly used ones

// Type guards
function isForecastArgs(args: unknown): args is ForecastParams {
  return ForecastParamsSchema.safeParse(args).success;
}

function isArchiveArgs(args: unknown): args is ArchiveParams {
  return ArchiveParamsSchema.safeParse(args).success;
}

function isAirQualityArgs(args: unknown): args is AirQualityParams {
  return AirQualityParamsSchema.safeParse(args).success;
}

function isMarineArgs(args: unknown): args is MarineParams {
  return MarineParamsSchema.safeParse(args).success;
}

function isElevationArgs(args: unknown): args is ElevationParams {
  return ElevationParamsSchema.safeParse(args).success;
}

function isGeocodingArgs(args: unknown): args is GeocodingParams {
  return GeocodingParamsSchema.safeParse(args).success;
}

// Tool handlers
export async function handleWeatherForecastTool(
  client: OpenMeteoClient,
  args: unknown
): Promise<CallToolResult> {
  try {
    if (!args) {
      throw new Error("No arguments provided");
    }

    if (!isForecastArgs(args)) {
      throw new Error("Invalid arguments for weather_forecast");
    }

    const result = await client.getForecast(args);
    
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      isError: false,
    };
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error: ${error instanceof Error ? error.message : String(error)}`,
        },
      ],
      isError: true,
    };
  }
}

export async function handleWeatherArchiveTool(
  client: OpenMeteoClient,
  args: unknown
): Promise<CallToolResult> {
  try {
    if (!args) {
      throw new Error("No arguments provided");
    }

    if (!isArchiveArgs(args)) {
      throw new Error("Invalid arguments for weather_archive");
    }

    const result = await client.getArchive(args);
    
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      isError: false,
    };
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error: ${error instanceof Error ? error.message : String(error)}`,
        },
      ],
      isError: true,
    };
  }
}

export async function handleAirQualityTool(
  client: OpenMeteoClient,
  args: unknown
): Promise<CallToolResult> {
  try {
    if (!args) {
      throw new Error("No arguments provided");
    }

    if (!isAirQualityArgs(args)) {
      throw new Error("Invalid arguments for air_quality");
    }

    const result = await client.getAirQuality(args);
    
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      isError: false,
    };
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error: ${error instanceof Error ? error.message : String(error)}`,
        },
      ],
      isError: true,
    };
  }
}

export async function handleMarineWeatherTool(
  client: OpenMeteoClient,
  args: unknown
): Promise<CallToolResult> {
  try {
    if (!args) {
      throw new Error("No arguments provided");
    }

    if (!isMarineArgs(args)) {
      throw new Error("Invalid arguments for marine_weather");
    }

    const result = await client.getMarine(args);
    
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      isError: false,
    };
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error: ${error instanceof Error ? error.message : String(error)}`,
        },
      ],
      isError: true,
    };
  }
}

export async function handleElevationTool(
  client: OpenMeteoClient,
  args: unknown
): Promise<CallToolResult> {
  try {
    if (!args) {
      throw new Error("No arguments provided");
    }

    if (!isElevationArgs(args)) {
      throw new Error("Invalid arguments for elevation");
    }

    const result = await client.getElevation(args);
    
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      isError: false,
    };
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error: ${error instanceof Error ? error.message : String(error)}`,
        },
      ],
      isError: true,
    };
  }
}

export async function handleGeocodingTool(
  client: OpenMeteoClient,
  args: unknown
): Promise<CallToolResult> {
  try {
    if (!args) {
      throw new Error("No arguments provided");
    }

    if (!isGeocodingArgs(args)) {
      throw new Error("Invalid arguments for geocoding");
    }

    const result = await client.getGeocoding(args);
    
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      isError: false,
    };
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error: ${error instanceof Error ? error.message : String(error)}`,
        },
      ],
      isError: true,
    };
  }
}

// Handler for all weather model tools (they use the same client method)
export async function handleWeatherModelTool(
  client: OpenMeteoClient,
  args: unknown,
  modelName: string
): Promise<CallToolResult> {
  try {
    if (!args) {
      throw new Error("No arguments provided");
    }

    if (!isForecastArgs(args)) {
      throw new Error(`Invalid arguments for ${modelName}`);
    }

    // Map model names to client methods
    const modelMethods: Record<string, (params: ForecastParams) => Promise<any>> = {
      'dwd_icon_forecast': client.getDwdIcon.bind(client),
      'gfs_forecast': client.getGfs.bind(client),
      'meteofrance_forecast': client.getMeteoFrance.bind(client),
      'ecmwf_forecast': client.getEcmwf.bind(client),
      'jma_forecast': client.getJma.bind(client),
      'metno_forecast': client.getMetno.bind(client),
      'gem_forecast': client.getGem.bind(client),
    };

    const method = modelMethods[modelName];
    if (!method) {
      throw new Error(`Unknown model: ${modelName}`);
    }

    const result = await method(args);
    
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      isError: false,
    };
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error: ${error instanceof Error ? error.message : String(error)}`,
        },
      ],
      isError: true,
    };
  }
}
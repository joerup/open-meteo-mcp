import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  InitializedNotificationSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { OpenMeteoClient } from './client.js';
import {
  weatherForecastToolDefinition,
  weatherArchiveToolDefinition,
  airQualityToolDefinition,
  marineWeatherToolDefinition,
  elevationToolDefinition,
  geocodingToolDefinition,
  weatherModelToolDefinitions,
  handleWeatherForecastTool,
  handleWeatherArchiveTool,
  handleAirQualityTool,
  handleMarineWeatherTool,
  handleElevationTool,
  handleGeocodingTool,
  handleWeatherModelTool,
} from './tools/index.js';
import { Config } from './config.js';

export function createStandaloneServer(apiUrls: Config['apiUrls']): Server {
  const serverInstance = new Server(
    {
      name: "open-meteo-mcp-server",
      version: "1.1.1",
    },
    {
      capabilities: {
        tools: {},
      },
    }
  );

  const openMeteoClient = new OpenMeteoClient(apiUrls.main);

  serverInstance.setNotificationHandler(InitializedNotificationSchema, async () => {
    console.log('Open-Meteo MCP client initialized');
  });

  serverInstance.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [
      weatherForecastToolDefinition,
      weatherArchiveToolDefinition,
      airQualityToolDefinition,
      marineWeatherToolDefinition,
      elevationToolDefinition,
      geocodingToolDefinition,
      ...weatherModelToolDefinitions,
    ],
  }));

  serverInstance.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    
    switch (name) {
      case "weather_forecast":
        return await handleWeatherForecastTool(openMeteoClient, args);
      case "weather_archive":
        return await handleWeatherArchiveTool(openMeteoClient, args);
      case "air_quality":
        return await handleAirQualityTool(openMeteoClient, args);
      case "marine_weather":
        return await handleMarineWeatherTool(openMeteoClient, args);
      case "elevation":
        return await handleElevationTool(openMeteoClient, args);
      case "geocoding":
        return await handleGeocodingTool(openMeteoClient, args);
      case "dwd_icon_forecast":
      case "gfs_forecast":
      case "meteofrance_forecast":
      case "ecmwf_forecast":
      case "jma_forecast":
      case "metno_forecast":
      case "gem_forecast":
        return await handleWeatherModelTool(openMeteoClient, args, name);
      default:
        return {
          content: [{ type: "text", text: `Unknown tool: ${name}` }],
          isError: true,
        };
    }
  });

  return serverInstance;
}

export class OpenMeteoServer {
  private apiUrls: Config['apiUrls'];

  constructor(apiUrls: Config['apiUrls']) {
    this.apiUrls = apiUrls;
  }

  getServer(): Server {
    return createStandaloneServer(this.apiUrls);
  }
}
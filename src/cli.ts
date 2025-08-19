export interface CliOptions {
    port?: number;
    stdio?: boolean;
}

export function parseArgs(): CliOptions {
    const args = process.argv.slice(2);
    const options: CliOptions = {};
    
    for (let i = 0; i < args.length; i++) {
        switch (args[i]) {
            case '--port':
                if (i + 1 < args.length) {
                    const portValue = args[i + 1];
                    if (portValue) {
                        options.port = parseInt(portValue, 10);
                        i++;
                    } else {
                        throw new Error('--port flag requires a value');
                    }
                } else {
                    throw new Error('--port flag requires a value');
                }
                break;
            case '--stdio':
                options.stdio = true;
                break;
            case '--help':
                printHelp();
                process.exit(0);
                break;
        }
    }
    return options;
}

function printHelp(): void {
    console.log(`
Open-Meteo MCP Server

USAGE:
    open-meteo-mcp [OPTIONS]

OPTIONS:
    --port <PORT>    Run HTTP server on specified port (default: 8080)
    --stdio          Use STDIO transport instead of HTTP
    --help           Print this help message

ENVIRONMENT VARIABLES:
    PORT                              HTTP server port (default: 8080)
    NODE_ENV                         Set to 'production' for production mode
    OPEN_METEO_API_URL               Main forecast API URL
    OPEN_METEO_AIR_QUALITY_API_URL   Air quality service URL
    OPEN_METEO_MARINE_API_URL        Marine weather service URL
    OPEN_METEO_ARCHIVE_API_URL       Historical data service URL
    OPEN_METEO_SEASONAL_API_URL      Seasonal forecasts URL
    OPEN_METEO_ENSEMBLE_API_URL      Ensemble forecasts URL
    OPEN_METEO_GEOCODING_API_URL     Geocoding service URL
    OPEN_METEO_FLOOD_API_URL         Flood forecasts URL
`);
}
import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';


// https://vitejs.dev/config
export default defineConfig(config => {
    const env = loadEnv(config.mode, process.cwd(), "");

    return {
        build: {
            outDir: ".vite/main",
            rolldownOptions: {
                external: ["xosms"]
            }
        },
        define: {
            YTMD_UPDATE_FEED_OWNER: env.YTMD_UPDATE_FEED_OWNER ? JSON.stringify(env.YTMD_UPDATE_FEED_OWNER) : null,
            YTMD_UPDATE_FEED_REPOSITORY: env.YTMD_UPDATE_FEED_REPOSITORY ? JSON.stringify(env.YTMD_UPDATE_FEED_REPOSITORY) : null,
            // YTM Vinilo: nunca se actualiza sola, porque la version oficial borraria nuestros cambios
            YTMD_DISABLE_UPDATES: true,
            // YTM Vinilo: tema que se usa la primera vez que se abre (esta en la carpeta de arriba)
            YTM_VINILO_CSS: JSON.stringify(path.resolve(process.cwd(), "..", "ytmd2-vinilo.css")),

            LASTFM_API_KEY: env.LASTFM_API_KEY ? JSON.stringify(env.LASTFM_API_KEY) : null,
            LASTFM_API_SECRET: env.LASTFM_API_SECRET ? JSON.stringify(env.LASTFM_API_SECRET) : null,
        }
    }
});

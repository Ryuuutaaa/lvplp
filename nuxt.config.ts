import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["./app/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  $production: {
    nitro: {
      storage: {
        data: {
          driver: "netlifyBlobs",
          name: "mybini_data",
        },
      },
    },
  },
  $development: {
    nitro: {
      storage: {
        data: {
          driver: "fs",
          base: "./.data/kv",
        },
      },
    },
  },
}); // forcing reload

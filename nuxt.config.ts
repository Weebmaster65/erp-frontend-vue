
export default defineNuxtConfig({
  devtools: { enabled: true },

  //modules:['@nuxt/icon'],
  css: ['~/assets/css/tailwind.css'],

  app: {
    head: {
      htmlAttrs: { "data-theme": "erp" }
    }
  },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {}
    }
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3001/api'
    }
  }
})

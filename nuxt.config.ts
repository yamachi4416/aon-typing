import { createResolver } from 'nuxt/kit'
import { defineNuxtConfig } from 'nuxt/config'
import { problems } from './app/assets/api/problems.json'
import corporations from './app/assets/api/railway/corporations.json'
import tags from './app/assets/api/tags.json'

const resolver = createResolver(import.meta.url)

export default defineNuxtConfig({
  modules: [
    '@nuxtjs/seo',
    '@nuxt/test-utils/module',
  ],
  ssr: true,
  components: {
    dirs: [
      {
        path: '~/components',
        ignore: ['**/_*/**'],
      },
    ],
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'ja',
      },
      meta: [{ name: 'google', content: 'notranslate' }],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
      script: [{ type: 'module', src: '/static/js/index.mjs' }],
    },
  },
  css: ['~/assets/css/main.scss'],
  site: {
    name: 'あぉ～ん タイピング',
    copyright: '2021 Studio AON',
    defaultLocale: 'ja',
  },
  runtimeConfig: {
    apiDir: resolver.resolve('./app/assets/api'),
    public: {
      gtagId: '',
      contactUrl: '/api/contact',
      site: {
        url: 'http://localhost:3000',
      },
    },
  },
  features: {
    inlineStyles: false,
  },
  experimental: {
    payloadExtraction: false,
    typedPages: true,
  },
  compatibilityDate: '2025-07-15',
  nitro: {
    minify: true,
    prerender: {
      routes: [
        '/api/problems.json',
        ...problems.flatMap(({ id }) => [
          `/problems/${id}`,
          `/api/problems/${id}.json`,
        ]),
        '/api/problems/news.json',
        '/api/problems/news/all.json',
        '/api/tags.json',
        ...Object.values(tags).flatMap(({ id }) => [
          `/problems/tags/${id}`,
          `/api/tags/${id}.json`,
        ]),
        '/api/railway/corporations.json',
        ...corporations.map(({ code }) => code.padStart(4, '0')).flatMap((code) => [
          `/railway/corporations/${code}`,
          `/api/railway/corporations/${code}.json`,
        ]),
        '/404.html',
      ],
    },
  },
  vite: {
    optimizeDeps: {
      include: [
        '@unhead/schema-org/vue',
        'vue-gtag-next',
      ],
    },
  },
  typescript: {
    nodeTsConfig: {
      include: ['../scripts/**/*.ts'],
    },
  },
  hooks: {
    'pages:resolved'(pages) {
      pages.push({
        name: '404',
        path: '/404.html',
        file: resolver.resolve('app/error.vue'),
      })
    },
  },
  aiReady: false,
  googleFonts: {
    display: 'swap',
    families: {
      Itim: true,
      'Noto Sans JP': {
        wght: 400,
      },
    },
  },
  ogImage: false,
  sitemap: {
    zeroRuntime: true,
    credits: false,
    xsl: false,
    exclude: ['/404.html'],
  },
})

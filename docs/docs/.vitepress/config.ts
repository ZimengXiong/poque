import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'POQUE Docs',
  description: 'Architecture, gameplay, API, client commands, and Codex development logs for POQUE.',
  cleanUrls: true,
  themeConfig: {
    logo: '/chip.svg',
    nav: [
      { text: 'Play', link: 'https://poque.live' },
      { text: 'API', link: 'https://api.poque.live/api' },
      { text: 'TUI', link: '/run#terminal-ui' }
    ],
    sidebar: [
      {
        text: 'POQUE',
        items: [
          { text: 'Overview', link: '/' },
          { text: 'Architecture', link: '/architecture' },
          { text: 'Gameplay & API', link: '/gameplay-api' },
          { text: 'Run Clients', link: '/run' },
          { text: 'Codex Logs', link: '/ai-ethics' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://poque.live' }
    ],
    footer: {
      message: 'Texas Hold’em system with transparent architecture and fair-play boundaries.',
      copyright: 'POQUE'
    },
    search: {
      provider: 'local'
    }
  }
});

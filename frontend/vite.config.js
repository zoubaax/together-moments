import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command, mode }) => {
  const config = { plugins: [react(), tailwindcss()] }
  if (command === 'serve') {
    const { API_PROXY_TARGET } = loadEnv(mode, process.cwd(), '')
    if (!API_PROXY_TARGET)
      throw new Error('Set API_PROXY_TARGET in frontend/.env')
    config.server = { proxy: { '/api': API_PROXY_TARGET } }
  }
  return config
})

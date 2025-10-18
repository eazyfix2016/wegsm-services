import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// إعداد HTTPS للتطوير المحلي
export default defineConfig({
  plugins: [react()],
  server: {
    https: {
      key: fs.readFileSync(path.resolve(__dirname, 'certificates/localhost-key.pem')),
      cert: fs.readFileSync(path.resolve(__dirname, 'certificates/localhost.pem')),
    },
    host: 'localhost',
    port: 5173
  }
})
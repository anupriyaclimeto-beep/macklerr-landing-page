import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { handleContactRequest } from './server/contactMail.js';

function devContactApiPlugin() {
  return {
    name: 'dev-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res, next) => {
        if (req.method !== 'POST') return next();
        await handleContactRequest(req, res);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), devContactApiPlugin()],
});

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(), 
      tailwindcss(),
      {
        name: 'vite-plugin-vercel-api-dev-server',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            if (req.url && req.url.startsWith('/api/')) {
              try {
                const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
                const apiPath = url.pathname;

                // Parse query parameters
                const query = Object.fromEntries(url.searchParams.entries());

                // Parse post body if it's a POST/PUT request
                let body = {};
                if (req.method === 'POST' || req.method === 'PUT') {
                  body = await new Promise((resolve) => {
                    let chunkBuffer = '';
                    req.on('data', (chunk) => {
                      chunkBuffer += chunk;
                    });
                    req.on('end', () => {
                      try {
                        resolve(JSON.parse(chunkBuffer));
                      } catch {
                        resolve({});
                      }
                    });
                  });
                }

                // Resolve API handler file
                const filePath = path.resolve(__dirname, `.${apiPath}.ts`);
                const module = await server.ssrLoadModule(filePath);
                const handler = module.default;

                // Mock Request & Response objects for Vercel
                const mockReq: any = req;
                mockReq.query = query;
                mockReq.body = body;

                const mockRes: any = res;
                mockRes.status = (code: number) => {
                  res.statusCode = code;
                  return mockRes;
                };
                mockRes.json = (data: any) => {
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify(data));
                  return mockRes;
                };
                mockRes.send = (data: any) => {
                  res.end(typeof data === 'object' ? JSON.stringify(data) : data);
                  return mockRes;
                };

                await handler(mockReq, mockRes);
              } catch (err: any) {
                console.error(`[Dev Server API Error]`, err);
                res.statusCode = err.code === 'ENOENT' ? 404 : 500;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({
                  success: false,
                  error: err.code === 'ENOENT' ? 'API Endpoint not found' : 'Internal dev server error: ' + err.message,
                }));
              }
            } else {
              next();
            }
          });
        }
      }
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

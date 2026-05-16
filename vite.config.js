/* eslint-env node */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { spawn } from 'node:child_process';
import { mkdir, readdir, writeFile } from 'node:fs/promises';

const formatArgs = {
  mov: ['--image-format=png', '--pixel-format=yuva444p10le', '--codec=prores', '--prores-profile=4444'],
  webm: ['--image-format=png', '--pixel-format=yuva420p', '--codec=vp9'],
  png: ['--image-format=png', '--sequence'],
  mp4: ['--codec=h264'],
};

const readJsonBody = (req) =>
  new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
    req.on('error', reject);
  });

const isSafeComposition = (value) => /^[A-Za-z0-9-]+$/.test(value);
const isSafeOutput = (value) => /^out\/[A-Za-z0-9-]+(\.(mov|webm|mp4)|-png-sequence)?$/.test(value);
const isIconFile = (value) => /\.(png|webp|jpg|jpeg|svg)$/i.test(value);

const serializeScenesFile = (scenes) => `export const CANVAS = {
  width: 1920,
  height: 1080,
  fps: 30,
};

export const defaultLayout = {
  mediaFrame: { x: 112, y: 150, width: 1040, height: 620 },
  project: { x: 112, y: 758, labelSize: 12, titleSize: 23, toolIconSize: 46 },
  info: { x: 1288, y: 146, width: 520 },
  videoLink: { x: 1288, y: 842, width: 520, labelSize: 11, textSize: 18 },
  eyebrowSize: 14,
  titleSize: 48,
  subtitleSize: 18,
  descriptionSize: 18,
  cardTitleSize: 11,
  cardValueSize: 18,
};

export const scenes = ${JSON.stringify(scenes, null, 2)};
`;

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'local-remotion-render-api',
      configureServer(server) {
        server.middlewares.use('/api/icons', async (req, res) => {
          if (req.method !== 'GET') {
            res.statusCode = 405;
            res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
            return;
          }

          try {
            await mkdir('public/icons', { recursive: true });
            const files = (await readdir('public/icons'))
              .filter(isIconFile)
              .sort((a, b) => a.localeCompare(b))
              .map((file) => ({
                id: `png:/icons/${file}`,
                label: `PNG / ${file}`,
                path: `/icons/${file}`,
              }));

            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: true, files }));
          } catch (error) {
            res.statusCode = 500;
            res.end(JSON.stringify({ ok: false, error: error.message }));
          }
        });
        server.middlewares.use('/api/render', async (req, res) => {
          if (req.method !== 'POST') {
            res.statusCode = 405;
            res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
            return;
          }

          try {
            const body = await readJsonBody(req);
            const { composition, output, formatId, scenes } = body;
            const extraArgs = formatArgs[formatId];

            if (!isSafeComposition(composition) || !isSafeOutput(output) || !extraArgs) {
              res.statusCode = 400;
              res.end(JSON.stringify({ ok: false, error: 'Invalid render request' }));
              return;
            }

            if (Array.isArray(scenes)) {
              await writeFile('src/data/scenes.js', serializeScenesFile(scenes), 'utf8');
            }

            const command = process.platform === 'win32' ? 'cmd.exe' : './node_modules/.bin/remotion';
            const args =
              process.platform === 'win32'
                ? ['/d', '/c', 'node_modules\\.bin\\remotion.cmd', 'render', 'src/remotion/index.jsx', composition, output, ...extraArgs]
                : ['render', 'src/remotion/index.jsx', composition, output, ...extraArgs];
            const child = spawn(command, args, {
              cwd: process.cwd(),
              windowsHide: true,
              shell: false,
            });

            let stdout = '';
            let stderr = '';
            let responseSent = false;
            const sendRenderResponse = (payload, statusCode = 200) => {
              if (responseSent) return;
              responseSent = true;
              res.statusCode = statusCode;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(payload));
            };

            child.stdout.on('data', (data) => {
              stdout += data.toString();
            });
            child.stderr.on('data', (data) => {
              stderr += data.toString();
            });
            child.on('error', (error) => {
              sendRenderResponse({ ok: false, code: 1, output, stdout, stderr, error: error.message }, 500);
            });
            child.on('close', (code) => {
              sendRenderResponse({
                ok: code === 0,
                code,
                output,
                stdout,
                stderr,
              });
            });
          } catch (error) {
            res.statusCode = 500;
            res.end(JSON.stringify({ ok: false, error: error.message }));
          }
        });
        server.middlewares.use('/api/save-scenes', async (req, res) => {
          if (req.method !== 'POST') {
            res.statusCode = 405;
            res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
            return;
          }

          try {
            const body = await readJsonBody(req);
            if (!Array.isArray(body.scenes)) {
              res.statusCode = 400;
              res.end(JSON.stringify({ ok: false, error: 'Invalid scenes payload' }));
              return;
            }

            await writeFile('src/data/scenes.js', serializeScenesFile(body.scenes), 'utf8');
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: true }));
          } catch (error) {
            res.statusCode = 500;
            res.end(JSON.stringify({ ok: false, error: error.message }));
          }
        });
      },
    },
  ],
  server: {
    host: '0.0.0.0',
  },
});

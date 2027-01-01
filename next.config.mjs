const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
// The admin route (admin/page.local.tsx) is only compiled when the local
// Python editor (tools/admin.py) starts the dev server with LOCAL_ADMIN=1.
const localAdmin = process.env.LOCAL_ADMIN === '1'

export default {
  devIndicators: false,
  basePath,
  ...(localAdmin && {
    pageExtensions: ['local.tsx', 'tsx', 'ts', 'jsx', 'js'],
    // Separate build folder so the local admin dev server can run alongside
    // a normal `npm run dev` without Next's single-dev-server lock conflict.
    distDir: '.next-admin',
  }),
  ...(basePath && { output: 'export', trailingSlash: true }),
}

// Static build for GitHub Pages (and any other plain file host).
// Output goes to dist/client: index.html + assets + public/ (including public/media).
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  // No server bundle: GitHub Pages only serves static files.
  nitro: false,
  tanstackStart: {
    // Server entry stays our SSR error wrapper (src/server.ts), used only while prerendering.
    server: { entry: "server" },
    // Render the page to a complete index.html at build time.
    prerender: { enabled: true, crawlLinks: true },
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Exportación estática para GitHub Pages
  output: "export",

  // Desactivar optimización de imágenes (no soportada en static export)
  images: {
    unoptimized: true,
  },

  // basePath para GitHub Pages (se configura en el workflow)
  // Se activa solo en producción vía variable de entorno
  ...(process.env.GITHUB_PAGES === "true" && {
    basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
    assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH || "",
  }),
};

export default nextConfig;

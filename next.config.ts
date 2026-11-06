import type { NextConfig } from "next";
import path from "node:path";

// BASE_PATH задається лише для статичної збірки під WordPress (npm run build:wp),
// яка кладеться у estyderm.com.ua/iv-course. Звичайний build лишається Node-сервером.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // На Hostinger оптимізація через sharp вбиває процес (ліміти пам'яті/потоків),
  // тож картинки віддаються з public як є.
  images: { unoptimized: true },
  sassOptions: {
    // Дозволяє в будь-якому .module.scss писати `@use "variables" as *;`
    // замість довгих відносних шляхів на app/styles.
    loadPaths: [path.join(__dirname, "app", "styles")],
  },
  ...(basePath && {
    output: "export",
    basePath,
    trailingSlash: true,
    env: { NEXT_PUBLIC_BASE_PATH: basePath },
  }),
};

export default nextConfig;

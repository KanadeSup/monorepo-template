/**
 * @filename: lint-staged.config.js
 * @type {import('lint-staged').Configuration}
 */

export default {
  "apps/api/**/*.{ts,tsx,js,jsx}": (files) => {
    const rel = files.join(" ");
    return rel ? [`pnpm biome check --write ${rel}`, `pnpm biome format --write ${rel}`] : [];
  },
  "apps/web/**/*.{ts,tsx,js,jsx}": (files) => {
    const rel = files.join(" ");
    return rel ? [`pnpm biome check --write ${rel}`, `pnpm biome format --write ${rel}`] : [];
  },
  "packages/**/*.{ts,tsx,js,jsx}": (files) => {
    const rel = files.join(" ");
    return rel ? [`pnpm biome check --write ${rel}`, `pnpm biome format --write ${rel}`] : [];
  },
};

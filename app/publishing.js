// Build-time settings: root-hosted private Site or a public GitHub Pages export.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const isPublicSite = process.env.NEXT_PUBLIC_SITE_AUDIENCE === 'public';
export function sitePath(path) { return `${basePath}${path}`; }

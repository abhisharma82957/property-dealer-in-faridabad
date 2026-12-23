export default function robots() { const url = process.env.NEXT_PUBLIC_SITE_URL; return { rules: { userAgent: '*', allow: '/' }, ...(url ? { sitemap: new URL('/sitemap.xml', url).href } : {}) }; }

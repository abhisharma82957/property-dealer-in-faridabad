export default function sitemap() { return process.env.NEXT_PUBLIC_SITE_URL ? [{ url: process.env.NEXT_PUBLIC_SITE_URL, changeFrequency: 'weekly', priority: 1 }] : []; }

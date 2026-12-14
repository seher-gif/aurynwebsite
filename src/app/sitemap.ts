import { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'
import { ROUTE_PAIRS } from '@/lib/i18n/routes'
import { ECOMMERCE_HUB, ECOMMERCE_PAGES, HEALTH_BASE, HEALTH_PAGES, PLATFORM_BASE, PLATFORM_PAGES } from '@/lib/sector-nav'
import { getPublishedPosts } from '@/lib/blog/data'
import { getPublishedCaseStudies } from '@/lib/case-studies/data'

const baseUrl = (process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000').replace(/\/$/, '')

function entry(path: string, opts: { lastModified?: Date; priority?: number; alternatePath?: string | null }) {
    const languages: Record<string, string> = {}
    if (path.startsWith('/en')) {
        if (opts.alternatePath) languages['tr-TR'] = `${baseUrl}${opts.alternatePath}`
        languages['en-US'] = `${baseUrl}${path}`
    } else {
        languages['tr-TR'] = `${baseUrl}${path}`
        if (opts.alternatePath) languages['en-US'] = `${baseUrl}${opts.alternatePath}`
    }

    return {
        url: `${baseUrl}${path}`,
        lastModified: opts.lastModified ?? new Date(),
        changeFrequency: 'weekly' as const,
        priority: opts.priority ?? 0.8,
        alternates: { languages },
    }
}

// Kendi rotası olan ya da başka bir sayfanın kopyası olan CMS kayıtları
const EXCLUDED_PAGE_SLUGS = new Set(['ana-sayfa', 'seo-analysis'])

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    // Statik TR/EN sayfa çiftleri (hreflang ile birlikte)
    const staticEntries: MetadataRoute.Sitemap = []
    for (const pair of ROUTE_PAIRS) {
        staticEntries.push(entry(pair.tr, { priority: pair.tr === '/' ? 1 : 0.8, alternatePath: pair.en }))
        staticEntries.push(entry(pair.en, { priority: pair.en === '/en' ? 1 : 0.8, alternatePath: pair.tr }))
    }

    // Diğer statik sayfalar (henüz İngilizce karşılığı olmayan)
    const landingRoutes = [
        '/antalya-dijital-pazarlama-ajansi',
        '/istanbul-dijital-pazarlama-ajansi',
        '/performans-pazarlama-reklam-yonetimi',
        '/dijital-strateji-buyume-danismanligi',
        '/hizmetler/chatgpt-reklamlari',
        '/hizmetler/tiktok-reklamlari',
        ECOMMERCE_HUB,
        PLATFORM_BASE,
        ...PLATFORM_PAGES.map((p) => `${PLATFORM_BASE}/${p.slug}`),
        ...ECOMMERCE_PAGES.map((p) => `${ECOMMERCE_HUB}/${p.slug}`),
        ...HEALTH_PAGES.map((p) => `${HEALTH_BASE}/${p.slug}`),
    ]
    for (const route of landingRoutes) {
        staticEntries.push(entry(route, { priority: 0.7, alternatePath: null }))
    }

    const otherStaticRoutes = [
        '/kariyer',
        '/gizlilik-politikasi',
        '/kullanim-kosullari',
        '/kvkk-aydinlatma-metni',
    ]
    for (const route of otherStaticRoutes) {
        staticEntries.push(entry(route, { priority: 0.5, alternatePath: null }))
    }

    const staticPaths = new Set(staticEntries.map((e) => new URL(e.url).pathname))

    // Blog yazıları (TR + EN)
    const blogEntries: MetadataRoute.Sitemap = []
    try {
        const [trPosts, enPosts] = await Promise.all([getPublishedPosts('tr'), getPublishedPosts('en')])
        for (const post of trPosts) {
            const alternatePath = post.otherLocaleSlug ? `/en/blog/${post.otherLocaleSlug}` : null
            blogEntries.push(entry(`/blog/${post.slug}`, { lastModified: post.updatedAt, priority: 0.6, alternatePath }))
        }
        for (const post of enPosts) {
            const alternatePath = post.otherLocaleSlug ? `/blog/${post.otherLocaleSlug}` : null
            blogEntries.push(entry(`/en/blog/${post.slug}`, { lastModified: post.updatedAt, priority: 0.6, alternatePath }))
        }
    } catch (error) {
        console.error('Failed to fetch posts for sitemap:', error)
    }

    // Vaka çalışmaları (TR + EN)
    const caseStudyEntries: MetadataRoute.Sitemap = []
    try {
        const [trCaseStudies, enCaseStudies] = await Promise.all([
            getPublishedCaseStudies('tr'),
            getPublishedCaseStudies('en'),
        ])
        for (const cs of trCaseStudies) {
            const alternatePath = cs.otherLocaleSlug ? `/en/case-studies/${cs.otherLocaleSlug}` : null
            caseStudyEntries.push(entry(`/referanslar/${cs.slug}`, { lastModified: cs.updatedAt, priority: 0.6, alternatePath }))
        }
        for (const cs of enCaseStudies) {
            const alternatePath = cs.otherLocaleSlug ? `/referanslar/${cs.otherLocaleSlug}` : null
            caseStudyEntries.push(entry(`/en/case-studies/${cs.slug}`, { lastModified: cs.updatedAt, priority: 0.6, alternatePath }))
        }
    } catch (error) {
        console.error('Failed to fetch case studies for sitemap:', error)
    }

    // Veritabanından yönetilen diğer sayfalar (Page modeli)
    let dynamicPages: MetadataRoute.Sitemap = []
    try {
        const pages = await prisma.page.findMany({
            where: { published: true },
            select: { slug: true, updatedAt: true },
        })

        dynamicPages = pages
            .map((page) => (page.slug.startsWith('/') ? page.slug.slice(1) : page.slug))
            // Zaten yukarıda eklenen rotaları ve kopya içerik üreten kayıtları tekrar eklemeyelim
            .filter((slug) => !ROUTE_PAIRS.some((p) => p.tr === `/${slug}`))
            .filter((slug) => !staticPaths.has(`/${slug}`))
            .filter((slug) => !EXCLUDED_PAGE_SLUGS.has(slug))
            .map((slug) => entry(`/${slug}`, { priority: 0.7, alternatePath: null }))
    } catch (error) {
        console.error('Failed to fetch dynamic pages for sitemap:', error)
    }

    return [...staticEntries, ...blogEntries, ...caseStudyEntries, ...dynamicPages]
}

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { LocalizedPost } from "@/lib/blog/data";
import type { RelatedLink } from "@/lib/blog/related";
import type { Locale } from "@/lib/i18n/routes";
import { sanitizeRichText } from "@/lib/security/sanitize-html";

const STRINGS = {
    tr: {
        back: "Blog'a Dön",
        blogHref: "/blog",
        dateLocale: "tr-TR",
    },
    en: {
        back: "Back to Blog",
        blogHref: "/en/blog",
        dateLocale: "en-US",
    },
};

const DEFAULT_COVER = "/blog-covers/default.svg";

function LinkList({ title, links }: { title: string; links: RelatedLink[] }) {
    if (links.length === 0) return null;
    return (
        <div>
            <h2 className="text-xl font-bold text-white mb-4 font-heading">{title}</h2>
            <ul className="space-y-3">
                {links.map((link) => (
                    <li key={link.href}>
                        <Link href={link.href} className="inline-flex items-start text-gray-300 hover:text-auryn-magenta transition-colors">
                            <ArrowRight className="mr-2 mt-1.5 h-4 w-4 flex-shrink-0 text-auryn-magenta" aria-hidden="true" />
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export function BlogPostView({ post, locale, related }: {
    post: LocalizedPost;
    locale: Locale;
    related?: { services: RelatedLink[]; posts: RelatedLink[] };
}) {
    const t = STRINGS[locale];

    return (
        <div className="bg-black min-h-screen">
            <main className="isolate">
                <div className="bg-black px-6 py-32 lg:px-8">
                    <div className="mx-auto max-w-3xl text-base leading-7 text-gray-300">
                        <Link href={t.blogHref} className="flex items-center text-sm font-semibold text-auryn-magenta mb-8 hover:text-auryn-purple transition-colors">
                            <ArrowLeft className="mr-2 h-4 w-4" /> {t.back}
                        </Link>
                        {post.category && (
                            <p className="text-base font-semibold leading-7 text-auryn-magenta">{post.category}</p>
                        )}
                        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl font-heading">{post.title}</h1>
                        <div className="mt-6 flex items-center gap-x-3 text-sm text-gray-400">
                            <time dateTime={post.createdAt.toISOString()}>
                                {post.createdAt.toLocaleDateString(t.dateLocale, { day: "numeric", month: "long", year: "numeric" })}
                            </time>
                            <span aria-hidden="true">&middot;</span>
                            <span>{post.authorName}</span>
                        </div>

                        <figure className="mt-10">
                            <Image
                                className="aspect-video rounded-xl bg-gray-900 object-cover ring-1 ring-white/10"
                                src={post.coverImage || DEFAULT_COVER}
                                alt={post.title}
                                width={1200}
                                height={675}
                                priority
                            />
                        </figure>

                        <div
                            className="mt-10 max-w-2xl prose prose-lg prose-invert prose-headings:font-heading prose-headings:text-white prose-p:text-gray-300 prose-a:text-auryn-magenta hover:prose-a:text-auryn-purple"
                            dangerouslySetInnerHTML={{ __html: sanitizeRichText(post.content) }}
                        />

                        {related && (
                            <div className="mt-16 max-w-2xl space-y-10 border-t border-white/10 pt-10">
                                <LinkList title="Bu konuda nasıl yardımcı oluyoruz?" links={related.services} />
                                <LinkList title="İlgili yazılar" links={related.posts} />
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}

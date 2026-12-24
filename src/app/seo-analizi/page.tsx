import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SeoAnalyzer } from "@/components/seo/seo-analyzer";
import { pageMetadata } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, faqSchema } from "@/lib/seo/schema";
import { SEO_ANALYSIS_FAQ, SeoAnalysisGuide } from "@/components/seo/seo-analysis-guide";

export const metadata: Metadata = pageMetadata({
    locale: "tr",
    path: "/seo-analizi",
    title: "Ücretsiz SEO Analizi ve Site SEO Testi",
    description: "Web sitenizin SEO analizini ücretsiz yapın: Google PageSpeed skorları, title, meta description, H1, görsel ve HTTPS kontrolü tek ekranda.",
});

export default function SEOAnalysisPage() {
    return (
        <div className="bg-black min-h-screen">
            <JsonLd data={breadcrumbSchema([
                { name: "Anasayfa", path: "/" },
                { name: "SEO Analizi", path: "/seo-analizi" },
            ])} />
            <JsonLd data={faqSchema(SEO_ANALYSIS_FAQ)} />
            <Header />
            <SeoAnalyzer locale="tr">
                <SeoAnalysisGuide />
            </SeoAnalyzer>
            <Footer />
        </div>
    );
}

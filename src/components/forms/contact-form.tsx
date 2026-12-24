"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PackageCheck } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n/routes";
import { PACKAGES_PATHS, PRICE_SUFFIX, formatPrice, getGroup, getPackage, packageInquiry, type ServicePackage } from "@/lib/packages";
import { getTier, type Tier } from "@/lib/sector-tiers";
import { topicTitle } from "@/lib/sector-nav";
import { planInquiry } from "@/lib/channel-planner";
import { leadSource, trackEvent } from "@/lib/analytics";

const MESSAGES = {
    tr: {
        name: "İsim en az 2 karakter olmalıdır.",
        email: "Geçerli bir e-posta adresi giriniz.",
        phone: "Size ulaşabilmemiz için telefonunuzu alan koduyla yazın.",
        message: "Kısaca ne istediğinizi yazın.",
        consent: "Devam etmek için KVKK Aydınlatma Metni'ni onaylamalısınız.",
    },
    en: {
        name: "Name must be at least 2 characters.",
        email: "Please enter a valid email address.",
        phone: "Please enter your phone number with the area code so we can reach you.",
        message: "Please tell us briefly what you need.",
        consent: "You must accept the Privacy Notice to continue.",
    },
};

function buildSchema(locale: Locale) {
    const m = MESSAGES[locale];
    return z.object({
        name: z.string().trim().min(2, m.name),
        email: z.string().trim().email(m.email),
        phone: z.string().trim().min(10, m.phone),
        company: z.string().optional(),
        subject: z.string().optional(),
        // Alt sınır api/contact/route.ts ile aynı kalmalı
        message: z.string().trim().min(2, m.message),
        kvkkConsent: z.literal(true, { message: m.consent }),
        // Honeypot field - hidden from users, filled in only by bots.
        website: z.string().max(0).optional(),
    });
}

type FormData = z.infer<ReturnType<typeof buildSchema>>;

const STRINGS = {
    tr: {
        labels: { name: "Ad Soyad", email: "E-posta", phone: "Telefon", company: "Şirket (Opsiyonel)", subject: "Konu (Opsiyonel)", message: "Mesajınız" },
        placeholders: { name: "Adınız Soyadınız", email: "ornek@sirket.com", phone: "05XX XXX XX XX", company: "Şirket Adı", subject: "Mesajınızın konusu", message: "Bize iletmek istediğiniz mesaj..." },
        consentPrefix: "",
        consentLinkLabel: "KVKK Aydınlatma Metni",
        consentSuffix: "'ni okudum ve kişisel verilerimin işlenmesini kabul ediyorum.",
        consentHref: "/kvkk-aydinlatma-metni",
        fixErrors: "Mesajınız henüz gönderilmedi. Şu alanları kontrol edin:",
        consentShort: "KVKK onayı",
        submitting: "Gönderiliyor...",
        submit: "Gönder",
        successTitle: "Mesajınız Gönderildi!",
        successBody: "En kısa sürede sizinle iletişime geçeceğiz.",
        successCta: "Yeni Mesaj Gönder",
        errorSubmit: "Mesajınız gönderilemedi. Lütfen tekrar deneyin.",
        errorGeneric: "Bir hata oluştu. Lütfen tekrar deneyin.",
        packageLabel: "Seçtiğiniz paket",
        packageInfo: "Paket içeriği mesaj alanına eklendi. Bilgilerinizi bırakın; ekibimiz sizinle doğrudan telefon veya e-posta ile iletişime geçsin.",
        packageChange: "Paketi değiştir",
        packageSuccessTitle: "Paket talebiniz bize ulaştı!",
        packageSuccessBody: "Ekibimiz en kısa sürede sizinle doğrudan iletişime geçecek.",
    },
    en: {
        labels: { name: "Full Name", email: "Email", phone: "Phone", company: "Company (Optional)", subject: "Subject (Optional)", message: "Your Message" },
        placeholders: { name: "Your full name", email: "you@company.com", phone: "+1 234 567 8900", company: "Company name", subject: "What is this about?", message: "Tell us what you need..." },
        consentPrefix: "I have read the ",
        consentLinkLabel: "Privacy Notice (KVKK)",
        consentSuffix: " and consent to the processing of my personal data.",
        consentHref: "/kvkk-aydinlatma-metni",
        fixErrors: "Your message has not been sent yet. Please check:",
        consentShort: "Privacy Notice consent",
        submitting: "Sending...",
        submit: "Send",
        successTitle: "Message Sent!",
        successBody: "We'll get back to you as soon as possible.",
        successCta: "Send Another Message",
        errorSubmit: "Your message could not be sent. Please try again.",
        errorGeneric: "Something went wrong. Please try again.",
        packageLabel: "Selected package",
        packageInfo: "The package details have been added to the message. Leave your details and our team will contact you directly by phone or email.",
        packageChange: "Change package",
        packageSuccessTitle: "We've received your package request!",
        packageSuccessBody: "Our team will contact you directly as soon as possible.",
    },
};

export function ContactForm({ locale = "tr" }: { locale?: Locale }) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [selectedPackage, setSelectedPackage] = useState<ServicePackage | null>(null);
    const [selectedTier, setSelectedTier] = useState<Tier | null>(null);
    const t = STRINGS[locale];

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(buildSchema(locale)),
    });

    const invalidProps = (field: "name" | "email" | "phone" | "message" | "kvkkConsent") =>
        errors[field] ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {};
    const errorLabels = [
        errors.name && t.labels.name,
        errors.email && t.labels.email,
        errors.phone && t.labels.phone,
        errors.message && t.labels.message,
        errors.kvkkConsent && t.consentShort,
    ].filter(Boolean);

    // Hizmet paketleri sayfasından ?paket=<id> ile gelindiyse konu ve mesajı paket içeriğiyle doldur
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const pkg = getPackage(params.get("paket"));
        if (!pkg) {
            // Sektör sayfalarından: fiyatsız paket (?paket=) ya da konu (?konu=). Bu sayfalar yalnızca Türkçe.
            if (locale !== "tr") return;
            const plan = planInquiry(params.get("plan"));
            if (plan) {
                setValue("subject", plan.subject);
                setValue("message", plan.message);
                return;
            }
            const tier = getTier(params.get("paket"));
            const topic = tier ? `${tier.name} (${tier.group})` : topicTitle(params.get("konu"));
            if (!topic) return;
            setValue("subject", `Talep: ${topic}`);
            const details = tier ? `\n\nPaket içeriği:\n${tier.features.map((f) => `- ${f}`).join("\n")}` : "";
            setValue("message", `Merhaba, ${topic} için görüşmek istiyorum.${details}\n\nWeb sitem / işletmem hakkında kısa bilgi:\n`);
            setSelectedTier(tier ?? null);
            return;
        }
        const { subject, message } = packageInquiry(pkg, locale);
        setValue("subject", subject);
        setValue("message", message);
        setSelectedPackage(pkg);
    }, [locale, setValue]);

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true);
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                // Talebi GA4'te say (kişisel veri gönderilmez)
                trackEvent("generate_lead", {
                    lead_source: leadSource(window.location.search, "iletisim"),
                });
                setIsSuccess(true);
                reset();
            } else {
                alert(t.errorSubmit);
            }
        } catch (error) {
            alert(t.errorGeneric);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            {isSuccess ? (
                <div className="text-center py-12">
                    <h3 className="text-2xl font-bold text-auryn-magenta">{selectedPackage || selectedTier ? t.packageSuccessTitle : t.successTitle}</h3>
                    <p className="mt-4 text-gray-400">{selectedPackage || selectedTier ? t.packageSuccessBody : t.successBody}</p>
                    <Button onClick={() => { setIsSuccess(false); setSelectedPackage(null); setSelectedTier(null); }} className="mt-8 bg-white/10 hover:bg-white/20 text-white border-0">
                        {t.successCta}
                    </Button>
                </div>
            ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
                    {selectedPackage && (
                        <div className="rounded-2xl border border-auryn-magenta/50 bg-auryn-magenta/10 p-5">
                            <div className="flex items-start gap-3">
                                <PackageCheck className="mt-0.5 flex-none text-auryn-magenta" style={{ width: 22, height: 22 }} aria-hidden="true" />
                                <div className="min-w-0 flex-1">
                                    <p className="text-xs font-semibold text-gray-400">{t.packageLabel}</p>
                                    <p className="mt-1 font-semibold text-white">
                                        {selectedPackage.name[locale]} · {getGroup(selectedPackage.group).title[locale]}
                                    </p>
                                    <p className="text-sm text-gray-300">
                                        {formatPrice(selectedPackage.price, locale)} {PRICE_SUFFIX[locale]}
                                    </p>
                                    <p className="mt-3 text-sm text-gray-300">{t.packageInfo}</p>
                                    <Link href={PACKAGES_PATHS[locale]} className="mt-2 inline-block text-sm font-semibold text-auryn-magenta hover:underline">
                                        {t.packageChange}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                    {selectedTier && (
                        <div className="rounded-2xl border border-auryn-magenta/50 bg-auryn-magenta/10 p-5">
                            <p className="text-xs font-semibold text-gray-400">{t.packageLabel}</p>
                            <p className="mt-1 font-semibold text-white">{selectedTier.name} · {selectedTier.group}</p>
                            <p className="mt-3 text-sm text-gray-300">{t.packageInfo}</p>
                        </div>
                    )}
                    {/* Honeypot: invisible to real users, catches bots */}
                    <input
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        {...register("website")}
                        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
                        aria-hidden="true"
                    />
                    <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                        <div>
                            <label htmlFor="name" className="block text-sm font-semibold leading-6 text-gray-200">
                                {t.labels.name}
                            </label>
                            <div className="mt-2.5">
                                <input
                                    type="text"
                                    id="name"
                                    {...register("name")}
                                    {...invalidProps("name")}
                                    className="scroll-mt-40 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-400 block w-full rounded-xl border-0 bg-gray-900/50 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-auryn-magenta/30 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-auryn-magenta sm:text-sm sm:leading-6 transition-all"
                                    placeholder={t.placeholders.name}
                                />
                                {errors.name && <p id="name-error" className="mt-1 text-sm text-red-400">{errors.name.message}</p>}
                            </div>
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-semibold leading-6 text-gray-200">
                                {t.labels.email}
                            </label>
                            <div className="mt-2.5">
                                <input
                                    type="email"
                                    id="email"
                                    {...register("email")}
                                    {...invalidProps("email")}
                                    className="scroll-mt-40 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-400 block w-full rounded-xl border-0 bg-gray-900/50 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-auryn-magenta/30 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-auryn-magenta sm:text-sm sm:leading-6 transition-all"
                                    placeholder={t.placeholders.email}
                                />
                                {errors.email && <p id="email-error" className="mt-1 text-sm text-red-400">{errors.email.message}</p>}
                            </div>
                        </div>
                        <div>
                            <label htmlFor="phone" className="block text-sm font-semibold leading-6 text-gray-200">
                                {t.labels.phone}
                            </label>
                            <div className="mt-2.5">
                                <input
                                    type="tel"
                                    id="phone"
                                    {...register("phone")}
                                    {...invalidProps("phone")}
                                    className="scroll-mt-40 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-400 block w-full rounded-xl border-0 bg-gray-900/50 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-auryn-magenta/30 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-auryn-magenta sm:text-sm sm:leading-6 transition-all"
                                    placeholder={t.placeholders.phone}
                                />
                                {errors.phone && <p id="phone-error" className="mt-1 text-sm text-red-400">{errors.phone.message}</p>}
                            </div>
                        </div>
                        <div>
                            <label htmlFor="company" className="block text-sm font-semibold leading-6 text-gray-200">
                                {t.labels.company}
                            </label>
                            <div className="mt-2.5">
                                <input
                                    type="text"
                                    id="company"
                                    {...register("company")}
                                    className="scroll-mt-40 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-400 block w-full rounded-xl border-0 bg-gray-900/50 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-auryn-magenta/30 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-auryn-magenta sm:text-sm sm:leading-6 transition-all"
                                    placeholder={t.placeholders.company}
                                />
                            </div>
                        </div>
                        <div className="sm:col-span-2">
                            <label htmlFor="subject" className="block text-sm font-semibold leading-6 text-gray-200">
                                {t.labels.subject}
                            </label>
                            <div className="mt-2.5">
                                <input
                                    type="text"
                                    id="subject"
                                    {...register("subject")}
                                    className="scroll-mt-40 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-400 block w-full rounded-xl border-0 bg-gray-900/50 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-auryn-magenta/30 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-auryn-magenta sm:text-sm sm:leading-6 transition-all"
                                    placeholder={t.placeholders.subject}
                                />
                            </div>
                        </div>
                        <div className="sm:col-span-2">
                            <label htmlFor="message" className="block text-sm font-semibold leading-6 text-gray-200">
                                {t.labels.message}
                            </label>
                            <div className="mt-2.5">
                                <textarea
                                    id="message"
                                    rows={selectedPackage || selectedTier ? 12 : 4}
                                    {...register("message")}
                                    {...invalidProps("message")}
                                    className="scroll-mt-40 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-400 block w-full rounded-xl border-0 bg-gray-900/50 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-auryn-magenta/30 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-auryn-magenta sm:text-sm sm:leading-6 transition-all resize-none"
                                    placeholder={t.placeholders.message}
                                />
                                {errors.message && <p id="message-error" className="mt-1 text-sm text-red-400">{errors.message.message}</p>}
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 flex items-start gap-3">
                        <input
                            type="checkbox"
                            id="kvkkConsent"
                            {...register("kvkkConsent")}
                            {...invalidProps("kvkkConsent")}
                            className="scroll-mt-40 mt-1 h-4 w-4 rounded border-gray-500 bg-gray-900/50 text-auryn-magenta focus:ring-auryn-magenta"
                        />
                        <label htmlFor="kvkkConsent" className="text-sm text-gray-400">
                            {t.consentPrefix}
                            <a href={t.consentHref} target="_blank" rel="noopener noreferrer" className="text-auryn-magenta hover:underline">
                                {t.consentLinkLabel}
                            </a>
                            {t.consentSuffix}
                        </label>
                    </div>
                    {errors.kvkkConsent && <p id="kvkkConsent-error" className="text-sm text-red-400">{errors.kvkkConsent.message}</p>}
                    <div className="mt-10">
                        {errorLabels.length > 0 && (
                            <p role="alert" className="mb-4 rounded-xl border border-red-400/50 bg-red-500/10 p-4 text-sm text-red-300">
                                {t.fixErrors} <strong>{errorLabels.join(", ")}</strong>
                            </p>
                        )}
                        <Button type="submit" className="w-full bg-gradient-to-r from-auryn-magenta to-auryn-purple hover:opacity-90 text-white border-0 h-12 rounded-xl text-base font-semibold transition-transform hover:scale-[1.02]" disabled={isSubmitting}>
                            {isSubmitting ? t.submitting : t.submit}
                        </Button>
                    </div>
                </form>
            )}
        </>
    );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { PLAN_BUDGETS, PLAN_GOALS, PLAN_SECTORS, buildPlan, type PlanBudget, type PlanGoal, type PlanSector } from "@/lib/channel-planner";
import { platformLinks } from "@/lib/sector-nav";

function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: Record<T, string>; value: T; onChange: (v: T) => void }) {
    return (
        <fieldset>
            <legend className="mb-3 text-sm font-semibold text-gray-300">{label}</legend>
            <div className="flex flex-wrap gap-2">
                {(Object.keys(options) as T[]).map((key) => (
                    <button
                        key={key}
                        type="button"
                        aria-pressed={value === key}
                        onClick={() => onChange(key)}
                        className={`rounded-full border px-4 py-2 text-sm transition-colors ${value === key ? "border-auryn-magenta bg-auryn-magenta text-white" : "border-white/15 text-gray-300 hover:border-auryn-magenta/60"}`}
                    >
                        {options[key]}
                    </button>
                ))}
            </div>
        </fieldset>
    );
}

export function ChannelPlanner() {
    const [sector, setSector] = useState<PlanSector>("eticaret");
    const [goal, setGoal] = useState<PlanGoal>("donusum");
    const [budget, setBudget] = useState<PlanBudget>("dusuk");
    const plan = buildPlan(sector, goal, budget);

    return (
        <section id="kanal-secici" className="relative z-10 py-20 scroll-mt-24">
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-10">
                    <p className="text-base font-semibold text-auryn-magenta">Kanal Seçici</p>
                    <h2 className="mt-2 text-3xl md:text-4xl font-bold text-white">Reklam bütçeniz hangi kanala gitmeli?</h2>
                    <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Üç soruyu yanıtlayın, önerilen kanalları hemen görün. Kayıt veya e-posta istemez.</p>
                </div>
                <div className="grid gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-gray-900/80 to-black p-6 md:p-10 lg:grid-cols-2">
                    <div className="space-y-7">
                        <Choice label="Sektörünüz" options={PLAN_SECTORS} value={sector} onChange={setSector} />
                        <Choice label="Öncelikli hedefiniz" options={PLAN_GOALS} value={goal} onChange={setGoal} />
                        <Choice label="Aylık reklam bütçeniz" options={PLAN_BUDGETS} value={budget} onChange={setBudget} />
                    </div>
                    <div aria-live="polite">
                        <h3 className="text-sm font-semibold text-gray-300 mb-3">Öncelik sırasıyla önerimiz</h3>
                        <ol className="space-y-3">
                            {plan.channels.map((c, i) => (
                                <li key={c.name}>
                                    <Link href={c.href} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 hover:border-auryn-magenta/60 transition-colors">
                                        <span className="font-bold text-auryn-magenta">{i + 1}</span>
                                        <span>
                                            <span className="block font-semibold text-white">{c.name}</span>
                                            <span className="block text-sm text-gray-400">{c.why}</span>
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ol>
                        {plan.notes.map((n) => <p key={n} className="mt-3 text-sm text-gray-400">{n}</p>)}
                        <Link
                            href={`/iletisim?plan=${sector}.${goal}.${budget}#form`}
                            className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-auryn-magenta to-auryn-purple px-6 py-3 font-semibold text-white hover:opacity-90"
                        >
                            Bu planı uzmanla netleştir
                            <ArrowRight className="h-5 w-5" aria-hidden="true" />
                        </Link>
                        <p className="mt-2 text-xs text-gray-500">Genel kurallara dayalı bir ön öneridir; sonuç garantisi değildir.</p>
                    </div>
                </div>
                <ul className="mt-8 flex flex-wrap justify-center gap-3" aria-label="Yönettiğimiz diğer reklam platformları">
                    {platformLinks().map((p) => (
                        <li key={p.href}>
                            <Link href={p.href} className="block rounded-full border border-white/10 px-4 py-2 text-sm text-gray-400 hover:border-auryn-magenta hover:text-white">
                                {p.title}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

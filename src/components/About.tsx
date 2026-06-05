"use client";

import { useApp } from "./providers";
import { ui, t } from "@/lib/i18n";
import type { Profile } from "@/lib/types";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SparkleIcon, CodeIcon, BriefcaseIcon } from "./icons";

export function About({ profile }: { profile: Profile }) {
  const { locale } = useApp();

  const cards = [
    {
      icon: <CodeIcon />,
      title: { en: "Clean, scalable code", ar: "كود نظيف وقابل للتوسّع" },
      body: {
        en: "React, Next.js & TypeScript with an eye for maintainable architecture.",
        ar: "React و Next.js و TypeScript مع اهتمام ببنية قابلة للصيانة.",
      },
    },
    {
      icon: <SparkleIcon />,
      title: { en: "User-centric design", ar: "تصميم متمحور حول المستخدم" },
      body: {
        en: "Responsive, accessible interfaces that feel great on every device.",
        ar: "واجهات متجاوبة وسهلة الوصول تعمل بكفاءة على كل جهاز.",
      },
    },
    {
      icon: <BriefcaseIcon />,
      title: { en: "Business-aware", ar: "إدراك لاحتياجات الأعمال" },
      body: {
        en: "A BIS degree that turns complex requirements into technical solutions.",
        ar: "شهادة في نظم المعلومات تحوّل المتطلّبات المعقّدة إلى حلول تقنية.",
      },
    },
  ];

  return (
    <section id="about" className="container-px mx-auto max-w-6xl scroll-mt-20 py-20 md:py-28">
      <SectionHeading
        eyebrow="01"
        title={t(ui.sections.aboutTitle, locale)}
      />
      <div className="grid gap-10 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <p className="text-lg leading-relaxed text-foreground/90">
            {t(profile.summary, locale)}
          </p>
        </Reveal>
        <div className="grid gap-4 lg:col-span-2">
          {cards.map((c, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="card flex items-start gap-4 p-5 transition-colors hover:border-accent">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                  {c.icon}
                </span>
                <div>
                  <h3 className="font-semibold">{t(c.title, locale)}</h3>
                  <p className="mt-1 text-sm text-muted">{t(c.body, locale)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

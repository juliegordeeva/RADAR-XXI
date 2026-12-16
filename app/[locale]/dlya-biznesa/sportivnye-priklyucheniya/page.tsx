import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary } from "@/lib/dictionary";
import { isLocale } from "@/lib/i18n";
import { loc } from "@/lib/age";
import { pageMetadata } from "@/lib/metadata";
import { EditorialHero } from "@/components/sections/EditorialHero";
import { Section } from "@/components/ui/Section";
import { BusinessForm } from "@/components/forms/BusinessForm";
import { Button } from "@/components/ui/Button";
import { BrochureLink } from "@/components/ui/BrochureLink";
import { officeDay, sportsDay } from "@/content/b2b";

export const dynamic = "force-static";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({
    locale,
    path: "/dlya-biznesa/sportivnye-priklyucheniya",
    title:
      locale === "ru"
        ? "Спортивные приключения для сотрудников с детьми в Москве | RADAR KIDS"
        : "Corporate family sports adventures in Moscow | RADAR KIDS",
    description:
      locale === "ru"
        ? "Корпоративный семейный спортивный день в парках и усадьбах Москвы. Обсудите программу, состав участников и расчёт с организаторами RADAR KIDS."
        : "Corporate sports events for employees with children in Moscow’s parks and estates. Discuss the programme, participants and quote with RADAR KIDS.",
  });
}

export default async function SportsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDictionary(locale);

  return (
    <>
      <EditorialHero
        variant="scene"
        className="sports-page-hero"
        eyebrow={d.nav.b2b}
        title={loc(sportsDay.title, locale)}
        intro={loc(sportsDay.subtitle, locale)}
        image="scenes/family-map"
      >
        <Button href="#zayavka">
          {loc(sportsDay.formTitle, locale)} →
        </Button>
        <BrochureLink program="sportivnye-priklyucheniya" locale={locale} />
      </EditorialHero>
      <Section alt>
        <h2 className="section-heading">{loc(sportsDay.howTitle, locale)}</h2>
        <div className="editorial-three mt-8">
          {sportsDay.steps.map((step, i) => (
            <article key={step.title.ru}>
              <span className="editorial-number">0{i + 1}</span>
              <h3>{loc(step.title, locale)}</h3>
              <p className="mt-4">{loc(step.text, locale)}</p>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-[65ch]">{loc(sportsDay.quoteNote, locale)}</p>
      </Section>
      <Section>
        <div className="editorial-split items-start">
          <div>
            <h2 className="section-heading">
              {locale === "ru" ? "Опыт команды" : "Team experience"}
            </h2>
            <ul className="space-y-3">
              {officeDay.team[locale].qualifications.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section id="zayavka" alt>
        <h2 className="section-heading">{loc(sportsDay.formTitle, locale)}</h2>
        <BusinessForm locale={locale} dict={d} variant="sports" />
      </Section>
    </>
  );
}

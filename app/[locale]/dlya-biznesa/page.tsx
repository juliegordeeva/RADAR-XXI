import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { BrochureLink } from "@/components/ui/BrochureLink";
import { EditorialHero } from "@/components/sections/EditorialHero";
import { BrandArt } from "@/components/ui/BrandArt";
import { Section } from "@/components/ui/Section";
import { AnchoredDetails } from "@/components/ui/AnchoredDetails";
import { BusinessForm } from "@/components/forms/BusinessForm";
import { b2bHub } from "@/content/b2b";
import { getDictionary } from "@/lib/dictionary";
import { isLocale } from "@/lib/i18n";
import { loc } from "@/lib/age";
import { assetPath } from "@/lib/asset";
import { localePath } from "@/lib/locale-path";
import { pageMetadata } from "@/lib/metadata";

export const dynamic = "force-static";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/dlya-biznesa",
    title: dict.meta.b2bTitle,
    description: dict.meta.b2bDescription,
  });
}

export default async function BusinessPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <EditorialHero
        variant="business"
        eyebrow={dict.style03.businessLabel}
        title={dict.style03.b2bTitle}
        intro={loc(b2bHub.subtitle, locale)}
        image="scenes/office-day"
      >
        <div>
          <Button href="#zayavka">{loc(b2bHub.cta, locale)} →</Button>
        </div>
      </EditorialHero>
      <Section>
        <div className="editorial-programs">
          {([
            {
              title: b2bHub.officeTitle,
              text: b2bHub.officeText,
              cta: b2bHub.officeCta,
              path: "office-day",
              image: "scenes/office-day",
            },
            {
              title: b2bHub.sportsTitle,
              text: b2bHub.sportsText,
              cta: b2bHub.sportsCta,
              path: "sportivnye-priklyucheniya",
              image: "scenes/family-map",
            },
          ] as const).map((item, i) => (
            <article
              key={item.path}
              className={`editorial-split editorial-feature ${i === 1 ? "reverse" : ""}`}
            >
              <div>
                <span className="editorial-number">0{i + 1}</span>
                <h2 className="section-heading">{loc(item.title, locale)}</h2>
                <p className="mb-6">{loc(item.text, locale)}</p>
                <Button href={localePath(locale, `/dlya-biznesa/${item.path}`)}>
                  {loc(item.cta, locale)} →
                </Button>
                <BrochureLink program={item.path} locale={locale} />
              </div>
              <figure>
                <BrandArt name={item.image} />
              </figure>
            </article>
          ))}
        </div>
        <div className="mt-12">
          <p className="editorial-label">{loc(b2bHub.otherOffers, locale)}</p>
          <div className="mt-4 flex flex-wrap gap-6">
            <Link
              className="text-link"
              href={localePath(locale, "/dlya-biznesa/family-hikes")}
            >
              {locale === "ru" ? "Семейные походы" : "Family hikes"} →
            </Link>
            <Link
              className="text-link"
              href={localePath(locale, "/dlya-biznesa/ezhednevnik")}
            >
              {locale === "ru" ? "Корпоративный ежедневник" : "Corporate diary"} →
            </Link>
          </div>
        </div>
        <p className="mt-10 max-w-[65ch] material-summary">
          {loc(b2bHub.boundary, locale)}{" "}
        </p>
      </Section>
      <Section>
        <Link
          className="text-link"
          href={localePath(locale, "/universitet?from=office-day")}
        >
          {dict.journey.corporateLink}
        </Link>
      </Section>
      <Section id="zayavka" alt>
        <div className="editorial-split items-start">
          <div>
            <p className="editorial-label">{dict.nav.contacts}</p>
            <h2 className="section-heading">{loc(b2bHub.formTitle, locale)}</h2>
            <p>{dict.redesign.preparedNote}</p>
          </div>
          <BusinessForm locale={locale} dict={dict} variant="general" />
        </div>
        <div className="mt-10 max-w-[36rem]">
          <AnchoredDetails
            anchor="qr"
            title={loc(b2bHub.qrTitle, locale)}
          >
            <div className="mt-6 space-y-4">
              <div className="max-w-[min(100%,22rem)] bg-white p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath("/qr/RADAR_KIDS_QR.svg")}
                  alt={loc(b2bHub.qrTitle, locale)}
                  width={820}
                  height={820}
                  className="aspect-square w-full"
                />
              </div>
              <p>
                <Link
                  href={localePath(locale, "/dlya-biznesa")}
                  className="text-link"
                >
                  {loc(b2bHub.qrPrograms, locale)} →
                </Link>
              </p>
              <p>
                <a
                  href={assetPath("/events/RADAR_KIDS_Vizitka.html")}
                  className="text-link"
                >
                  {loc(b2bHub.qrCard, locale)} →
                </a>
              </p>
            </div>
          </AnchoredDetails>
        </div>
      </Section>
    </>
  );
}

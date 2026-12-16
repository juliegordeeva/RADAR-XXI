import { assetPath } from "@/lib/asset";
import type { Locale } from "@/lib/i18n";

const brochures = {
  "office-day": {
    ru: { file: "office-ru.html", label: "Буклет «Офисные приключения»" },
    en: { file: "office-uae.html", label: "Office Adventures brochure for UAE teams" },
  },
  "sportivnye-priklyucheniya": {
    ru: { file: "sports-ru.html", label: "Буклет «Спортивные приключения»" },
    en: null,
  },
};

export function BrochureLink({
  program,
  locale,
}: {
  program: keyof typeof brochures;
  locale: Locale;
}) {
  const brochure = brochures[program][locale];
  if (!brochure) return null;

  return (
    <div className="mt-3">
      <a className="text-link" href={assetPath(`/brochures/${brochure.file}`)}>
        {brochure.label} <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}

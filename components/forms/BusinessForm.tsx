import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import { ContactPanel } from "@/components/forms/ContactPanel";
export type BusinessFormVariant =
  | "general"
  | "office"
  | "sports"
  | "hikes"
  | "diary";
export function BusinessForm({
  locale,
  variant,
  productName,
}: {
  locale: Locale;
  dict: Dictionary;
  variant: BusinessFormVariant;
  productName?: string;
}) {
  const names = {
    general: ["Корпоративные программы", "Corporate programmes"],
    office: ["Офисные приключения", "Office adventures"],
    sports: ["Спортивные приключения в Москве", "Sports adventures in Moscow"],
    hikes: ["Семейный поход", "Family hike"],
    diary: ["Корпоративный ежедневник", "Corporate diary"],
  };
  const sportsNote =
    locale === "ru"
      ? "Напишите, из какой вы компании, когда хотите провести спортивный день и сколько примерно будет взрослых и детей. Укажите возраст детей. Если дата или состав группы ещё уточняются, можно обратиться уже сейчас."
      : "Tell us your company, when you would like the sports day, and roughly how many adults and children will take part. Include the children’s ages. If the date or group is still being confirmed, you can write now.";
  return (
    <ContactPanel
      locale={locale}
      kind="corporate"
      context={productName ?? names[variant][locale === "ru" ? 0 : 1]}
      note={variant === "sports" ? sportsNote : undefined}
    />
  );
}

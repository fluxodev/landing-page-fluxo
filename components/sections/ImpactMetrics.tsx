import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";
import { getExperienceCopy } from "@/content/localized";
import { type ImpactMetric } from "@/content/company-experiences";
import MetricCard from "@/components/ui/MetricCard";

/** Section layout consumes shared metric presentation and optical surface. */
export default function ImpactMetrics({ items, locale = DEFAULT_LOCALE }: { items: readonly ImpactMetric[]; locale?: Locale }) {
  const copy = getExperienceCopy(locale);
  if (!items.length) return null;
  return <div className="flow-impact" role="group" aria-label={copy.impactTitle}>
    <div className="flow-impact__grid">{items.map((item) => <MetricCard key={item.id} metric={item} />)}</div>
  </div>;
}

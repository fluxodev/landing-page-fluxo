import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";
import { getExperienceCopy } from "@/content/localized";
import Image from "next/image";
import BrandLogo from "@/components/brand/BrandLogo";
import MineralOrbit from "@/components/ui/MineralOrbit";
import { canShowExperienceAsset, isAuthorized, type CompanyExperience } from "@/content/company-experiences";
import type { PublicationStage } from "@/content/types";
import type { ReactNode } from "react";

/** Server presenter: the same approved identity serves both the wheel and the banner fallback. */
export default function CompanyCloud({ items, stage = "published", heading, locale = DEFAULT_LOCALE }: { items: readonly CompanyExperience[]; stage?: PublicationStage; heading?: ReactNode; locale?: Locale }) {
  const copy = getExperienceCopy(locale);
  return <MineralOrbit id="empresas-orbita" label={copy.label} labels={copy} heading={heading} hub={<BrandLogo key="hub" variant="symbol" locale={locale} />}
    items={items.map((item) => {
      const logo = item.logo && canShowExperienceAsset(item.logo, stage) ? item.logo : undefined;
      const photo = item.image && canShowExperienceAsset(item.image, stage) ? item.image : undefined;
      const visual = logo ? <Image key={item.id} src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} sizes="164px" /> : <span key={item.id} className="mineral-orbit__name">{item.name}</span>;
      return {
        id: item.id, name: item.name, surface: logo?.surface, visual,
        information: <article key={item.id} className="company-info">
          <div className={`company-info__banner ${photo ? "" : "company-info__banner--logo"}`} data-surface={logo?.surface || "light"}>
            {photo ? <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="400px" /> : visual}
          </div>
          <div className="company-info__body">
            <h3>{item.name}</h3>
            {item.description && <p className="mineral-orbit__description">{item.description}</p>}
            {(item.segment || item.relationship?.status === "approved") && <dl>{item.segment && <div><dt>{copy.segment}</dt><dd>{item.segment}</dd></div>}{item.relationship?.status === "approved" && <div><dt>{copy.relationship}</dt><dd>{item.relationship.label}</dd></div>}</dl>}
            {item.link && isAuthorized(item.link.authorization) && /^https:\/\//.test(item.link.href) && <a href={item.link.href}>{item.link.label} <span aria-hidden="true">↗</span></a>}
          </div>
        </article>,
      };
    })} />;
}

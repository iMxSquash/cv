import { CvIcon } from "@/components/icons/CvIcon";
import { IssuerLogo } from "@/components/icons/IssuerLogo";
import { Card } from "@/components/ui/Card";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { OrbAnchor } from "@/components/ui/OrbAnchor";
import { MonthTime } from "@/components/ui/Period";
import type { Certification } from "@/lib/cv/types";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

function CertificationCard({
  certification,
  validUntil,
  locale,
}: {
  certification: Certification;
  validUntil: string;
  locale: Locale;
}) {
  return (
    // Padding lives on the link so the whole card is clickable and the focus ring hugs its radius.
    <Card as="li" className="p-0! md:last:odd:col-span-2">
      <ExternalLink
        href={certification.url}
        locale={locale}
        className="group flex h-full min-h-11 items-center gap-4 rounded-2xl p-5"
      >
        <IssuerLogo issuer={certification.issuer_key} className="size-12 rounded-xl" />
        <div className="min-w-0 flex-1">
          <h3 className="font-medium underline-offset-4 pointer-fine:group-hover:underline">
            {certification.name}
          </h3>
          <p className="mt-1 text-caption text-text-muted">
            {certification.issuer}
            {" · "}
            <MonthTime date={certification.issued_on} locale={locale} />
            {certification.expires_on && (
              <>
                {`, ${validUntil} `}
                <MonthTime date={certification.expires_on} locale={locale} />
              </>
            )}
          </p>
        </div>
        <CvIcon name="external" className="size-5 shrink-0 text-text-muted" />
      </ExternalLink>
    </Card>
  );
}

interface CertificationListProps {
  certifications: Certification[];
  locale: Locale;
}

export function CertificationList({ certifications, locale }: CertificationListProps) {
  if (certifications.length === 0) return null;
  const t = getMessages(locale).certifications;

  return (
    <>
      <h2 className="mt-20 title-section">
        {t.title}
        <OrbAnchor />
      </h2>
      <ul data-experience-cards className="mt-10 grid gap-4 md:grid-cols-2">
        {certifications.map((certification) => (
          <CertificationCard
            key={certification.id}
            certification={certification}
            validUntil={t.validUntil}
            locale={locale}
          />
        ))}
      </ul>
    </>
  );
}

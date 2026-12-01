import { hasCitySpecificPartnerLink, tripPartnerLink, TRIP_AFFILIATE_LINKS_ENABLED, type PartnerLinkKind } from '../data/partner-links';
import { useI18n } from '../i18n';
import { ExternalLink } from './ExternalLink';

export function PartnerLink({ kind, cityId }: { kind: PartnerLinkKind; cityId?: string }) {
  const { t, lang } = useI18n();
  if (!TRIP_AFFILIATE_LINKS_ENABLED) return null;
  const hasCityTarget = hasCitySpecificPartnerLink(kind, cityId);
  const hint = hasCityTarget
    ? kind === 'hotel' ? t.partners.hints.hotelCity : t.partners.hints.toursCity
    : t.partners.hints[kind];
  return (
    <aside className="partner-link" data-testid={`partner-${kind}`}>
      <ExternalLink href={tripPartnerLink(lang, kind, cityId)} className="partner-link-action" rel="sponsored">
        {t.partners[kind]}
      </ExternalLink>
      <small className="muted partner-link-context">{hint}</small>
      <small className="muted partner-link-disclosure">{t.partners.disclosure}</small>
    </aside>
  );
}

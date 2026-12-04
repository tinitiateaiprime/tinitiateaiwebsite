import Link from 'next/link';

/** The approved compact AI Slingshot; no pricing or checkout mutation. */
export function OfferBadge({ onClick }: { onClick?: () => void }) {
  return <Link href="/request-callback?course=50%25%20OFF%20Offer" className="ai-slingshot-offer" data-ai-slingshot="true" aria-label="50% OFF — ask about offer eligibility" title="50% OFF — ask about offer eligibility" onClick={onClick}>
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcSet="/offers/ai-slingshot-static.svg" />
      {/* eslint-disable-next-line @next/next/no-img-element -- animated local SVG, with a reduced-motion alternative */}
      <img src="/offers/ai-slingshot.svg" alt="" width={164} height={102} />
    </picture>
  </Link>;
}

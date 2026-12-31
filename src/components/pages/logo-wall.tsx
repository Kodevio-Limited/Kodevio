/* eslint-disable @next/next/no-img-element */

/*
 * Company logo wall — shared by About, AI Capabilities and UI/UX Design.
 * 4 × 2 white cards (392 × 192, 5px gaps) with the exact Figma logo insets.
 */
type LogoPart = { src: string; style: { top: string; left: string; width: string; height: string } };
type LogoCard = { parts: LogoPart[] };

const CARD_4_ICON: LogoPart = {
  src: "/contact/logos/logo-4b.svg",
  style: { top: "17.71%", left: "30.61%", width: "38.68%", height: "44.52%" },
};

const LOGO_CARDS: LogoCard[] = [
  { parts: [{ src: "/contact/logos/logo-1.svg", style: { top: "7.81%", left: "30.61%", width: "38.54%", height: "84.47%" } }] },
  { parts: [{ src: "/contact/logos/logo-2.svg", style: { top: "9.34%", left: "28.39%", width: "42.98%", height: "81.42%" } }] },
  { parts: [{ src: "/contact/logos/logo-3.svg", style: { top: "7.29%", left: "31.12%", width: "37.54%", height: "85.45%" } }] },
  {
    parts: [
      CARD_4_ICON,
      { src: "/contact/logos/logo-4a.svg", style: { top: "69.09%", left: "30.87%", width: "38.17%", height: "12.88%" } },
    ],
  },
  { parts: [{ src: "/contact/logos/logo-5.svg", style: { top: "10.42%", left: "36.22%", width: "27.36%", height: "79.29%" } }] },
  { parts: [{ src: "/contact/logos/logo-6.svg", style: { top: "14.92%", left: "32.91%", width: "33.94%", height: "70.26%" } }] },
  { parts: [{ src: "/contact/logos/logo-7.svg", style: { top: "9.9%", left: "32.65%", width: "34.66%", height: "80.13%" } }] },
  { parts: [{ src: "/contact/logos/logo-8.svg", style: { top: "5.73%", left: "32.91%", width: "34.19%", height: "88.44%" } }] },
];

export default function LogoWall({
  captionPosition = "top",
  className = "",
}: {
  captionPosition?: "top" | "bottom";
  className?: string;
}) {
  const caption = (
    <p className="text-center font-['Satoshi'] text-[16px] leading-[1.4] font-medium text-[#989898] sm:text-[20px]">
      Chosen by 105+ SaaS Startups and Product Teams
    </p>
  );

  return (
    <section aria-label="Trusted by SaaS startups and product teams" className={`w-full bg-[#f8f8f8] ${className}`}>
      <div className="mx-auto flex w-full max-w-[1583px] flex-col px-5 sm:px-8 lg:px-0">
        {captionPosition === "top" ? <div className="mb-[29px]">{caption}</div> : null}
        <div className="grid w-full grid-cols-2 gap-[5px] sm:grid-cols-4">
          {LOGO_CARDS.map((card, i) => (
            <div key={i} className="relative aspect-[392/192] overflow-hidden rounded-[12px] border border-[#e9e9e9] bg-white shadow-[0_10px_24px_rgba(0,0,0,0.035)]">
              {card.parts.map((part) => (
                <span key={part.src} className="absolute block" style={part.style}>
                  <img src={part.src} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-contain" />
                </span>
              ))}
            </div>
          ))}
        </div>
        {captionPosition === "bottom" ? <div className="mt-[29px]">{caption}</div> : null}
      </div>
    </section>
  );
}

import Image from "next/image";

/*
 * Navbar brand lockup — the actual Kodevio artwork (Assets/Ceo Taking) with
 * the fluted-glass sheen from Figma "Glass effect 2" (1741:77246) masked to
 * the wordmark so the highlight only plays across the letters and mark.
 */
export default function KodevioGlassLogo({
  className = "",
  priority = true,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <span className={`kodevio-glass-logo inline-block shrink-0 align-middle ${className}`}>
      <Image
        src="/navbar/kodevio-logo.webp"
        alt="Kodevio"
        width={1024}
        height={241}
        priority={priority}
        sizes="(max-width: 640px) 180px, 251px"
        className="kodevio-glass-logo__img"
      />
      <span aria-hidden="true" className="kodevio-glass-logo__glass" />
    </span>
  );
}

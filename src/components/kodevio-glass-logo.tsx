import Image from "next/image";

/*
 * Navbar brand lockup — the actual Kodevio artwork (Assets/Ceo Taking),
 * with the fluted-glass sheen from Figma "Glass effect 2" (1741:77246)
 * masked to the wordmark. `variant="light"` is white for dark headers;
 * `variant="dark"` is charcoal for light service pages.
 */
export default function KodevioGlassLogo({
  className = "",
  priority = true,
  variant = "light",
}: {
  className?: string;
  priority?: boolean;
  variant?: "light" | "dark";
}) {
  const dark = variant === "dark";
  return (
    <span
      className={`kodevio-glass-logo ${dark ? "kodevio-glass-logo--dark" : ""} inline-block shrink-0 align-middle ${className}`}
    >
      <Image
        src={dark ? "/navbar/kodevio-logo-dark.webp" : "/navbar/kodevio-logo-white.webp"}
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

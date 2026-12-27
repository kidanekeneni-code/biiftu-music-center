import { useLang } from "@/lib/i18n";
import { usePalette } from "@/lib/palette";

/** Gold theme shows the real gold logo. Other palettes recolour the same
 *  transparent logo shape to the palette accent (CSS mask in styles.css). */
export function LogoMark({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  const { t } = useLang();
  const { palette } = usePalette();
  if (palette !== "gold") {
    return (
      <span
        role="img"
        aria-label={t("logo.alt")}
        className={`logo-mask logo-pulse shrink-0 ${className}`}
      />
    );
  }
  return (
    <img
      src="/images/logo-transparent.png"
      alt={t("logo.alt")}
      width={512}
      height={512}
      className={`logo-pulse object-contain ${className}`}
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}

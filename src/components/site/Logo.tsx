import { useLang } from "@/lib/i18n";

export function LogoMark({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  const { t } = useLang();
  return (
    <img src="/images/logo-transparent.png" alt={t("logo.alt")} width={1024} height={1024}
      className={`object-contain ${className}`} fetchPriority={priority ? "high" : "auto"} />
  );
}

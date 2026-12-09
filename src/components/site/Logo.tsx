export function LogoMark({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <img src="/images/logo-transparent.png" alt="Biiftu Music Center logo" width={1024} height={1024}
      className={`object-contain ${className}`} fetchPriority={priority ? "high" : "auto"} />
  );
}

/**
 * Skeleton plein écran affiché pendant le chargement d'un chunk de route.
 * Discret, accessible (role=status) et conforme au design system.
 */
export const RouteFallback = () => (
  <div
    role="status"
    aria-live="polite"
    aria-label="Chargement de la page"
    className="flex min-h-[60vh] items-center justify-center"
  >
    <div className="flex items-center gap-3 text-muted-foreground">
      <span className="size-2 animate-pulse rounded-full bg-primary" />
      <span className="text-xs uppercase tracking-[0.3em]">Chargement…</span>
    </div>
  </div>
);

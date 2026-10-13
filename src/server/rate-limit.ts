import "server-only";

// Limite en mémoire : suffisante contre un envoi en rafale depuis une même IP.
// Sur Vercel, chaque instance garde son propre compteur : c'est une protection
// « au mieux », pas une garantie stricte (il faudrait un stockage partagé).
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);

  if (recent.length >= limit) {
    hits.set(key, recent);
    return true;
  }

  recent.push(now);
  hits.set(key, recent);
  return false;
}

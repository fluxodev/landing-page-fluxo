const DEFAULT_PRODUCTION_ORIGINS = [
  "https://sejafluxo.com",
  "https://www.sejafluxo.com",
];

export interface RateLimitDecision {
  allowed: boolean;
  retryAfterSeconds: number;
}

export interface ContactRateLimiter {
  check(key: string, nowMs?: number): RateLimitDecision;
}

export interface MemoryRateLimiterOptions {
  windowMs?: number;
  maxRequests?: number;
  maxTrackedKeys?: number;
}

interface BucketEntry {
  count: number;
  resetAtMs: number;
}

/**
 * Rate limiter best-effort em memória de processo.
 *
 * IMPORTANTE (Vercel / Serverless):
 * Este limitador mitiga rajadas sequenciais que atinjam a mesma instância aquecida,
 * mas NÃO constitui controle distribuído global entre múltiplas instâncias serverless
 * ou cold starts. Para proteção distribuída em produção, combinar com Vercel WAF
 * Rate Limiting ou armazenamento externo compartilhado (ex.: Upstash Redis / Vercel KV).
 */
export function createMemoryRateLimiter(
  options: MemoryRateLimiterOptions = {},
): ContactRateLimiter {
  const windowMs = options.windowMs ?? 10 * 60 * 1_000; // 10 minutos
  const maxRequests = options.maxRequests ?? 5;
  const maxTrackedKeys = options.maxTrackedKeys ?? 1_000;
  const buckets = new Map<string, BucketEntry>();

  function pruneExpired(nowMs: number): void {
    for (const [key, entry] of buckets.entries()) {
      if (entry.resetAtMs <= nowMs) {
        buckets.delete(key);
      }
    }
    while (buckets.size >= maxTrackedKeys) {
      const oldestKey = buckets.keys().next().value;
      if (oldestKey === undefined) {
        break;
      }
      buckets.delete(oldestKey);
    }
  }

  return {
    check(key: string, nowMs: number = Date.now()): RateLimitDecision {
      const normalizedKey = key.trim() || "unknown";
      const existing = buckets.get(normalizedKey);

      if (!existing || existing.resetAtMs <= nowMs) {
        if (buckets.size >= maxTrackedKeys) {
          pruneExpired(nowMs);
        }
        buckets.set(normalizedKey, {
          count: 1,
          resetAtMs: nowMs + windowMs,
        });
        return { allowed: true, retryAfterSeconds: 0 };
      }

      if (existing.count >= maxRequests) {
        const retryAfterSeconds = Math.max(
          1,
          Math.ceil((existing.resetAtMs - nowMs) / 1_000),
        );
        return { allowed: false, retryAfterSeconds };
      }

      existing.count += 1;
      return { allowed: true, retryAfterSeconds: 0 };
    },
  };
}

export function extractClientIdentifier(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp && firstIp.length <= 64) {
      return firstIp;
    }
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp && realIp.length <= 64) {
    return realIp;
  }

  return "anonymous";
}

function parseConfiguredOrigins(rawOrigins: string | undefined): Set<string> {
  const allowed = new Set<string>(DEFAULT_PRODUCTION_ORIGINS);
  if (!rawOrigins) {
    return allowed;
  }

  for (const item of rawOrigins.split(",")) {
    const trimmed = item.trim();
    if (!trimmed) {
      continue;
    }
    try {
      allowed.add(new URL(trimmed).origin);
    } catch {
      // Ignora entradas malformadas na variável opcional sem quebrar o processo.
    }
  }

  return allowed;
}

function isLocalhostOrigin(originUrl: URL): boolean {
  return (
    (originUrl.protocol === "http:" || originUrl.protocol === "https:") &&
    (originUrl.hostname === "localhost" || originUrl.hostname === "127.0.0.1")
  );
}

/**
 * Valida cabeçalhos Origin / Sec-Fetch-Site quando enviados pelo navegador,
 * bloqueando submissões cross-site indevidas sem impedir smoke tests locais via CLI.
 */
export function isRequestOriginAllowed(
  request: Request,
  env: Record<string, string | undefined> = process.env,
): boolean {
  const secFetchSite = request.headers.get("sec-fetch-site")?.trim().toLowerCase();
  if (secFetchSite === "cross-site") {
    return false;
  }

  const originHeader = request.headers.get("origin")?.trim();
  if (!originHeader) {
    return true;
  }

  let originUrl: URL;
  try {
    originUrl = new URL(originHeader);
  } catch {
    return false;
  }

  const allowedOrigins = parseConfiguredOrigins(env.CONTACT_ALLOWED_ORIGINS);
  if (allowedOrigins.has(originUrl.origin)) {
    return true;
  }

  const hostHeader = (
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    ""
  )
    .split(",")[0]
    ?.trim()
    .toLowerCase();

  if (hostHeader && originUrl.host.toLowerCase() === hostHeader) {
    return true;
  }

  if (env.NODE_ENV !== "production" && isLocalhostOrigin(originUrl)) {
    return true;
  }

  return false;
}

export interface SafeContactLogEntry {
  level: "info" | "warn" | "error";
  event: string;
  statusCode: number;
  providerErrorName?: string;
  providerStatusCode?: number | null;
}

/**
 * Registra eventos operacionais sem expor API keys, endereços de e-mail,
 * nomes, telefones ou conteúdo das mensagens enviadas pelos visitantes.
 */
export function defaultContactLogger(entry: SafeContactLogEntry): void {
  const payload = JSON.stringify({
    scope: "api/contact",
    event: entry.event,
    statusCode: entry.statusCode,
    ...(entry.providerErrorName ? { providerErrorName: entry.providerErrorName } : {}),
    ...(entry.providerStatusCode !== undefined
      ? { providerStatusCode: entry.providerStatusCode }
      : {}),
  });

  if (entry.level === "error") {
    console.error(payload);
  } else if (entry.level === "warn") {
    console.warn(payload);
  } else {
    console.info(payload);
  }
}

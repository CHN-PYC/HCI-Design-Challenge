const DEFAULT_ALLOWED_ORIGINS = [
  "https://surpasshr.github.io",
  "https://gp.hrfuqiang.top",
] as const;

const LOCAL_ORIGIN = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/;

export function isAllowedOrigin(
  origin: string | null,
  configuredOrigins = "",
) {
  if (!origin) return false;

  const configured = configuredOrigins
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);

  return (
    DEFAULT_ALLOWED_ORIGINS.includes(
      origin as (typeof DEFAULT_ALLOWED_ORIGINS)[number],
    ) ||
    configured.includes(origin) ||
    LOCAL_ORIGIN.test(origin)
  );
}

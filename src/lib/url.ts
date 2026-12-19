// Prefix an absolute site path with the configured base (e.g. /learnwithsim).
export const u = (p: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + p;

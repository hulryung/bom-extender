// Picked up only by `next dev` (see pageExtensions in next.config.ts).
// In production the Cloudflare Worker serves this path.
export { handleLcscRequest as GET } from '@/lib/lcsc/handler';

import { DRAFT } from '../data/site.js';

export function GET({ site }) {
  const body = DRAFT
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

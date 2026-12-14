import type { APIRoute } from 'astro';
import { site } from '../config/site';

/** "Save contact" file used by the /card page. Built from site.ts so it never goes stale. */
export const GET: APIRoute = () => {
  const a = site.address;
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Olinsky;Michele;;;Esq.',
    'FN:Michele Olinsky\\, Esq.',
    'ORG:Olinsky Law Firm\\, P.C.',
    'TITLE:Attorney',
    `TEL;TYPE=WORK,VOICE:${site.phone.tel}`,
    `TEL;TYPE=CELL:${site.cell.tel}`,
    `EMAIL;TYPE=INTERNET,WORK:${site.email.address}`,
    `ADR;TYPE=WORK:;;${a.street};${a.city};${a.region};${a.postalCode};USA`,
    `URL:${site.url}`,
    'END:VCARD',
  ];
  return new Response(lines.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/vcard; charset=utf-8' },
  });
};

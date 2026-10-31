import { makeRouter, type RouteDef } from './routes-core';
import { GUIDES } from '../lib/pages';
/** English first (worldwide), then Spanish, Arabic and Japanese (RECETTE §3). */
export const LOCALES = ['en', 'es', 'ar', 'ja'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';
export const dirOf = (l: Locale) => (l === 'ar' ? 'rtl' : 'ltr');
/** Service pages: Spanish slugs in Spanish, English slugs elsewhere (latin letters in every language). */
const CORE: RouteDef<Locale>[] = [
  { id: 'method', paths: { en: '/en/method/', es: '/es/metodo/', ar: '/ar/method/', ja: '/ja/method/' } },
  { id: 'about', paths: { en: '/en/about/', es: '/es/sobre-nosotros/', ar: '/ar/about/', ja: '/ja/about/' } },
  { id: 'widget', paths: { en: '/en/widget/', es: '/es/widget/', ar: '/ar/widget/', ja: '/ja/widget/' }, noindex: true },
  { id: 'contact', paths: { en: '/en/contact/', es: '/es/contacto/', ar: '/ar/contact/', ja: '/ja/contact/' }, noindex: true },
  { id: 'editorial', paths: { en: '/en/editorial-policy/', es: '/es/politica-editorial/', ar: '/ar/editorial-policy/', ja: '/ja/editorial-policy/' }, noindex: true },
  { id: 'privacy', paths: { en: '/en/privacy/', es: '/es/privacidad/', ar: '/ar/privacy/', ja: '/ja/privacy/' }, noindex: true },
  { id: 'terms', paths: { en: '/en/legal-notice/', es: '/es/aviso-legal/', ar: '/ar/legal-notice/', ja: '/ja/legal-notice/' }, noindex: true },
  { id: 'cookies', paths: { en: '/en/cookies/', es: '/es/cookies/', ar: '/ar/cookies/', ja: '/ja/cookies/' }, noindex: true },
];
const HOME: RouteDef<Locale> = { id: 'home', paths: { en: '/en/', es: '/es/', ar: '/ar/', ja: '/ja/' } };
const G = (p: (typeof GUIDES)[number]): RouteDef<Locale> => ({ id: p.id, paths: Object.fromEntries(LOCALES.filter((l) => p[l]).map((l) => [l, `/${l}/${p[l]!.slug}/`])) });
export const ROUTES: RouteDef<Locale>[] = [HOME, ...GUIDES.map(G), ...CORE];
export const { NOINDEX_PATHS, route, hasRoute, altPaths } = makeRouter(LOCALES, ROUTES);

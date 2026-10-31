/** Where the button of a mini-simulator leads: the home for the full comparator, otherwise the first page carrying that calculator. */
import { hasRoute, route, type Locale } from '../i18n/routes';
import { pageOfTool } from './pages';
export const miniHref = (kind: string, fallback: string, lang: Locale = 'en') => {
  if (kind === 'bmi') return route('home', lang);
  const id = pageOfTool(kind, lang); return id && hasRoute(id, lang) ? route(id, lang) : fallback;
};

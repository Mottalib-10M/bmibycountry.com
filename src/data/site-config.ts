/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://bmibycountry.com";
export const SITE_NAMES: Record<string, string> = {"en": "BMI by Country", "es": "BMI by Country", "ar": "BMI by Country", "ja": "BMI by Country"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "by Country";
export const LANG_TAGS: Record<string, string> = {"en": "en", "es": "es", "ar": "ar", "ja": "ja"};
export const OG_LOCALES: Record<string, string> = {"en": "en_GB", "es": "es_ES", "ar": "ar_AR", "ja": "ja_JP"};
export const LOCALE_TAG = 'en-GB';
export const CURRENCY = 'USD';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026';
/** Date du dernier vrai changement du contenu, écrite par scripts/date-maj.mjs avant chaque build (IV.8.2). Jamais à la main. */
export { date as LAST_UPDATED } from './date-maj.json';
/** Variante de squelette 1-3 (pied de page, place de la FAQ et des sources), tirée du domaine comme dans new-site.py. */
export const TRAME_VARIANTE = 1;
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"en": "Independent publisher of BMI and ideal weight tools built on official national cut-offs", "es": "Editor independiente de herramientas de IMC y peso ideal basadas en los umbrales oficiales de cada país", "ar": "ناشر مستقل لأدوات مؤشر كتلة الجسم والوزن المثالي المبنية على العتبات الرسمية لكل بلد", "ja": "各国の公式基準にもとづくBMI・標準体重ツールを制作する独立系の発行者"};
export const AUTHOR_DESC: Record<string, string> = {"en": "Radif Partners is an independent publisher based in France. On this site it sets the BMI cut-offs published by the WHO, national health ministries and obesity societies (China, Japan, Korea, India, the UK's NICE) side by side, and turns the classic ideal-weight formulas into tools that run in your browser. It is not a medical practice and gives no diagnosis.", "es": "Radif Partners es un editor independiente con sede en Francia. En este sitio reúne los umbrales de IMC que publican la OMS, los ministerios de sanidad y las sociedades de obesidad de varios países (China, Japón, Corea, India, el NICE británico) y convierte las fórmulas clásicas del peso ideal en herramientas que funcionan en su navegador. No es una consulta médica ni emite diagnósticos.", "ar": "Radif Partners ناشر مستقل مقره فرنسا. يضع في هذا الموقع عتبات مؤشر كتلة الجسم التي تنشرها منظمة الصحة العالمية ووزارات الصحة وجمعيات السمنة في عدة بلدان (الصين واليابان وكوريا والهند وهيئة NICE البريطانية) جنبًا إلى جنب، ويحوّل معادلات الوزن المثالي المعروفة إلى أدوات تعمل في متصفحك. ليس عيادة طبية ولا يقدّم تشخيصًا.", "ja": "Radif Partnersはフランスに拠点を置く独立系の発行者です。本サイトでは、WHO、各国の保健当局や肥満学会（中国、日本、韓国、インド、英国NICE）が公表するBMIの判定基準を並べて示し、標準体重の代表的な計算式をブラウザ上で動くツールにしています。医療機関ではなく、診断は行いません。"};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"en": ["Body mass index cut-offs by country", "Ideal body weight formulas", "BMI-for-age in children (WHO growth references)", "Asian and ethnicity-specific BMI thresholds"], "es": ["Umbrales de IMC por país", "Fórmulas de peso ideal", "IMC para la edad en niños (referencias de la OMS)", "Umbrales de IMC para poblaciones asiáticas"], "ar": ["عتبات مؤشر كتلة الجسم حسب البلد", "معادلات الوزن المثالي", "مؤشر كتلة الجسم للأطفال حسب العمر (مراجع منظمة الصحة العالمية)", "عتبات مؤشر كتلة الجسم للآسيويين"], "ja": ["国別のBMI判定基準", "標準体重の計算式", "子どものBMI（WHO成長基準）", "アジア人向けのBMI基準"]};
export const CONTACT_EMAIL = "contact@bmibycountry.com";
export const THEME_COLOR = '#1D4F7A';
export const LOGO_SYMBOL = 'BMI';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-V46VC57GB3';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zsmtepykfb';
export const INDEXNOW_KEY = 'da2481a24d01577d8236ae5480b4257f';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: 'Radif Partners',  // éditeur de tous les sites du portefeuille (RECETTE §8)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: '49 rue du Ressort',
  postalCode: '63000',
  city: 'Clermont-Ferrand',
  country: "France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "VAT",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city'];  // legalForm vide : comme les autres sites du portefeuille

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;

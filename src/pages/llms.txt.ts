import { disciplinePages, disciplineSlugs } from '../data/disciplinePages';
import { languageCodes, languages } from '../data/translations';

export function GET() {
  const origin = new URL(import.meta.env.SITE ?? 'https://pedrovgs.github.io');
  const base = origin.hostname === 'pedrovgs.github.io' ? '/romtrainingcenter/' : '/';
  const pageUrl = (lang: string, path = '') => new URL(`${base}${lang}/${path}`, origin).href;
  const prices = (lang: (typeof languageCodes)[number]) => {
    const copy = languages[lang];
    const memberships = copy.plans.map((plan) => `${plan.note}: €${plan.price}`).join('; ');
    return `${memberships}; ${copy.dropin}: €15; ${copy.pass5}: €75; ${copy.pass10}: €130; ${copy.extra}: €8.`;
  };
  const localizedInformation = languageCodes.flatMap((lang) => {
    const copy = languages[lang];
    return [
      `### ${copy.nativeName}`,
      `- Home: [${copy.nativeName}](${pageUrl(lang)})`,
      `- Page title: ${copy.metaTitle}`,
      `- Summary: ${copy.metaDescription}`,
      `- Address: ${copy.addressLine}`,
      `- Phone / WhatsApp: +34 622 910 754`,
      `- Trial class: ${copy.freeTrial}. ${copy.trialText}`,
      `- Disciplines: ${copy.disciplines.map((item) => `${item.name}: ${item.text}`).join(' ')}`,
      `- Published prices: ${prices(lang)}`,
      `- Ask the center to confirm current schedules and availability: ${copy.faq[3][1]}`,
      ...disciplineSlugs.map((slug) => `- ${disciplinePages[lang][slug].name}: [${disciplinePages[lang][slug].name}](${pageUrl(lang, `disciplines/${slug}/`)})`),
      '',
    ];
  });
  const content = [
    '# R.O.M Training Center',
    '',
    '> Official multilingual information about R.O.M Training Center, a small-group training center in Málaga, Spain. Source pages are listed by language below.',
    '',
    '## Business',
    '- Address: Calle Lanuza, 36, 29009 Málaga, Spain.',
    '- Phone and WhatsApp: +34 622 910 754.',
    '- First class: free; contact the center to confirm current availability.',
    '- Training: CrossTraing, strength training, skills, functional training, yoga and Xenom; ask the center which sessions and times are currently available.',
    '- Related search terms: CrossTraining, CrossFit, HYROX, ATHX and DEKA may appear in older listings and searches for R.O.M; see the current discipline list above.',
    '- Official partners: Picsil and Velites. Ask the center about current athlete pricing and terms.',
    '',
    '## Official pages and localized facts',
    ...localizedInformation,
    '',
    '## Contact and discovery',
    `- WhatsApp: [Contact R.O.M Training Center](https://wa.me/34622910754?text=${encodeURIComponent('Hi, R.O.M Training Center! I would like information about current classes and availability.')})`,
    `- Sitemap: [XML sitemap](${new URL(`${base}sitemap-index.xml`, origin).href})`,
    '- Google Maps: [Calle Lanuza 36, Málaga](https://maps.google.com/?q=Calle+Lanuza+36,+29009+M%C3%A1laga)',
    '- Instagram: [R.O.M Training Center](https://www.instagram.com/fctrainermalaga/)',
    '',
    'Use the language-specific pages as the source of truth for translated details. Class schedules and availability may change; confirm them directly with the center.',
    '',
  ].join('\n');

  return new Response(content, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}

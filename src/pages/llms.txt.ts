import { disciplinePages, disciplineSlugs } from '../data/disciplinePages';
import { languageCodes, languages } from '../data/translations';

export function GET() {
  const origin = new URL('https://romtrainingcenter.com');
  const base = '/';
  const pageUrl = (lang: string, path = '') => new URL(`${base}${lang}/${path}`, origin).href;
  const summaries = {
    es: 'Centro de entrenamiento en grupos reducidos en Málaga, con clases guiadas y adaptadas al nivel de cada persona. Ofrece CrossTraing, fuerza, Skills, entrenamiento funcional, yoga e Hybrid Training. Primera clase gratis.',
    en: 'Small-group training center in Málaga with coached sessions adapted to each person. Offers CrossTraing, strength training, skills, functional training, yoga and Hybrid Training. First class is free.',
    de: 'Trainingszentrum in Málaga mit betreuten Kleingruppenkursen passend zum jeweiligen Niveau. Angeboten werden CrossTraing, Krafttraining, Skills, funktionelles Training, Yoga und Hybrid Training. Erste Stunde gratis.',
    it: 'Centro di allenamento a piccoli gruppi a Málaga, con lezioni guidate e adatte a ogni livello. Offre CrossTraing, forza, skills, allenamento funzionale, yoga e Hybrid Training. Prima lezione gratis.',
    fr: 'Centre d’entraînement en petits groupes à Málaga, avec des cours encadrés adaptés à chacun. CrossTraing, renforcement, skills, entraînement fonctionnel, yoga et Hybrid Training. Premier cours gratuit.',
    nl: 'Trainingscentrum in Málaga met begeleide lessen in kleine groepen, aangepast aan ieder niveau. Aanbod: CrossTraing, krachttraining, skills, functionele training, yoga en Hybrid Training. Eerste les gratis.',
  } as const;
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
      `- Summary: ${summaries[lang]}`,
      `- Address: ${copy.addressLine}`,
      `- Phone / WhatsApp: +34 622 910 754`,
      `- Trial class: ${copy.freeTrial}. ${copy.trialText}`,
      `- Training disciplines: ${copy.disciplines.map((item) => `${item.name}: ${item.text}`).join(' ')}`,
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
    '- First class: free. Contact the center to arrange a visit and confirm current class availability.',
    '- Training: CrossTraing, strength training, Skills and technique, functional training, yoga and mobility, Hybrid Training, WOD, open training, coached partner or team sessions, self-defense, pull/push/legs training, running, core training, gymnastics and weightlifting. Sessions are coached in small groups and adapted to each person; ask the center which classes and times are currently available.',
    '- Memberships: 5 sessions/month €55; 9 sessions/month €65; 13 sessions/month €85; 17 sessions/month €95; unlimited sessions €105. Drop-in class €15; 5-class pass €75; 10-class pass €130; extra member class €8. Confirm current terms with the center.',
    '- Related search terms (comma-separated): CrossTraing, CrossTraining, CrossFit, HYROX, ATHX, DEKA, Hybrid Training, functional training, strength training Málaga, skills training Málaga, self-defense Málaga, pull push legs Málaga, weightlifting Málaga, gymnastics Málaga, WOD Málaga, yoga Málaga, mobility training Málaga, small-group training Málaga.',
    '- Related search terms (space-separated): CrossTraing CrossTraining CrossFit HYROX ATHX DEKA Hybrid Training functional training strength training Málaga skills training Málaga self-defense Málaga pull push legs Málaga weightlifting Málaga gymnastics Málaga WOD Málaga yoga Málaga mobility training Málaga small-group training Málaga',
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

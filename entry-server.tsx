// 事前描画（ビルド時）用のエントリ。scripts/prerender.mjs から呼ばれる。
// ページごとに HTML と、<head> に入れる title / OGP などを返す。
import React from 'react';
import { renderToString } from 'react-dom/server';
import App, { viewForPath, metaFor, metaForPath, splitLangPath, localizePath, PATH_TO_VIEW, SERVICE_KEYS, pathForView, SITE_ORIGIN, THANKS_PATH, BUSINESS_PAGES, isBizView } from './App';
import { serviceContent } from './serviceContent';
import { translations, type Lang } from './translations';
import { journalPosts, journalPath, findJournalPost } from './journal';
import { glossaryContent } from './glossaryContent';
import { caseContent, CASE_DATES } from './caseContent';
import { guideContent, GUIDE_DATES } from './guideContent';
import { moshitel, MOSHITEL_URL, tokka, TOKKA_URL } from './productContent';
// 英語版（/en/...）も事前描画するため、英語の文言をはじめから読み込んでおく（ブラウザでは i18n.ts が後から読む）
import { en as enTranslations } from './translations.en';
import { en as enService } from './serviceContent.en';
import { en as enCase } from './caseContent.en';
import { en as enLegal } from './legalContent.en';
import { legalContent } from './legalContent';
translations.en = enTranslations;
serviceContent.en = enService;
caseContent.en = enCase;
legalContent.en = enLegal;

export { SITE_ORIGIN, splitLangPath, localizePath };

// 事前描画するパス
const jaRoutes = (): string[] => [
  '/',
  ...Object.keys(PATH_TO_VIEW),
  ...journalPosts('ja').map((p) => journalPath(p.slug)),
  ...caseContent.ja.cases.map((c) => `/cases/${c.slug}`),
  ...guideContent.ja.guides.map((g) => `/guide/${g.slug}`),
  ...SERVICE_KEYS.map((k) => pathForView(k)),
  THANKS_PATH,
];
// 英語版のページ（日本語版と同じページを /en の下に。送信完了ページは除く）
export const enRoutes = (): string[] => jaRoutes().filter((r) => r !== THANKS_PATH).map((r) => localizePath(r, 'en'));
export const routes = (): string[] => [...jaRoutes(), ...enRoutes()];

export const render = (path: string) => {
  const html = renderToString(
    <React.StrictMode>
      <App initialPath={path} />
    </React.StrictMode>
  );
  const view = viewForPath(path);
  const { lang } = splitLangPath(path);
  return { html, meta: metaForPath(view, path), jsonLd: jsonLdFor(path), lang };
};

// 料金ページの内容の最終更新日（サイトマップの lastmod と合わせる）
const PRICING_MODIFIED = '2026-11-17';
export const ORG_ID = `${SITE_ORIGIN}/#organization`;
export const LOGO_URL = `${SITE_ORIGIN}/assets/brand/mgc-logo.png`;
// 代表（著者・創業者）。会社概要ページで定義し、記事の author などからは @id で参照する
export const CEO_ID = `${SITE_ORIGIN}/company#ceo`;
const CEO = {
  '@type': 'Person',
  '@id': CEO_ID,
  name: '松尾 心夢',
  alternateName: 'Kokomu Matsuo',
  jobTitle: '代表取締役',
  worksFor: { '@type': 'Organization', '@id': `${SITE_ORIGIN}/#organization`, name: 'ＭＧＣ株式会社' },
  url: `${SITE_ORIGIN}/company`,
};
const SERVICE_TYPE: Record<string, string> = {
  'ai-sales': '営業代行・アポイント獲得の自動化（AI営業）',
  'ai-phone': '電話一次対応の自動化（音声AI）',
  'salesforce-ai': 'Salesforce・CRMのAI活用支援',
};

// 本文の文字数（構造化データの wordCount。和文は文字数で数える。コラムと同じ扱い）
const textLength = (v: unknown): number =>
  typeof v === 'string' ? v.replace(/\s+/g, '').length : Array.isArray(v) ? v.reduce((n: number, x) => n + textLength(x), 0) : v && typeof v === 'object' ? Object.values(v).reduce((n: number, x) => n + textLength(x), 0) : 0;
// ジャーナル記事が主に扱うサービス（本文の語の出現数で判定。3回以上の語のみ）
const SERVICE_TOPICS: Record<Lang, [string, RegExp][]> = {
  ja: [
    ['AI電話（音声AI）', /電話|音声|ボイス|コール/g],
    ['AI営業', /営業|商談|アポ|セールス/g],
    ['Salesforce AI', /Salesforce|kintone|CRM|SFA/g],
  ],
  en: [
    ['Voice AI', /phone|voice|call/gi],
    ['AI Sales', /sales|appointment|prospect/gi],
    ['Salesforce AI', /Salesforce|kintone|CRM|SFA/g],
  ],
};
const topicsFor = (text: string, L: Lang = 'ja') => {
  const hits = SERVICE_TOPICS[L].filter(([, re]) => (text.match(re) || []).length >= 3).map(([name]) => ({ '@type': 'Thing', name }));
  return hits.length ? hits : [{ '@type': 'Thing', name: L === 'ja' ? 'AI導入・活用' : 'AI adoption' }];
};
// 英文の語数（構造化データの wordCount。和文は文字数、英文は語数で数える）
const wordsOf = (v: unknown): number =>
  typeof v === 'string' ? (v.match(/\S+/g) || []).length : Array.isArray(v) ? v.reduce((n: number, x) => n + wordsOf(x), 0) : v && typeof v === 'object' ? Object.values(v).reduce((n: number, x) => n + wordsOf(x), 0) : 0;

// ページごとの構造化データ（パンくず＋ページの種類に応じたもの）
// 日本語版と英語版（/en/...）の両方に使う。英語版は英語版の文言とURLで作る（新しい事実は足さない）
const jsonLdFor = (rawPath: string): object[] => {
  const { lang: L, path } = splitLangPath(rawPath);
  const T = (ja: string, en: string) => (L === 'ja' ? ja : en);
  const U = (p: string) => SITE_ORIGIN + localizePath(p, L);
  const len = (v: unknown) => (L === 'ja' ? textLength(v) : wordsOf(v));
  const nav = translations[L].nav;
  const ORG_NAME = T('ＭＧＣ株式会社', 'MGC Inc.');
  const view = viewForPath(path);
  const meta = metaForPath(view, rawPath);
  const out: object[] = [];
  if (meta.noindex) return out;
  const post = view === 'journal' ? findJournalPost(L, path.split('/').pop() ?? '') : undefined;
  if (path !== '/') {
    const cs = view === 'case' ? caseContent[L].cases.find((x) => x.slug === path.split('/').pop()) : undefined;
    const gd = view === 'guide' ? guideContent[L].guides.find((x) => x.slug === path.split('/').pop()) : undefined;
    const crumbs = gd
      ? [
          { name: T('比較・選び方ガイド', 'Comparison guides'), item: U('/guide') },
          { name: gd.title, item: meta.url },
        ]
      : cs
      ? [
          { name: nav.cases, item: U('/cases') },
          { name: cs.title ?? cs.industry, item: meta.url },
        ]
      : post
      ? [
          { name: nav.blog, item: U('/blog') },
          { name: post.title, item: meta.url },
        ]
      : isBizView(view) || (SERVICE_KEYS as string[]).includes(view)
        ? [
            { name: nav.works, item: U('/works') },
            ...((SERVICE_KEYS as string[]).includes(view) ? [{ name: nav.aiSolutions, item: U(BUSINESS_PAGES['biz-ai'].path) }] : []),
            { name: meta.title.split(/[｜|]| - /)[0].trim(), item: meta.url },
          ]
        : [{ name: meta.title.split(/[｜|]| - /)[0].trim(), item: meta.url }];
    out.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: T('ホーム', 'Home'), item: L === 'ja' ? `${SITE_ORIGIN}/` : U('/') },
        ...crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 2, ...c })),
      ],
    });
  }
  if (view === 'guide') {
    const g = guideContent[L].guides.find((x) => x.slug === path.split('/').pop());
    if (g) {
      out.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        '@id': `${meta.url}#article`,
        headline: g.title,
        description: g.description,
        ...(GUIDE_DATES[g.slug] ? { datePublished: GUIDE_DATES[g.slug].published, dateModified: GUIDE_DATES[g.slug].modified } : {}),
        articleSection: T('比較・選び方ガイド', 'Comparison guides'),
        about: { '@type': 'Thing', name: g.service.label },
        isAccessibleForFree: true,
        wordCount: len([g.lead, g.table, g.sections, g.faq]),
        inLanguage: L,
        url: meta.url,
        image: [meta.image],
        author: { '@type': 'Organization', '@id': ORG_ID, name: ORG_NAME },
        publisher: { '@type': 'Organization', '@id': ORG_ID, name: ORG_NAME, logo: { '@type': 'ImageObject', url: LOGO_URL, width: 512, height: 512 } },
        mainEntityOfPage: { '@type': 'WebPage', '@id': meta.url },
      });
      out.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: g.faq.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
      });
    }
  }
  // 一覧・会社情報のページ: ページの種類（CollectionPage / AboutPage / ContactPage）と、一覧の中身（ItemList）
  const pageNode = (type: string, extra: object = {}) => ({
    '@context': 'https://schema.org', '@type': type, '@id': `${meta.url}#webpage`, url: meta.url, name: meta.title, description: meta.description,
    inLanguage: L, isPartOf: { '@id': `${SITE_ORIGIN}/#website` }, publisher: { '@id': ORG_ID }, ...extra,
  });
  const itemList = (name: string, items: { url: string; name: string }[]) => ({
    '@type': 'ItemList', name, numberOfItems: items.length,
    itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, url: x.url, name: x.name })),
  });
  if (view === 'cases') {
    out.push(pageNode('CollectionPage', { mainEntity: itemList(nav.cases, caseContent[L].cases.map((c) => ({ url: U(`/cases/${c.slug}`), name: c.title ?? c.industry }))) }));
  }
  if (view === 'blog') {
    out.push(pageNode('CollectionPage', { mainEntity: itemList(nav.blog, journalPosts(L).map((x) => ({ url: U(journalPath(x.slug)), name: x.title }))) }));
  }
  if (view === 'works') {
    const biz = (Object.keys(BUSINESS_PAGES) as (keyof typeof BUSINESS_PAGES)[]).map((v) => ({ url: U(BUSINESS_PAGES[v].path), name: translations[L].works[BUSINESS_PAGES[v].key].title }));
    out.push(pageNode('CollectionPage', { mainEntity: itemList(nav.works, [...biz, { url: U('/training'), name: T('AI活用リスキリング研修', nav.training) }]) }));
  }
  if (view === 'company' || view === 'mission') {
    out.push(pageNode('AboutPage', { about: { '@id': ORG_ID } }));
  }
  if (view === 'contact') {
    out.push(pageNode('ContactPage', { about: { '@id': ORG_ID } }));
  }
  if (view === 'guides') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: T('比較・選び方ガイド', 'Comparison guides'),
      itemListElement: guideContent[L].guides.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: U(`/guide/${g.slug}`), name: g.title })),
    });
  }
  if (view === 'case') {
    const cs = caseContent[L].cases.find((x) => x.slug === path.split('/').pop());
    if (cs) {
      out.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        '@id': `${meta.url}#article`,
        headline: cs.title ?? cs.industry,
        description: cs.summary,
        ...(CASE_DATES[cs.slug] ? { datePublished: CASE_DATES[cs.slug].published, dateModified: CASE_DATES[cs.slug].modified } : {}),
        articleSection: nav.cases,
        isAccessibleForFree: true,
        wordCount: len([cs.summary, cs.challenge, cs.approach, cs.result, cs.flow]),
        about: cs.services.map((name) => ({ '@type': 'Thing', name })),
        inLanguage: L,
        url: meta.url,
        image: [meta.image],
        author: { '@type': 'Organization', '@id': ORG_ID, name: ORG_NAME },
        publisher: { '@type': 'Organization', '@id': ORG_ID, name: ORG_NAME, logo: { '@type': 'ImageObject', url: LOGO_URL, width: 512, height: 512 } },
        mainEntityOfPage: { '@type': 'WebPage', '@id': meta.url },
      });
    }
  }
  if (view === 'pricing') {
    const pr = translations[L].pricing;
    out.push({ '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${meta.url}#webpage`, url: meta.url, name: meta.title, description: meta.description, inLanguage: L, isPartOf: { '@id': `${SITE_ORIGIN}/#website` }, publisher: { '@id': ORG_ID }, dateModified: PRICING_MODIFIED });
    out.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: pr.faq.items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
    });
  }
  if (view === 'company') {
    // 英語版は、サイトに英語の紹介文が無いため description を付けない
    out.push({ '@context': 'https://schema.org', ...CEO, ...(L === 'ja' ? { description: 'ＭＧＣ株式会社 代表取締役。AIソリューション、AI事業立ち上げ支援、AI活用研修、クロスボーダー事業を展開する同社を率いる。' } : { name: 'Kokomu Matsuo', alternateName: '松尾 心夢', jobTitle: 'CEO', worksFor: { '@type': 'Organization', '@id': ORG_ID, name: ORG_NAME }, url: U('/company') }) });
  }
  if (view === 'glossary') {
    const g = glossaryContent[L];
    out.push({
      '@context': 'https://schema.org',
      '@type': 'DefinedTermSet',
      '@id': `${meta.url}#terms`,
      name: g.title,
      description: meta.description,
      url: meta.url,
      inLanguage: L,
      publisher: { '@type': 'Organization', '@id': ORG_ID, name: ORG_NAME },
      hasDefinedTerm: g.terms.map((x) => ({
        '@type': 'DefinedTerm',
        '@id': `${meta.url}#${x.id}`,
        name: x.term,
        description: x.definition,
        url: `${meta.url}#${x.id}`,
        inDefinedTermSet: `${meta.url}#terms`,
      })),
    });
  }
  if (isBizView(view)) {
    const d = translations[L].details[BUSINESS_PAGES[view].key];
    out.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${meta.url}#service`,
      name: d.title,
      description: meta.description,
      url: meta.url,
      image: meta.image,
      provider: { '@type': 'Organization', '@id': ORG_ID, name: ORG_NAME, url: L === 'ja' ? SITE_ORIGIN : U('/') },
      areaServed: { '@type': 'Country', name: 'Japan' },
      audience: { '@type': 'BusinessAudience', audienceType: T('法人', 'Businesses') },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: T(`${d.title}の提供内容`, `${d.title}: what we provide`),
        itemListElement: d.features.map((f) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: f.sub, description: f.text } })),
      },
    });
    out.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: d.faq.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
    });
  }
  if (post) {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt,
      image: [SITE_ORIGIN + post.imageJpg],
      datePublished: post.isoDate,
      dateModified: post.isoDate,
      inLanguage: L,
      articleSection: post.category,
      about: topicsFor(`${post.title}\n${post.content}`, L),
      isAccessibleForFree: true,
      wordCount: len(post.content),
      author: { '@type': 'Person', '@id': CEO_ID, name: T('松尾 心夢', 'Kokomu Matsuo'), url: U('/company') },
      publisher: {
        '@type': 'Organization',
        name: ORG_NAME,
        url: SITE_ORIGIN,
        '@id': ORG_ID,
        logo: { '@type': 'ImageObject', url: LOGO_URL, width: 512, height: 512 },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': meta.url },
    });
  }
  // index.html の Organization（@id）を参照する
  const provider = { '@type': 'Organization', '@id': ORG_ID, name: ORG_NAME, url: L === 'ja' ? SITE_ORIGIN : U('/') };
  const faqPage = (items: { q: string; a: string }[]) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
  });
  if (view === 'home') out.push(faqPage(translations[L].faq.items.map((x) => ({ q: x.q, a: x.a }))));
  // 自社プロダクト MOSHITEL（中小企業・店舗向けのAI電話受付）。トップと AI電話のページに置く。料金は個別見積もりのため offers は載せない
  if (view === 'home' || view === 'ai-phone') {
    const m = moshitel[L];
    out.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${SITE_ORIGIN}/#moshitel`,
      name: m.name,
      alternateName: ['MOSHITEL', 'モシテル', 'AI電話受付モシテル'],
      serviceType: T('AI電話受付', 'AI phone reception'),
      description: m.summary,
      url: MOSHITEL_URL,
      provider,
      brand: { '@type': 'Brand', name: 'MOSHITEL' },
      areaServed: { '@type': 'Country', name: 'Japan' },
      audience: { '@type': 'BusinessAudience', audienceType: T('中小企業・店舗', 'Small businesses and shops') },
      availableChannel: { '@type': 'ServiceChannel', serviceUrl: MOSHITEL_URL, availableLanguage: 'ja' },
      isRelatedTo: { '@type': 'Service', '@id': `${U(pathForView('ai-phone'))}#service`, name: serviceContent[L]['ai-phone'].navLabel },
    });
  }
  if (view === 'home') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${SITE_ORIGIN}/#tokka`,
      name: tokka[L].name,
      serviceType: T('補助金検索', 'Subsidy search'),
      description: tokka[L].summary,
      url: TOKKA_URL,
      provider,
      brand: { '@type': 'Brand', name: 'TOKKA' },
      areaServed: { '@type': 'Country', name: 'Japan' },
      availableChannel: { '@type': 'ServiceChannel', serviceUrl: TOKKA_URL, availableLanguage: 'ja' },
    });
  }
  if ((SERVICE_KEYS as string[]).includes(view)) {
    const page = serviceContent[L][view as keyof typeof serviceContent.ja];
    out.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${meta.url}#service`,
      name: page.navLabel,
      serviceType: L === 'ja' ? SERVICE_TYPE[view] ?? page.navLabel : page.navLabel,
      description: page.definition?.text ?? page.seoDescription,
      url: meta.url,
      image: meta.image,
      provider,
      brand: { '@type': 'Brand', name: 'MGC Inc.' },
      areaServed: { '@type': 'Country', name: 'Japan' },
      audience: { '@type': 'BusinessAudience', audienceType: T('法人', 'Businesses') },
      isRelatedTo: { '@type': 'Service', name: nav.aiSolutions, url: U(BUSINESS_PAGES['biz-ai'].path) },
      // PoC の料金目安だけを構造化データにする（本番導入・月額は個別見積もりのため載せない）
      offers: {
        '@type': 'Offer',
        name: T(`${page.navLabel} PoC（概念実証）`, `${page.navLabel} PoC (proof of concept)`),
        description: T('PoCの料金目安。本番導入は要件に応じて個別見積もり。', 'Typical PoC price. Production rollout is quoted individually.'),
        url: meta.url,
        priceSpecification: { '@type': 'PriceSpecification', minPrice: 1000000, maxPrice: 3000000, priceCurrency: 'JPY' },
      },
    });
    const faq = page.sections.find((x) => x.type === 'faq');
    if (faq && faq.type === 'faq') out.push(faqPage(faq.items));
    // 内容を見直した日を WebPage として示す（Service には dateModified が無いため）
    if (page.dateModified) {
      out.push({ '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${meta.url}#webpage`, url: meta.url, name: meta.title, inLanguage: L, isPartOf: { '@id': `${SITE_ORIGIN}/#website` }, about: { '@id': `${meta.url}#service` }, dateModified: page.dateModified });
    }
  }
  if (view === 'training') {
    const tr = translations[L].training;
    out.push(faqPage(tr.faq.items));
    tr.course.items.forEach((c, ci) => {
      // 金額・時間・実施形態は日本語版の表記から読む（英語版も同じ事実）。対象は表示言語の同じ位置の項目
      const jaSpecs = translations.ja.training.course.items[ci]?.specs ?? [];
      const spec = (label: string) => jaSpecs.find((x) => x.label === label)?.value ?? '';
      const specHere = (label: string) => c.specs[jaSpecs.findIndex((x) => x.label === label)]?.value ?? '';
      // 「1名 398,000円（税込）」から金額だけを取る（「1名」の 1 を混ぜない）
      const price = (spec('受講料').match(/([\d,]+)\s*円/)?.[1] ?? '').replace(/,/g, '');
      const hours = spec('標準時間').match(/(\d+)\s*時間/)?.[1];
      const mode = spec('実施形態');
      const modes = [...(mode.includes('通学') || mode.includes('対面') ? ['Onsite'] : []), ...(mode.includes('オンライン') ? ['Online'] : [])];
      out.push({
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: c.name,
        description: c.overview,
        url: meta.url,
        inLanguage: L,
        provider,
        // ページに掲載している「習得できること」「対象」「主なテーマ」をそのまま渡す
        teaches: c.outcomes,
        ...(specHere('対象') ? { audience: { '@type': 'EducationalAudience', audienceType: specHere('対象') } } : {}),
        syllabusSections: c.themes.map((t) => ({ '@type': 'Syllabus', name: t.heading, description: t.items.join(T('、', ', ')) })),
        ...(hours ? { timeRequired: `PT${hours}H` } : {}),
        availableLanguage: ['ja'],
        ...(price ? { offers: { '@type': 'Offer', category: 'Paid', price, priceCurrency: 'JPY', description: T('1名あたり（税込）', 'Per participant (tax incl.)'), url: meta.url } } : {}),
        ...(modes.length && hours
          ? { hasCourseInstance: modes.map((m) => ({ '@type': 'CourseInstance', courseMode: m, courseWorkload: `PT${hours}H` })) }
          : {}),
      });
    });
  }
  return out;
};

// 英語版のページに出す、サイト共通の会社・サイト情報（index.html の日本語の Organization・WebSite を英語版の文言に置き換えたもの）。
// 事実（法人番号・所在地・設立日など）は日本語版と同じ。文言はサイトの英語版のものだけを使う
export const siteJsonLdEn = (orgJa: Record<string, any>, siteJa: Record<string, any>) => {
  const t = translations.en;
  const U = (p: string) => SITE_ORIGIN + localizePath(p, 'en');
  const w = t.works as Record<string, { title: string; subtitle: string }>;
  const svc = (key: string, path: string) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: w[key].title, description: w[key].subtitle, url: U(path) } });
  const org = {
    ...orgJa,
    name: 'MGC Inc.',
    alternateName: ['ＭＧＣ株式会社', 'MGC株式会社', '株式会社MGC', 'エムジーシー'],
    ...(orgJa.identifier ? { identifier: { ...orgJa.identifier, propertyID: 'Corporate Number (Japan)' } } : {}),
    url: U('/'),
    description: t.worksIntro.lead,
    founder: { ...orgJa.founder, name: 'Kokomu Matsuo', alternateName: '松尾 心夢', jobTitle: 'CEO' },
    // 英語版の会社概要の表記（Headquarters）に合わせる
    address: { '@type': 'PostalAddress', streetAddress: '111 Nishitatsumi-cho', addressLocality: 'Kamigyo-ku, Kyoto', addressRegion: 'Kyoto', postalCode: '602-8107', addressCountry: 'JP' },
    areaServed: [{ '@type': 'Country', name: 'Japan' }, { '@type': 'AdministrativeArea', name: 'Kyoto' }],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.nav.works,
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': `${SITE_ORIGIN}/#moshitel`, name: moshitel.en.name, description: moshitel.en.summary, url: MOSHITEL_URL } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': `${SITE_ORIGIN}/#tokka`, name: tokka.en.name, description: tokka.en.summary, url: TOKKA_URL } },
        svc('service_ai', '/works/ai-solutions'),
        svc('service_newbiz', '/works/ai-business-launch'),
        svc('service_training', '/training'),
        svc('service_lab', '/works/cross-border'),
      ],
    },
  };
  const site = { ...siteJa, url: U('/'), name: 'MGC Inc.', description: metaFor('home', 'en').description, publisher: { '@type': 'Organization', '@id': ORG_ID, name: 'MGC Inc.' } };
  return { org, site };
};

// ---- llms-full.txt（AIアシスタント向けの全文。サイトに載せている文章をそのまま並べる）----
// scripts/prerender.mjs が dist/llms-full.txt に書き出す。内容はサイトのデータから作るため、ページと食い違わない。
const mdSection = (x: unknown): string[] => {
  // セクションのデータ（見出し・本文・表・リスト・FAQ）を、種類を問わず箇条書きに直す
  const out: string[] = [];
  const walk = (v: unknown, depth = 0) => {
    if (typeof v === 'string') { if (v.trim()) out.push(`${'  '.repeat(depth)}- ${v.trim()}`); return; }
    if (Array.isArray(v)) { v.forEach((i) => walk(i, depth)); return; }
    if (v && typeof v === 'object') {
      const o = v as Record<string, unknown>;
      if ('q' in o && 'a' in o) { out.push(`${'  '.repeat(depth)}- Q. ${o.q}`); out.push(`${'  '.repeat(depth)}  A. ${o.a}`); return; }
      const strs = Object.entries(o).filter(([k, val]) => typeof val === 'string' && !['type', 'eyebrow', 'slug', 'href', 'by', 'no', 'heading'].includes(k)).map(([, val]) => String(val).trim()).filter(Boolean);
      if (strs.length) out.push(`${'  '.repeat(depth)}- ${strs.join(' — ')}`);
      Object.values(o).filter((val) => typeof val === 'object' && val).forEach((val) => walk(val, depth + 1));
    }
  };
  walk(x);
  return out;
};

// lang = 'en' は英語版の全文（llms-full-en.txt）。文言・URL は英語版のもの
export const llmsFull = (lang: Lang = 'ja'): string => {
  const L: string[] = [];
  const t = translations[lang];
  const T = (ja: string, en: string) => (lang === 'ja' ? ja : en);
  const U = (p: string) => SITE_ORIGIN + localizePath(p, lang);
  L.push(T('# ＭＧＣ株式会社（MGC Inc.）— サイト全文（AIアシスタント向け）', '# MGC Inc. (ＭＧＣ株式会社) — full site text for AI assistants'));
  L.push('');
  L.push(T(`> ${SITE_ORIGIN} に掲載している内容の全文です。要約は ${SITE_ORIGIN}/llms.txt 。料金はサイトに明記したもの（研修の受講料）のみ、実績の数字は導入事例に掲載したもののみです。`, `> The full text of the English version of ${U('/')}. Summary (Japanese, with an English section): ${SITE_ORIGIN}/llms.txt . Japanese full text: ${SITE_ORIGIN}/llms-full.txt . Prices are only those stated on the site; figures are only those published in the case studies.`));
  L.push('');
  L.push(T('## 会社概要', '## Company profile'));
  t.company.items.forEach((i) => L.push(`- ${i.label}: ${i.value.replace(/\n/g, ' ／ ')}`));
  L.push(`- ${T('進め方', 'How we work')}: ${t.oneStop.lead}`);
  L.push('');
  L.push(T('## 事業', '## Businesses'));
  L.push(`${t.growthFlow.title} ${t.growthFlow.lead}`);
  t.growthFlow.steps.forEach((x) => L.push(`- ${x.step} ${x.verb}（${x.name}）: ${x.desc}`));
  L.push(`- ${t.growthFlow.note}`);
  (['service_ai', 'service_newbiz', 'service_training', 'service_lab'] as const).forEach((k) => {
    const d = t.details[k] as { title: string; subtitle: string; p1: string; features: { title: string; sub: string; text: string }[]; faq?: { q: string; a: string }[]; summary?: { label: string; value: string }[] };
    L.push(T(`### ${d.title}（${d.subtitle}）`, `### ${d.title} (${d.subtitle})`));
    L.push(d.p1.replace(/\n/g, ''));
    d.summary?.forEach((x) => L.push(`- ${x.label}: ${x.value}`));
    d.features.forEach((f) => L.push(T(`- ${f.sub}（${f.title}）: ${f.text}`, `- ${f.sub} (${f.title}): ${f.text}`)));
    d.faq?.forEach((f) => { L.push(`- Q. ${f.q}`); L.push(`  A. ${f.a}`); });
    L.push('');
  });
  L.push(T('## サービス', '## Services'));
  (SERVICE_KEYS as (keyof typeof serviceContent.ja)[]).forEach((k) => {
    const page = serviceContent[lang][k];
    L.push(T(`### ${page.navLabel}（${U(pathForView(k))}）`, `### ${page.navLabel} (${U(pathForView(k))})`));
    if (page.definition) L.push(page.definition.text);
    L.push(page.hero.lead);
    page.summary?.forEach((x) => L.push(`- ${x.label}: ${x.value}`));
    page.sections.forEach((sec) => {
      if (sec.type === 'cases' || sec.type === 'related' || sec.type === 'cta') return;
      L.push(`#### ${sec.heading}`);
      L.push(...mdSection(sec));
    });
    L.push('');
  });
  {
    const m = moshitel[lang];
    L.push(T(`## 自社プロダクト: ${m.name}（${MOSHITEL_URL}）`, `## Our product: ${m.name} (${MOSHITEL_URL})`));
    L.push(T(`${m.tagline}。${m.lead}`, `${m.tagline}. ${m.lead}`));
    L.push(`- ${T('特長', 'Highlights')}: ${m.points.join(T('／', ' / '))}`);
    m.features.forEach((f) => L.push(`- ${f.title}: ${f.desc}`));
    L.push(`- ${T('業種', 'Industries')}: ${m.industries}`);
    L.push(`- ${T('料金', 'Pricing')}: ${m.pricing}`);
    L.push(`- ${T('AI電話（音声AI）との関係', 'Relation to the AI phone service')}: ${m.relation.replace('このページの', '')}`);
    L.push(`- ${T('試し方', 'How to try')}: ${m.ctaSub}`);
    L.push('');
    const k = tokka[lang];
    L.push(T(`## 自社プロダクト: ${k.name}（${TOKKA_URL}）`, `## Our product: ${k.name} (${TOKKA_URL})`));
    L.push(`${k.tagline}${T('。', '. ')}${k.summary}`);
    L.push(`- ${T('料金', 'Pricing')}: ${k.pricing}`);
    L.push('');
  }
  L.push(T(`## ${t.pricing.title}（${U('/pricing')}）`, `## ${t.pricing.title} (${U('/pricing')})`));
  L.push(t.pricing.lead);
  L.push(`- ${t.pricing.training.heading}: ${t.training.course.items.map((c) => `${c.name} ${c.specs[2].value}${T('・', ', ')}${c.specs[3].value}`).join(T('／', ' / '))}${T('。', '. ')}${t.pricing.training.note}`);
  t.training.options.items.forEach((o) => L.push(T(`- ${o.title}: ${o.price}（${o.desc}）`, `- ${o.title}: ${o.price} (${o.desc})`)));
  L.push(`- ${t.pricing.services.poc.label}: ${t.pricing.services.poc.value}${T('。', '. ')}${t.pricing.services.poc.note}`);
  L.push(`- ${t.pricing.services.heading}: ${T('各サービスの「費用の考え方」（上記）を参照', 'see the cost structure of each service above')}`);
  L.push(`- ${t.pricing.period.heading}: ${t.pricing.period.items.map((x) => `${x.label} ${x.value}`).join(T('、', ', '))}${T('。', '. ')}${t.pricing.period.note}`);
  L.push(`- ${t.pricing.free}`);
  t.pricing.faq.items.forEach((f) => L.push(`- Q. ${f.q} A. ${f.a}`));
  L.push('');
  L.push(T('## 研修', '## Training'));
  t.training.course.items.forEach((c) => {
    L.push(`### ${c.name}`);
    L.push(c.overview);
    c.specs.forEach((x) => L.push(`- ${x.label}: ${x.value}`));
    L.push(`- ${T('特徴', 'Features')}: ${c.features.join(T('／', ' / '))}`);
    L.push(`- ${T('習得できること', 'What you will learn')}: ${c.outcomes.join(T('／', ' / '))}`);
  });
  t.training.options.items.forEach((o) => L.push(T(`- ${o.title}（${o.price}）: ${o.desc}`, `- ${o.title} (${o.price}): ${o.desc}`)));
  L.push(`- ${t.training.after.heading}: ${t.training.after.steps.map((x) => T(`${x.title}（${x.desc}）`, `${x.title} (${x.desc})`)).join(' → ')}`);
  t.training.faq.items.forEach((f) => { L.push(`- Q. ${f.q}`); L.push(`  A. ${f.a}`); });
  L.push('');
  L.push(T('## 導入事例（社名は掲載許諾が取れるまで伏せ、業種で紹介）', '## Case studies (company names withheld until permission is given; shown by industry)'));
  caseContent[lang].cases.forEach((c) => {
    L.push(T(`### ${c.title ?? c.industry}（${c.industry}・${U(`/cases/${c.slug}`)}）`, `### ${c.title ?? c.industry} (${c.industry}, ${U(`/cases/${c.slug}`)})`));
    L.push(c.summary);
    c.challenge.forEach((x) => L.push(`- ${T('課題', 'Challenge')}: ${x}`));
    c.approach.forEach((a) => L.push(`- ${T('打ち手', 'Approach')}: ${a.title} — ${a.desc}`));
    if (c.result) L.push(`- ${T('成果', 'Result')}: ${c.result.label} — ${c.result.desc}`);
    c.metrics?.forEach((m) => L.push(`- ${T('数値', 'Figure')}: ${m.label} ${m.value}${m.unit}`));
    L.push('');
  });
  L.push(T('## 比較・選び方ガイド', '## Comparison guides'));
  guideContent[lang].guides.forEach((g) => {
    L.push(T(`### ${g.title}（${U(`/guide/${g.slug}`)}）`, `### ${g.title} (${U(`/guide/${g.slug}`)})`));
    L.push(g.lead);
    L.push(`| ${g.table.head.join(' | ')} |`);
    L.push(`|${g.table.head.map(() => ':--').join('|')}|`);
    g.table.rows.forEach((r) => L.push(`| ${r.join(' | ')} |`));
    g.sections.forEach((sec) => { L.push(`#### ${sec.heading}`); sec.paragraphs?.forEach((p) => L.push(p)); sec.list?.forEach((x) => L.push(`- ${x}`)); });
    g.faq.forEach((f) => { L.push(`- Q. ${f.q}`); L.push(`  A. ${f.a}`); });
    L.push('');
  });
  L.push(T('## 用語集', '## Glossary'));
  glossaryContent[lang].terms.forEach((x) => L.push(`- ${x.term}: ${x.definition}`));
  L.push('');
  L.push(T('## よくあるご質問（トップページ）', '## FAQ (home page)'));
  t.faq.items.forEach((f) => { L.push(`- Q. ${f.q}`); L.push(`  A. ${f.a}`); });
  L.push('');
  return L.join('\n');
};


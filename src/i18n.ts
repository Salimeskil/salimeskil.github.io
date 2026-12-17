export type Lang = 'en' | 'tr';
export const LANGS: Lang[] = ['en', 'tr'];

export const ui = {
  en: {
    subtitle: 'notes on gimbals, control loops and pointing',
    byline: 'Salim Eskil',
    nav: { articles: 'Articles', demos: 'Demos', videos: 'Videos', about: 'About', work: 'Work with me' },
    minRead: 'min read',
    contents: 'Contents',
    keyTakeaways: 'Key takeaways',
    videoLine: 'There is a video version of this article:',
    watchOnYt: 'watch on YouTube',
    subscribeLine: 'New videos go up on the',
    subscribeLink: 'Seeker Lab YouTube channel',
    correctionsLine: 'Found a mistake? Email me at',
    hireLine: 'I also tune controllers and lay out PCBs for other people.',
    hireLink: 'Here is how that works',
    hireFiverr: 'or order directly on Fiverr',
    draftBanner: 'Draft for review. This article is not published and only appears in the private preview.',
    draftLabel: 'draft',
    sampleBanner: 'Layout sample: this page only shows how equations, code and figures look. It is not a published article.',
    footer: 'Salim Eskil writes and maintains this site. The systems in the examples are made up or taken from textbooks.',
    comments: 'Comments',
    noPosts: 'Nothing published yet.',
    figure: 'Figure',
    prevPost: 'Previous article',
    nextPost: 'Next article',
    copy: 'Copy',
    copied: 'Copied',
  },
  tr: {
    subtitle: 'gimbal, kontrol döngüleri ve yönlendirme üzerine notlar',
    byline: 'Salim Eskil',
    nav: { articles: 'Yazılar', demos: 'Demolar', videos: 'Videolar', about: 'Hakkımda', work: 'Birlikte çalışalım' },
    minRead: 'dk',
    contents: 'İçindekiler',
    keyTakeaways: 'Kısaca',
    videoLine: 'Bu yazının video hali de var:',
    watchOnYt: "YouTube'da izle",
    subscribeLine: 'Yeni videolar',
    subscribeLink: 'Seeker Lab YouTube kanalına geliyor',
    correctionsLine: 'Bir hata gördüyseniz bana yazın:',
    hireLine: 'Başkaları için kontrolcü ayarlıyor ve PCB çiziyorum.',
    hireLink: 'Nasıl çalıştığım burada',
    hireFiverr: "ya da doğrudan Fiverr'dan sipariş verebilirsiniz",
    draftBanner: 'İnceleme taslağı. Bu yazı yayınlanmadı, yalnızca özel önizlemede görünüyor.',
    draftLabel: 'taslak',
    sampleBanner: 'Düzen örneği: bu sayfa yalnızca denklem, kod ve şekillerin nasıl göründüğünü gösteriyor. Yayınlanmış bir yazı değil.',
    footer: 'Bu siteyi Salim Eskil yazıyor ve yönetiyor. Örneklerdeki sistemler uydurma ya da ders kitaplarından.',
    comments: 'Yorumlar',
    noPosts: 'Henüz yayınlanan yazı yok.',
    figure: 'Şekil',
    prevPost: 'Önceki yazı',
    nextPost: 'Sonraki yazı',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
  },
} as const;

export const t = (lang: Lang) => ui[lang];

/** '/articles/' -> '/tr/articles/' for Turkish */
export function lp(lang: Lang, path: string) {
  return lang === 'en' ? path : '/tr' + path;
}

export function langFromUrl(url: URL): Lang {
  return url.pathname.startsWith('/tr/') || url.pathname === '/tr' ? 'tr' : 'en';
}

/** Same page in the other language (pages share paths). */
export function otherLangPath(lang: Lang, pathname: string) {
  let p = pathname.replace(/\.html$/, '').replace(/\/index$/, '/') || '/';
  if (lang === 'en') return p === '/' ? '/tr/' : '/tr' + p;
  return p.replace(/^\/tr(?=\/|$)/, '') || '/';
}

export function readingMinutes(text: string) {
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}

export function fmtDate(d: Date, lang: Lang) {
  return d.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

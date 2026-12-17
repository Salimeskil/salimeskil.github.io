// One place for everything Salim may want to change.
export const SITE = {
  name: 'Seeker Lab Notes',
  author: 'Salim Eskil',
  email: 'salimeskill@gmail.com',
  youtube: 'https://www.youtube.com/@SeekerLabHQ',
  youtubeSubscribe: 'https://www.youtube.com/@SeekerLabHQ?sub_confirmation=1',
  instagram: 'https://www.instagram.com/seekerlabhq/',
  fiverr: 'https://www.fiverr.com/salim_eskil',
  // Giscus comments: fill these after creating a public GitHub repo with Discussions on.
  giscus: null as null | { repo: string; repoId: string; category: string; categoryId: string },
  // Cloudflare Web Analytics token, added after the site is live.
  cfAnalyticsToken: null as null | string,
};

export const VIDEOS = [
  {
    id: 'oKAZe0CP7D0',
    kind: 'trailer',
    title: { en: 'Welcome to Seeker Lab', tr: 'Seeker Lab’e hoş geldiniz' },
  },
  {
    id: 'Jo0RasbRtlc',
    kind: 'long',
    title: { en: 'How a Gimbal Keeps a Camera Perfectly Still', tr: 'Bir gimbal kamerayı nasıl sabit tutar' },
  },
  {
    id: 'KSTg5HkfhS4',
    kind: 'short',
    title: { en: "This Drone Is Shaking. Its Camera Isn't.", tr: 'Drone sallanıyor, kamerası sallanmıyor' },
  },
];

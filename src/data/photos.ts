export type Photo = {
  src: string
  alt: string
  width: number
  height: number
}

export const photos = {
  nightlife: {
    src: import.meta.env.BASE_URL + 'images/vegas-nightlife.jpg',
    alt: 'Las Vegas Strip at night with neon signs, palm trees, and light trails',
    width: 2000,
    height: 1338,
  },
  skyline: {
    src: import.meta.env.BASE_URL + 'images/vegas-skyline.jpg',
    alt: 'Las Vegas Valley skyline at dusk with mountains on the horizon',
    width: 2000,
    height: 1235,
  },
  welcome: {
    src: import.meta.env.BASE_URL + 'images/welcome-sign.jpg',
    alt: 'Welcome to Fabulous Las Vegas neon sign glowing at night',
    width: 1800,
    height: 1200,
  },
  fremont: {
    src: import.meta.env.BASE_URL + 'images/fremont-night.jpg',
    alt: 'Fremont Street neon lights and downtown Las Vegas signage at night',
    width: 1600,
    height: 2133,
  },
  stripNight: {
    src: import.meta.env.BASE_URL + 'images/vegas-strip-night.jpg',
    alt: 'Las Vegas Strip storefronts and neon guitar sign at night',
    width: 1800,
    height: 1196,
  },
  downtown: {
    src: import.meta.env.BASE_URL + 'images/downtown-vegas.jpg',
    alt: 'Downtown Las Vegas casino lights and street energy at dusk',
    width: 1600,
    height: 2400,
  },
  aerial: {
    src: import.meta.env.BASE_URL + 'images/vegas-aerial.jpg',
    alt: 'Aerial view of the Las Vegas Strip with desert mountains beyond',
    width: 1800,
    height: 1350,
  },
  daySkyline: {
    src: import.meta.env.BASE_URL + 'images/vegas-day-skyline.jpg',
    alt: 'Las Vegas skyline towers under a bright desert sky',
    width: 1800,
    height: 1349,
  },
  localOwners: {
    src: import.meta.env.BASE_URL + 'images/local-owners.jpg',
    alt: 'Local business owners sitting together outside their storefront',
    width: 1800,
    height: 1200,
  },
  storefront: {
    src: import.meta.env.BASE_URL + 'images/storefront-owner.jpg',
    alt: 'Shop owner smiling in the doorway of a local storefront',
    width: 1800,
    height: 1200,
  },
  shopOwners: {
    src: import.meta.env.BASE_URL + 'images/shop-owners.jpg',
    alt: 'Cafe owners standing together behind the counter of their shop',
    width: 1600,
    height: 2395,
  },
  studioCollab: {
    src: import.meta.env.BASE_URL + 'images/studio-collab.jpg',
    alt: 'Creative collaborators working together on laptops',
    width: 1800,
    height: 1200,
  },
  webReview: {
    src: import.meta.env.BASE_URL + 'images/web-review.jpg',
    alt: 'Two collaborators reviewing a website layout on a desktop screen',
    width: 1800,
    height: 1202,
  },
  laptopSite: {
    src: import.meta.env.BASE_URL + 'images/laptop-site.jpg',
    alt: 'Laptop on a desk displaying a business website',
    width: 1800,
    height: 1200,
  },
  codeLaptop: {
    src: import.meta.env.BASE_URL + 'images/code-laptop.jpg',
    alt: 'Hands coding a website on a laptop',
    width: 1800,
    height: 1193,
  },
  webBuilder: {
    src: import.meta.env.BASE_URL + 'images/web-builder.jpg',
    alt: 'Web developer working on a laptop in a cafe',
    width: 1800,
    height: 1200,
  },
  wireframe: {
    src: import.meta.env.BASE_URL + 'images/wireframe.jpg',
    alt: 'Notebook with website wireframe sketches beside a phone',
    width: 1800,
    height: 1201,
  },
  designDesk: {
    src: import.meta.env.BASE_URL + 'images/design-desk.jpg',
    alt: 'Design desk with monitors showing website layouts',
    width: 1800,
    height: 1200,
  },
} as const satisfies Record<string, Photo>

export const galleryPhotos: Photo[] = [
  photos.designDesk,
  photos.laptopSite,
  photos.wireframe,
  photos.webReview,
  photos.nightlife,
  photos.codeLaptop,
  photos.welcome,
  photos.webBuilder,
  photos.fremont,
  photos.studioCollab,
  photos.localOwners,
  photos.aerial,
  photos.storefront,
  photos.daySkyline,
  photos.shopOwners,
  photos.stripNight,
]

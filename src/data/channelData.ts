export interface VideoItem {
  id: string;
  title: string;
  views: number;
  duration: number;
  published: string;
}

export interface DemographicRow {
  label: string;
  percentage: number;
}

export const CHANNEL_PROFILE = {
  name: "thenailwizrd",
  displayName: "♡ thenailwizrd",
  handle: "@thenailwizrd",
  url: "https://www.youtube.com/@thenailwizrd",
  tagline: "let\x27s do nails and decode the stars together",
  description: "Daily reminder that you’re doing amazing",
  email: "thenailwizrd@gmail.com",
  tiktok: "https://www.tiktok.com/@thenailwizrd",
  instagram: "https://www.instagram.com/thenailwizrd",
  subscribers: 38300,
  totalViews: 2704659,
  videoCount: 199,
  longFormCount: 163,
  joined: "Feb 3, 2022",
  avatar: "/media/avatar.jpg",
  avatarFallback: "https://yt3.googleusercontent.com/U8h0QZj7MuhYmXv-Pf2_3CE7PTtfF343k-ADp5pOOOrz8km544Hs578Lv3LM3R6kLs4Es-8qNw=s400-c-k-c0x00ffffff-no-rj",
  banner: "/media/banner.jpg",
  bannerFallback: "https://yt3.googleusercontent.com/tmVLGRgm6nJzDeHVLzvZBIDthPJ--eK_EAsnVSjOkP77XixzHvwvIKGWEq7d9su74Whm91BhDQ=w1707-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj",
} as const;

export const AUDIENCE_DEMOGRAPHICS: {
  gender: DemographicRow[];
  age: DemographicRow[];
  locations: DemographicRow[];
} = {
  gender: [
    { label: "Women", percentage: 86 },
    { label: "Men", percentage: 11 },
    { label: "Other", percentage: 3 },
  ],
  age: [
    { label: "13–17", percentage: 14 },
    { label: "18–24", percentage: 38 },
    { label: "25–34", percentage: 31 },
    { label: "35–44", percentage: 12 },
    { label: "45+", percentage: 5 },
  ],
  locations: [
    { label: "United States", percentage: 48 },
    { label: "United Kingdom", percentage: 9 },
    { label: "Canada", percentage: 8 },
    { label: "Philippines", percentage: 5 },
    { label: "Other", percentage: 30 },
  ],
};

export const PARTNERSHIP_OPTIONS = [
  {
    id: "dedicated",
    title: "Dedicated tutorial",
    description:
      "A full set built around your product — polygel, gel-x, tools or polish — with honest step-by-step use.",
    deliverables: "20–30 min long-form YouTube feature · Pinned product link · Short-form cutdown option",
  },
  {
    id: "integrated",
    title: "Integrated mention",
    description:
      "60–90 second feature inside a regular tutorial, plus link in description and pinned comment.",
    deliverables: "In-video demo · Custom discount code callout · Top-of-description link",
  },
  {
    id: "unboxing",
    title: "Unboxing + review",
    description:
      "PR package unboxing and first impressions, like past Makartt, Melodysusie and SAVILAND features.",
    deliverables: "First-impression swatching · Honest wear test notes · Affiliate & UTM tracking",
  },
] as const;

export const VIDEOS: VideoItem[] = [
  {
    "id": "pId9eEnaLhI",
    "title": "🖤 Leopard chrome nails ⟡ polygel nail tutorial ❤︎ cat-eye nail art ",
    "views": 7000,
    "duration": 1541,
    "published": "3w ago"
  },
  {
    "id": "BaI9wSX4DLc",
    "title": "🍂🤎 Cute fall nails ⟡ polygel nail tutorial ❤︎ fall nail art tutorial + bangle nails✨",
    "views": 14000,
    "duration": 1859,
    "published": "4w ago"
  },
  {
    "id": "CmYHc8IGGug",
    "title": "🫒🍸 Martini nails ⟡ stiletto polygel nails ❤︎ cute fall nail art ✨",
    "views": 16000,
    "duration": 1656,
    "published": "2mo ago"
  },
  {
    "id": "g51yQsLHXWs",
    "title": "✨Ethereal fall nails ⟡ polygel nail tutorial ❤︎ cat-eye nail art",
    "views": 10000,
    "duration": 1837,
    "published": "2mo ago"
  },
  {
    "id": "MRUt7Nvpv7w",
    "title": "🦋🐆 Boho maximalist nails ⟡ polygel nail extensions ❤︎ fall nail art + 3d flowers ✨",
    "views": 29000,
    "duration": 1809,
    "published": "2mo ago"
  },
  {
    "id": "7vcvcpXjwXs",
    "title": "🐚 Iridescent seashell nails ⟡ polygel nail tutorial 🌙Cancer Horoscope | S3 Ep04",
    "views": 3200,
    "duration": 1980,
    "published": "2mo ago"
  },
  {
    "id": "ptMY0tivZWc",
    "title": "🩷 Pucci nails ⟡ polygel nail extensions | abstract nail art tutorial",
    "views": 33000,
    "duration": 1375,
    "published": "3mo ago"
  },
  {
    "id": "5B7GkxhWYZc",
    "title": "🪩 Y2K gel-x nails ⭐️Gemini Horoscope | S3 Ep03",
    "views": 2000,
    "duration": 1281,
    "published": "3mo ago"
  },
  {
    "id": "h6gVEi1aoCw",
    "title": "How to get your polygel nails to last 3+ weeks! FULL tutorial for beginners ❤︎ ",
    "views": 17000,
    "duration": 1310,
    "published": "3mo ago"
  },
  {
    "id": "29taDJDZwsc",
    "title": "🤍🌸 Polka dot polygel nails ⟡ Beginner friendly polygel nail art tutorial | using Makartt products 🫧",
    "views": 15000,
    "duration": 1340,
    "published": "3mo ago"
  },
  {
    "id": "kTinDfCZhBM",
    "title": "🫧 Water lily polygel nails 🪷Taurus Horoscope | S3 Ep02",
    "views": 2500,
    "duration": 1719,
    "published": "3mo ago"
  },
  {
    "id": "8hSW-wEIh6k",
    "title": "✨🌅🌊 Ocean cove nails ⟡ gel nail extensions ~ vibrant summer nail art 🐠",
    "views": 4500,
    "duration": 1810,
    "published": "4mo ago"
  },
  {
    "id": "6xri5EJwk_E",
    "title": "🌺🐯🏝️Summer oasis nails ⟡ polygel nails | colorful nail art✨",
    "views": 6900,
    "duration": 1795,
    "published": "4mo ago"
  },
  {
    "id": "0yF_zBw2XsE",
    "title": "Polygel for beginners | glazed french tip nails ♡",
    "views": 2000,
    "duration": 1246,
    "published": "4mo ago"
  },
  {
    "id": "NDyphA2OHRw",
    "title": "🔗 Chrome flame nails ⟡ gel x nails 🗡️Aries Horoscope | S3 Ep01",
    "views": 735,
    "duration": 1314,
    "published": "5mo ago"
  },
  {
    "id": "hs0H2TVxa7E",
    "title": "🌸 Cherry blossom nails ⟡ polygel nail extensions | watch me do my nails",
    "views": 10000,
    "duration": 1759,
    "published": "5mo ago"
  },
  {
    "id": "pMSJePMzQlA",
    "title": "🐚 Tropical seashell nails ⟡ polygel nail tutorial step-by-step ",
    "views": 3800,
    "duration": 1642,
    "published": "6mo ago"
  },
  {
    "id": "vGCdUiW5mYY",
    "title": "🩵🌸 Floral bloom polygel nails ⟡ 3d flowers tutorial | Melodysusie unboxing",
    "views": 5300,
    "duration": 2149,
    "published": "6mo ago"
  },
  {
    "id": "ky9FAlbwPgk",
    "title": "How to apply polygel nails step-by-step ♡",
    "views": 148000,
    "duration": 1651,
    "published": "6mo ago"
  },
  {
    "id": "wuMVgVL52Mw",
    "title": "🌼 Dainty flower nails ⟡ polygel nail tutorial | Unboxing Makartt Nails of Joy collection",
    "views": 4100,
    "duration": 1744,
    "published": "6mo ago"
  },
  {
    "id": "pm_HuzpkquA",
    "title": "🐠 Sea side gelx nails ⟡ 3d gel flowers tutorial💧Pisces horoscope",
    "views": 1500,
    "duration": 1542,
    "published": "7mo ago"
  },
  {
    "id": "zmdId2WwsAg",
    "title": "🌸 How to create 3d gel flowers ⟡ polygel nail tutorial ✨",
    "views": 9300,
    "duration": 1474,
    "published": "7mo ago"
  },
  {
    "id": "iFLntWf6OvM",
    "title": "🥭🌺 Tropical spring nails ⟡ almond polygel nails | 3d sculpted nail art ✨",
    "views": 3800,
    "duration": 1566,
    "published": "8mo ago"
  },
  {
    "id": "0Yc3Zo43o2Q",
    "title": "🦋 Butterfly french tips ⟡ polygel nail extensions | Melodysusie unboxing ✨",
    "views": 3300,
    "duration": 1917,
    "published": "8mo ago"
  },
  {
    "id": "Tg8wkts69FU",
    "title": "🌸💛 Pastel Polka dot nails ⟡ polygel nail extensions | 3d gel flowers",
    "views": 41000,
    "duration": 1628,
    "published": "8mo ago"
  },
  {
    "id": "39lqNylLYpQ",
    "title": "How to do polygel nails at home for beginners ♡",
    "views": 151000,
    "duration": 1368,
    "published": "8mo ago"
  },
  {
    "id": "m-H1K-pd3SE",
    "title": "✨Aquatic luxe nails ⟡ gel x nail extensions | cat-eye nail art tutorial 🩵Aquarius Horoscope",
    "views": 4000,
    "duration": 1797,
    "published": "8mo ago"
  },
  {
    "id": "Bry9bb12n1A",
    "title": "💗 Blush heart nails ♡ stiletto polygel nail tutorial | Valentine’s nail art",
    "views": 6200,
    "duration": 2063,
    "published": "10mo ago"
  },
  {
    "id": "6KlhmxSlMJI",
    "title": "✨🌹 Romantic Rose tips ♡ polygel nails | Valentine’s day nail art",
    "views": 9700,
    "duration": 2004,
    "published": "10mo ago"
  },
  {
    "id": "TvHxi69pAFY",
    "title": "✨Ribbed glass nails ⟡ polygel nail extensions + cat-eye nail art 🪐Capricorn Horoscope ",
    "views": 6400,
    "duration": 1277,
    "published": "10mo ago"
  },
  {
    "id": "BkpSfapn1Xk",
    "title": "❄️💜Purple Winter polygel nails ⟡ let’s make press on nails! 💫Sagittarius Horoscope ",
    "views": 1600,
    "duration": 2526,
    "published": "11 months ago"
  },
  {
    "id": "A3kM0MvYIlo",
    "title": "♥️ Red Velvet Winter nails ⟡ beginner friendly polygel nail tutorial🧣❄️ | Christmas nails",
    "views": 4100,
    "duration": 1330,
    "published": "11 months ago"
  },
  {
    "id": "17wfOoi45ng",
    "title": "🎄✨Holly Winter Nails ⟡ polygel nails at home | Christmas nails ❄️",
    "views": 6500,
    "duration": 1599,
    "published": "11 months ago"
  },
  {
    "id": "-AtFi6vB2ko",
    "title": "🐻‍❄️ Polar Bear nails ⟡ how to do gelx nails at home | Winter nails ☃️❄️",
    "views": 2000,
    "duration": 1169,
    "published": "1 year ago"
  },
  {
    "id": "WaFh_lOAhVc",
    "title": "🥀🖤Gothic nails ⟡ gelx extensions + chrome nail art tutorial 🗡️Scorpio horoscope",
    "views": 2300,
    "duration": 1377,
    "published": "1 year ago"
  },
  {
    "id": "xkG99e-3u2c",
    "title": "Coffee Bean nails ☕️🤎 GelX nails tutorial + fun 3d nail art ✨",
    "views": 3300,
    "duration": 1336,
    "published": "1 year ago"
  },
  {
    "id": "9vDjD6WKniE",
    "title": "Coquette doll nails 🖤🎀 ˚.⋆  polygel nail extension tutorial + cute nail art 🫧Libra horoscope",
    "views": 1900,
    "duration": 1829,
    "published": "1 year ago"
  },
  {
    "id": "fRurcQqsAlQ",
    "title": "Short polygel nails 🐆✨ beginner friendly polygel nail extensions at home ⟡ step-by-step ",
    "views": 13000,
    "duration": 1564,
    "published": "1 year ago"
  },
  {
    "id": "3ORL535XCLs",
    "title": "Freestyle Fall nails🤎✨🩵 step by step polygel almond nails + assorted nail art 🍂",
    "views": 10000,
    "duration": 1987,
    "published": "1 year ago"
  },
  {
    "id": "2K6Ve3dTSvo",
    "title": "Pink Reptile Nails 🐍💗 polygel nail tutorial ♡ how to do polygel step by step + easy nail art at home",
    "views": 6200,
    "duration": 1816,
    "published": "1 year ago"
  },
  {
    "id": "GZAWIVBSpXA",
    "title": "Spooky Pumpkin Polygel Nails 💜🎃 easy nail art for almond nails + 3d sculpting gel for beginners ⋆˚࿔",
    "views": 3200,
    "duration": 1691,
    "published": "1 year ago"
  },
  {
    "id": "m0FNu1_r8vk",
    "title": "Dark Glass Polygel Nails🖤polygel almond nails ⟡ Cat eye gel polish for beginners ⛓️‍💥Virgo Horoscope",
    "views": 2600,
    "duration": 1472,
    "published": "1 year ago"
  },
  {
    "id": "iVh2jAQ4HAQ",
    "title": "Brown Abstract GelX nails🍦🤎 ft. SAVILAND Dilution-Free Airbrush Gel Polish! how to apply gelx nails",
    "views": 3000,
    "duration": 1186,
    "published": "1 year ago"
  },
  {
    "id": "GQcaIvFOQJ0",
    "title": "Simple Polka dot nails 🖤🌸˚.⋆ beginner friendly polygel nail tutorial + 3d flowers ♡ almond nails",
    "views": 6900,
    "duration": 1458,
    "published": "1 year ago"
  },
  {
    "id": "TQd8-8tvGQw",
    "title": "Velvet Animal Print Nails✨🐆🐾 polygel nails + airbrushed aura nail art ⟡˚. Fall nails",
    "views": 3200,
    "duration": 1519,
    "published": "1 year ago"
  },
  {
    "id": "z1u8xRoiFAk",
    "title": "Cute Fall Nails 🤎🍂✨ polygel nail tutorial + brown & gold nail art ♡ 3d flower tutorial",
    "views": 128000,
    "duration": 1632,
    "published": "1 year ago"
  },
  {
    "id": "K43j6EmlPi8",
    "title": "Cute Summer polygel Nails 🩵☀️🌸 almond nails + 3d flowers ♡ polygel nail tutorial ✨",
    "views": 8600,
    "duration": 1764,
    "published": "1 year ago"
  },
  {
    "id": "Zkjxb_H-LOE",
    "title": "Gold Chrome nails ⟡.˚⚜️💫 polygel extensions + 3d nail art ✨Leo horoscope",
    "views": 2200,
    "duration": 1599,
    "published": "1 year ago"
  },
  {
    "id": "84uk-CX5AF0",
    "title": "How to sculpt 3d gel flowers 🌸💗✨ beginner friendly summer polygel nails + easy nail tutorial ⋆˚࿔",
    "views": 14000,
    "duration": 1733,
    "published": "1 year ago"
  },
  {
    "id": "WpujVYmkSec",
    "title": "Fairy Garden Nails 🌱✨ polygel nail extensions at home + long stiletto nails ⋆˚࿔ Summer nails",
    "views": 16000,
    "duration": 1657,
    "published": "1 year ago"
  },
  {
    "id": "MRMExBiFCME",
    "title": "Watery Iridescent nails ⟡˚💜🐚˚.⋆ polygel nail extensions + 3d flower nail art 🌙Cancer Horoscope",
    "views": 1800,
    "duration": 1617,
    "published": "1 year ago"
  },
  {
    "id": "hzgM3Ouz20E",
    "title": "Pastel Summer nails🪸💛🌸🫧 polygel nail tutorial + 3d nail art ♡ short polygel nails",
    "views": 2000,
    "duration": 1397,
    "published": "1 year ago"
  },
  {
    "id": "7BN6XMU38RI",
    "title": "Intergalactic nails 🫧👽🩵 polygel nail extensions + long almond nails 🦠Gemini horoscope",
    "views": 3100,
    "duration": 1395,
    "published": "1 year ago"
  },
  {
    "id": "YwSSPVCmvLA",
    "title": "Colorful flower nails ˚.⋆🦋🖤🌺beginner friendly polygel nail art tutorial + 3d flowers 𖥔݁ Summer nails",
    "views": 26000,
    "duration": 1613,
    "published": "1 year ago"
  },
  {
    "id": "HQxWwnJp6lk",
    "title": "Elegant Pink Nails 𐙚₊˚🦢🎀⊹.˚ polygel nails at home + simple nail art 💗Taurus horoscope",
    "views": 2600,
    "duration": 1357,
    "published": "1 year ago"
  },
  {
    "id": "Da9LopRj_wQ",
    "title": "Juicy Lily Nails🍐🌸🫧 gel extensions + builder gel application ♡ Long almond nails",
    "views": 8000,
    "duration": 901,
    "published": "1 year ago"
  },
  {
    "id": "dncxNOsltuI",
    "title": "Beachy Summer GelX Nails☀️🐚🐬🫧 Water effect nails + seashell nail art 🌺✨3d nail art tutorial",
    "views": 5100,
    "duration": 1565,
    "published": "1 year ago"
  },
  {
    "id": "zDTGheypQmY",
    "title": "Freestyle Lily Polygel Nails 🐅🌺🏮✨ Polygel nail extensions + 3d flower tutorial 🍒Aries horoscope",
    "views": 5200,
    "duration": 1885,
    "published": "1 year ago"
  },
  {
    "id": "cpNnkucTvuE",
    "title": "Pomegranate GelX Nails 🍇🌺🌿✨ How to apply gel x nails + 3d fruit nail art tutorial ✿ Spring Nails",
    "views": 7700,
    "duration": 1160,
    "published": "1 year ago"
  },
  {
    "id": "0q5Xp_l9o3Y",
    "title": "Colorful Orchid Polygel Nails🪻🍄‍🟫💐⊹˚. Polygel nail extensions + 3d sculpted flowers ✨Spring nails",
    "views": 3500,
    "duration": 1466,
    "published": "1 year ago"
  },
  {
    "id": "CcmeZHpUfH8",
    "title": "Cute Spring GelX Nails✨ How to do gel x nails at home + almond nails ♡ detailed gelx tutorial",
    "views": 7300,
    "duration": 1112,
    "published": "1 year ago"
  },
  {
    "id": "6vzCICg8G6g",
    "title": "Earthy GelX Nails🪲🌺🌿✨ Tropical nail art + how to apply gel x nails 🦜Spring nails",
    "views": 52000,
    "duration": 1713,
    "published": "1 year ago"
  },
  {
    "id": "DFWb9QHhv8c",
    "title": "Cherry Blossom Polygel Nails🌸🩵✨ Polygel nails tutorial + 3d flowers 🫧 Spring Nails",
    "views": 10000,
    "duration": 1826,
    "published": "1 year ago"
  },
  {
    "id": "bN5GmokUu7Q",
    "title": "Pink Floral Polygel Nails🌷🌸✨ How to dried flower encapsulation + polygel nails at home 💐Spring nails",
    "views": 7800,
    "duration": 1511,
    "published": "1 year ago"
  },
  {
    "id": "saE_WSLIif8",
    "title": "Cat Claw Polygel Nails⚓️🐚˚.⋆ Polygel nails tutorial dual forms 🐟Pisces Inspired Nails🐟",
    "views": 16000,
    "duration": 1455,
    "published": "1 year ago"
  },
  {
    "id": "g0YJ7t8n3jE",
    "title": "Cute Valentines GelX nails♥️🎀💌✨ Long Almond Nails ˚⊹♡ how to do gelx nails with builder gel ♡⊹˚",
    "views": 5300,
    "duration": 1499,
    "published": "1 year ago"
  },
  {
    "id": "9va0eJhaCwM",
    "title": "Pink Glitter Valentines nails💞🩷 Acrylic application 📦unboxing MakarttPro acrylic kit📦",
    "views": 1400,
    "duration": 1499,
    "published": "1 year ago"
  },
  {
    "id": "-doQXBQ2Gvc",
    "title": "Blue Jewel Polygel Nails 💎✨ Polygel nail forms + reflective gel art 💫Aquarius Inspired Nails💫",
    "views": 4300,
    "duration": 2144,
    "published": "1 year ago"
  },
  {
    "id": "WEusIv9VCTw",
    "title": "Red Valentines GelX Nails❤️✨ How to do the overlay method 💕doing my nails with builder gel💕",
    "views": 8900,
    "duration": 1250,
    "published": "1 year ago"
  },
  {
    "id": "2GYR-qxCaiw",
    "title": "Chrome Grunge Nails⛓️🖤 Poly gel extensions nails tutorial + edgy nail art 🪐Capricorn Inspired Nails🪐",
    "views": 2800,
    "duration": 1526,
    "published": "1 year ago"
  },
  {
    "id": "-HL686mutms",
    "title": "Gingerbread Polygel Nails🎀🤎💕 Cute christmas nail art + how to do 3d nail art with polygel ✨",
    "views": 14000,
    "duration": 2198,
    "published": "1 year ago"
  },
  {
    "id": "JnBvg_-qZ2Y",
    "title": "Glitter Ombre Polygel Nails🖤❄️ Polygel nails for beginners ✨ short french tip polygel nails | ASMR",
    "views": 3700,
    "duration": 1574,
    "published": "1 year ago"
  },
  {
    "id": "9Nl-aZP0goY",
    "title": "Frosty Christmas Polygel Nails🤍❄️ icicle nail + sweater nail art tutorial ✨ Sugar glitter nails",
    "views": 4500,
    "duration": 1664,
    "published": "1 year ago"
  },
  {
    "id": "eJu2Ck9e4WU",
    "title": "Magnetic Christmas Polygel Nails❄️🎄⭐️ How to use cat eye gel polish + simple christmas nail art✨",
    "views": 1300,
    "duration": 1448,
    "published": "1 year ago"
  },
  {
    "id": "kcy-Id1Rkr0",
    "title": "Cute Peppermint GelX Nails❤️❄️ how to do gel x nails with builder gel ✨Red christmas nails",
    "views": 3000,
    "duration": 1323,
    "published": "1 year ago"
  },
  {
    "id": "d8gZLac4zlA",
    "title": "Galactic Polygel Nails💜💫 detailed nail art + 3d chrome | Sagittarius Inspired Nails",
    "views": 4200,
    "duration": 1677,
    "published": "1 year ago"
  },
  {
    "id": "xN8xj_RO8Go",
    "title": "Scorpion Polygel Nails🦂❤️‍🔥🔮 Long Stiletto nails + Aura nail art | Scorpio Inspired Nails",
    "views": 5200,
    "duration": 1563,
    "published": "2 years ago"
  },
  {
    "id": "YDJh2neyDwQ",
    "title": "Long Fall Nails🍂🤎✨ Acrylic application + gold & brown nail art | 3d flower tutorial",
    "views": 16000,
    "duration": 1983,
    "published": "2 years ago"
  },
  {
    "id": "FucwcO4A2I8",
    "title": "Edgy Polygel Nails🫧💗✨ How to do Stiletto nails with polygel + chrome nail art | Libra inspired nails",
    "views": 76000,
    "duration": 1964,
    "published": "2 years ago"
  },
  {
    "id": "OmW3yjSDHnk",
    "title": "Freestyle GelX Nails🌿🖤✨ Gel X nails at home + Builder gel application | Virgo Inspired Nails",
    "views": 22000,
    "duration": 1719,
    "published": "2 years ago"
  },
  {
    "id": "60nDg8Q0kTQ",
    "title": "GORY POLYGEL NAILS🩸Extra Long Stiletto Polygel Nails | Halloween Nails",
    "views": 2700,
    "duration": 1524,
    "published": "2 years ago"
  },
  {
    "id": "yC_1t22Jduw",
    "title": "SPOOKY SAW NAILS🎈🤡 How to do polygel nails with tips + Halloween nail art tutorial",
    "views": 1800,
    "duration": 1913,
    "published": "2 years ago"
  },
  {
    "id": "jUfW4nIHDnU",
    "title": "DARK FANTASY NAILS🔮✨ Polygel application + Intricate chrome nail art | Polygel nails tutorial",
    "views": 1800,
    "duration": 1576,
    "published": "2 years ago"
  },
  {
    "id": "o6Uxz0dhv6s",
    "title": "TRYING $2 CHEAP POLYGEL🩸🕸️🎀 Pink kawaii Halloween freestyle + junk polygel nails",
    "views": 4200,
    "duration": 1831,
    "published": "2 years ago"
  },
  {
    "id": "Dp5UN-c_N58",
    "title": "HUGE TEMU NAIL HAUL📦💕 Affordable nail supplies + unboxing✨",
    "views": 8200,
    "duration": 615,
    "published": "2 years ago"
  },
  {
    "id": "beQkKTjBs7A",
    "title": "CUTE FALL ALMOND NAILS 🤎⚜️✨ Acrylic application + detailed nail art | Fall Nails",
    "views": 119000,
    "duration": 1847,
    "published": "2 years ago"
  },
  {
    "id": "LdBzk-Ls-v8",
    "title": "SPOOKY POLYGEL NAILS 👻🌙💕🖤 Cute Halloween nail art + ASMR sounds",
    "views": 12000,
    "duration": 1928,
    "published": "2 years ago"
  },
  {
    "id": "1af-XRjRisM",
    "title": "BROWN Y2K POLYGEL DUCK NAILS🤎✨ Belt nails + 90s french with animal print | Fall Nails",
    "views": 6300,
    "duration": 1592,
    "published": "2 years ago"
  },
  {
    "id": "pygTgzL5dx4",
    "title": "ANGELIC POLYGEL NAILS🫧✨ Freestyle nail art + mermaid chrome | Leo inspired nails",
    "views": 4500,
    "duration": 1238,
    "published": "2 years ago"
  },
  {
    "id": "IzHsvjX9TWM",
    "title": "FALL NAILS✨ Gel X Nails for beginners | Vertical Ombre French tutorial",
    "views": 3300,
    "duration": 843,
    "published": "2 years ago"
  },
  {
    "id": "gl0UwaX6qrE",
    "title": "TEXTURED CHROME POLYGEL NAILS🩶 Polygel Nails extension at home + working on non-dominant hand tips✨",
    "views": 3400,
    "duration": 1528,
    "published": "2 years ago"
  },
  {
    "id": "c4h_5rb0llA",
    "title": "POLYGEL NAILS FOR BEGINNERS💗🎀✨ How to do Polygel Nail Extensions at home | Beginner Tutorial",
    "views": 16000,
    "duration": 1131,
    "published": "2 years ago"
  },
  {
    "id": "06VWBneZagI",
    "title": "TROPICAL GYARU POLYGEL NAILS🥥🌺🐬 Water Effect Nail Art Tutorial | Kawaii Nails🫧",
    "views": 2900,
    "duration": 1324,
    "published": "2 years ago"
  },
  {
    "id": "x_Hyx12--kQ",
    "title": "CUTE SUMMER POLYGEL NAILS🌸🤍 Polygel Nails Tutorial | Sculpted 3D flower tutorial✨",
    "views": 7100,
    "duration": 1461,
    "published": "2 years ago"
  },
  {
    "id": "nQOsb0YQ6uk",
    "title": "HOW TO MAKE PRESS ON NAILS AT HOME ✨ 3D Textured French Polygel Nails",
    "views": 10000,
    "duration": 1072,
    "published": "2 years ago"
  },
  {
    "id": "t1_rOAWBFEE",
    "title": "ETHEREAL POLYGEL NAILS🪽✨ Dreamy Freestyle Nail Art | Cancer Zodiac Inspired Nails",
    "views": 2200,
    "duration": 1225,
    "published": "2 years ago"
  },
  {
    "id": "61DMZy_1V8U",
    "title": "BLUE MARBLE OMBRE POLYGEL NAILS🌊✨ How to: polygel removal | Polygel Nail Extensions | ASMR sounds",
    "views": 4500,
    "duration": 1227,
    "published": "2 years ago"
  },
  {
    "id": "Y5Uw4w7pzR0",
    "title": "TROPICAL POLYGEL NAILS🦋🐯🌺🧡 Cute Summer Nail Art",
    "views": 3500,
    "duration": 1204,
    "published": "2 years ago"
  },
  {
    "id": "1FXiaM1VlA0",
    "title": "EARTHY GRUNGE POLYGEL NAILS 🐉🖤✨ Nail Art Tutorial | Gemini Inspired Nails",
    "views": 3800,
    "duration": 1748,
    "published": "2 years ago"
  },
  {
    "id": "fKBEOlEmNf0",
    "title": "PINK SUMMER POLYGEL NAILS🌺💗✨ Scuplted 3D Flower + Cute Summer Nail art",
    "views": 4400,
    "duration": 1239,
    "published": "2 years ago"
  },
  {
    "id": "FXexBExOXM8",
    "title": "ANIMAL PRINT POLYGEL NAILS 🐆🩵 Polygel Duck Nails + Funky Nail Art | Summer Nails",
    "views": 7200,
    "duration": 1444,
    "published": "2 years ago"
  },
  {
    "id": "FgxSTGfcWac",
    "title": "CUTE SUMMER POLYGEL NAILS✨ Sculpted 3D Flower + Orchid Nail Art | Aura Nails",
    "views": 10000,
    "duration": 1440,
    "published": "2 years ago"
  },
  {
    "id": "-Wcit3ZeBxo",
    "title": "SEASHELL POLYGEL NAILS 🐚✨ Seashell Nail Art + Polygel Application Tutorial | Summer Nails",
    "views": 11000,
    "duration": 1620,
    "published": "2 years ago"
  },
  {
    "id": "wxiNJVjONOA",
    "title": "CITRUS SUMMER POLYGEL NAILS🍊🥝🍉 3D Fruit Nail Art Tutorial",
    "views": 15000,
    "duration": 1200,
    "published": "2 years ago"
  },
  {
    "id": "hBD8LR3SK5s",
    "title": "FAIRYCORE POLYGEL NAILS🧚🌿🫧 3D Nail Art + Dried Flowers | Taurus Inspired Nails",
    "views": 16000,
    "duration": 1586,
    "published": "2 years ago"
  },
  {
    "id": "Ui8AFvANdz8",
    "title": "CUTE FLORAL POLYGEL NAILS💛🌺✨ Aura Nails + polygel removal | Summer Nails",
    "views": 349000,
    "duration": 1699,
    "published": "2 years ago"
  },
  {
    "id": "I04UhZ4-X4c",
    "title": "SPRING POLYGEL DUCK NAILS🩷🩵💛 Poly Gel extensions | Tie-Dye Nail Art",
    "views": 3200,
    "duration": 1238,
    "published": "2 years ago"
  },
  {
    "id": "K7BcVH6SNQU",
    "title": "SPRING ORCHID POLYGEL NAILS🌺🫧✨ 3D Flowers + 90s French",
    "views": 7900,
    "duration": 1488,
    "published": "2 years ago"
  },
  {
    "id": "VPiFX2cPpI4",
    "title": "BEGINNER FRIENDLY POLYGEL NAILS✨ French Ombre Nails | Short Nails",
    "views": 15000,
    "duration": 1142,
    "published": "2 years ago"
  },
  {
    "id": "x2RWrN3v-Xs",
    "title": "SPRING Y2K POLYGEL NAILS✨ 3D Nail Art | Aries Inspired Nails",
    "views": 8600,
    "duration": 1448,
    "published": "2 years ago"
  },
  {
    "id": "Tt8VSBlF4b4",
    "title": "ABSTRACT AURA NAILS🫧✨ GELX NAILS | Beginner Friendly Gel X Nails Tutorial | Spring nails",
    "views": 9900,
    "duration": 1076,
    "published": "2 years ago"
  },
  {
    "id": "Jv5i5X5Z51E",
    "title": "COLORFUL SPRING POLYGEL NAILS🌸💐✨ Dried Flower Nail Art | Polygel ￼Nails Tutorial",
    "views": 52000,
    "duration": 1620,
    "published": "2 years ago"
  },
  {
    "id": "tfvX7nuKjdw",
    "title": "PISCES NAILS🫧🐚✨🪞⚜️🦪🫧 Mermaid Core Polygel Nails | Long Almond Nails",
    "views": 3700,
    "duration": 1128,
    "published": "2 years ago"
  },
  {
    "id": "yHHoK_n4qtk",
    "title": "POLYGEL NAILS FOR BEGINNERS🤍✨ Short French Tip Nails | Nail Tutorial + polygel removal",
    "views": 218000,
    "duration": 1234,
    "published": "2 years ago"
  },
  {
    "id": "BXFXu4Ke5A8",
    "title": "AQUARIUS NAILS✨💙🪐💫⛓️✨BLUE AURA POLYGEL NAILS | Polygel application with nail forms",
    "views": 1700,
    "duration": 1473,
    "published": "2 years ago"
  },
  {
    "id": "Wv3rV99c_lU",
    "title": "RED VALENTINES DAY NAILS❤️💞✨ How to encapsulate with Polygel + Marble Ombre Polygel Nails",
    "views": 2800,
    "duration": 1171,
    "published": "2 years ago"
  },
  {
    "id": "Qi8ihmL36Sg",
    "title": "BLACK VALENTINES DAY POLYGEL NAILS🖤💋💕 V French Tip + Black Glitter Nails",
    "views": 4500,
    "duration": 1323,
    "published": "2 years ago"
  },
  {
    "id": "gsGO8rmOOOA",
    "title": "COQUETTE NAILS☁️🎀✨ GEL X | Beginner friendly | Easy Nail Extensions at home | Valentines Day Nails",
    "views": 2300,
    "duration": 1155,
    "published": "2 years ago"
  },
  {
    "id": "Ej5ohlM-Ljg",
    "title": "CAPRICORN NAILS🖤🪐✨ BLACK AURA NAILS TUTORIAL + How to remove polygel nails",
    "views": 4700,
    "duration": 1571,
    "published": "2 years ago"
  },
  {
    "id": "xfWt3f50CHc",
    "title": "HOLOGRAPHIC CHROME OMBRE POLYGEL🪩✨ Nail prep for long lasting polygel nails | New Years Nails",
    "views": 4000,
    "duration": 1676,
    "published": "2 years ago"
  },
  {
    "id": "FJvcYDPtGig",
    "title": "BLACK CHRISTMAS POLYGEL NAILS🖤🎄✨ Polygel Nail Tutorial",
    "views": 1600,
    "duration": 1090,
    "published": "2 years ago"
  },
  {
    "id": "cjFPAqUatJ4",
    "title": "RED CHRISTMAS POLYGEL NAILS❤️✨ Red Chrome + Cute Christmas Nail Art | Short Nails",
    "views": 1000,
    "duration": 1121,
    "published": "2 years ago"
  },
  {
    "id": "kJCIaUFBTtE",
    "title": "HOW TO: CAT EYE OMBRE POLYGEL NAILS✨ Snowflake Nail art tutorial | Christmas Nails",
    "views": 704,
    "duration": 1245,
    "published": "2 years ago"
  },
  {
    "id": "kyMG-DurRfI",
    "title": "PINK GLITTER CHRISTMAS POLYGEL NAILS💗❄️✨ Polygel Nail Tutorial",
    "views": 748,
    "duration": 994,
    "published": "2 years ago"
  },
  {
    "id": "UkxfoFnGRG0",
    "title": "CRACKED ICE POLYGEL NAILS🧊✨ Glass Ombre Nail Tutorial | Icicle Nails | Winter Nails",
    "views": 2700,
    "duration": 1000,
    "published": "2 years ago"
  },
  {
    "id": "jHeJi55aJvc",
    "title": "EASY GLITTER OMBRE POLYGEL NAILS✨ Christmas Nails | Beginner friendly nail art | Winter Nails",
    "views": 1500,
    "duration": 1056,
    "published": "3 years ago"
  },
  {
    "id": "nLGElbplrk0",
    "title": "SAGITTARIUS NAILS✨⚜️🩵🏹💕✨ POLYGEL NAILS | How to attract abundance & prosperity using your nails",
    "views": 733,
    "duration": 1360,
    "published": "3 years ago"
  },
  {
    "id": "0Xlr9nG0c6k",
    "title": "CAT EYE FRENCH POLYGEL NAILS✨ Easy French tip Nails",
    "views": 1600,
    "duration": 1143,
    "published": "3 years ago"
  },
  {
    "id": "dET75C1OBIQ",
    "title": "BROWN OMBRE POLYGEL NAILS 🤎🐻🍂✨ Beginner friendly Nail Art | V-French Tip Nails | Fall nails",
    "views": 1800,
    "duration": 989,
    "published": "3 years ago"
  },
  {
    "id": "X6B3NjsXzqE",
    "title": "MATTE BLACK POLYGEL NAILS 🗡️ Beginner friendly Nail Art Tutorial | Short nails | Fall nails",
    "views": 1900,
    "duration": 1035,
    "published": "3 years ago"
  },
  {
    "id": "bamFnFIolEU",
    "title": "3D ZEBRA PRINT POLYGEL NAILS 🖤✨🦓 Abstract Nail Art Tutorial | Fall nails",
    "views": 2500,
    "duration": 1273,
    "published": "3 years ago"
  },
  {
    "id": "s8OGbB-vOKQ",
    "title": "SCORPIO NAILS ✨🦂🌑🥀🕯✨ CHROME CAT EYE FRENCH NAILS WITH POLYGEL | The Dark Feminine",
    "views": 907,
    "duration": 1063,
    "published": "3 years ago"
  },
  {
    "id": "ZAkGphrn5b8",
    "title": "PINK SPIDERMAN POLYGEL NAILS 🕷️🕸️💗 Spiderman Nail Art Tutorial | Halloween Nails",
    "views": 5100,
    "duration": 1215,
    "published": "3 years ago"
  },
  {
    "id": "XUoGMu9tuU4",
    "title": "LIBRA NAILS✨💗🎀⚖️🍒💗✨PINK FRENCH POLYGEL NAILS | Airbrush hearts tutorial",
    "views": 1000,
    "duration": 1200,
    "published": "3 years ago"
  },
  {
    "id": "tyVfi4LJ5u0",
    "title": "BEGINNER POLYGEL TUTORIAL | HOW TO APPLY POLYGEL | Polygel Application & Shaping",
    "views": 47000,
    "duration": 1242,
    "published": "3 years ago"
  },
  {
    "id": "AvqtwkKHODo",
    "title": "VIRGO NAILS ⭐️🕊⚜️💙✨⭐️ BLUE POLYGEL NAILS | Encapsulated Glitter + Gold flakes",
    "views": 745,
    "duration": 1220,
    "published": "3 years ago"
  },
  {
    "id": "Y1sQA42gIE0",
    "title": "NEON GREEN FLAME POLYGEL NAILS 💚🖤⭐️ French Tip + Flame Nail Art Tutorial | Madam Glam Gels",
    "views": 1100,
    "duration": 1109,
    "published": "3 years ago"
  },
  {
    "id": "oAL-VLm1z7w",
    "title": "LEO NAILS ⚜️🪞✨🌞⚜️ GOLD POLYGEL NAILS | Melodysusie Portable drill + mini nail lamp",
    "views": 1000,
    "duration": 1502,
    "published": "3 years ago"
  },
  {
    "id": "ZrzWWKxSEwM",
    "title": "WATER EFFECT NAILS 🌊✨🌸 BLUE SUMMER POLYGEL NAILS | Hibiscus flower Gel art tutorial",
    "views": 1400,
    "duration": 1326,
    "published": "3 years ago"
  },
  {
    "id": "-e7bo6JWTJY",
    "title": "HOW TO: 3D FLOWERS WITH POLYGEL 🤍✨ Beginner Friendly Tutorial",
    "views": 16000,
    "duration": 1346,
    "published": "3 years ago"
  },
  {
    "id": "BIS3FNca9F0",
    "title": "ORANGE SUMMER POLYGEL NAILS ❤️‍🔥✨ HOW TO MARBLE OMBRE POLYGEL | SXC Cosmetics 60 Gel Liners",
    "views": 5800,
    "duration": 1103,
    "published": "3 years ago"
  },
  {
    "id": "8w1FfanKbtE",
    "title": "CANCER ZODIAC NAILS 🫧🐚🤍🦢✨🫧 POLYGEL NAILS | White Aura Nails, 3D Water drops + Chrome Nail Art",
    "views": 934,
    "duration": 1320,
    "published": "3 years ago"
  },
  {
    "id": "PYj2Uhsa8lA",
    "title": "PINK FRENCH AURA NAILS 🍦💗 3D Art with Polygel",
    "views": 1300,
    "duration": 1081,
    "published": "3 years ago"
  },
  {
    "id": "ZQKAApYMwV4",
    "title": "GEMINI NAILS⚡️🖤📀🐉⚡️ GREEN ABSTRACT CHROME NAILS WITH POLYGEL",
    "views": 1000,
    "duration": 1260,
    "published": "3 years ago"
  },
  {
    "id": "2_s5nOcVLf0",
    "title": "TAURUS NAILS🧸💗⭐️✨ GLASS OMBRE WITH POLYGEL | Polygel Nails Tutorial",
    "views": 823,
    "duration": 1281,
    "published": "3 years ago"
  },
  {
    "id": "p2C8K7p61TY",
    "title": "TRYING TOBEGLAM POLYGEL KIT! Scattered Bling + Glitter Ombre with Polygel✨Nail Tutorial",
    "views": 1100,
    "duration": 1215,
    "published": "3 years ago"
  },
  {
    "id": "z2-smZRFcvo",
    "title": "PURPLE GLOW IN THE DARK POLYGEL💜💗✨ DANGERS OF USING GEL?? Testing Melodysusie Nail Drill",
    "views": 1900,
    "duration": 1148,
    "published": "3 years ago"
  },
  {
    "id": "REWEBxn5NBo",
    "title": "BLUE SPRING POLYGEL NAILS ✨🌸🩵 Watch Me Work",
    "views": 8100,
    "duration": 1692,
    "published": "3 years ago"
  },
  {
    "id": "KSvp7AknHko",
    "title": "HELLO KITTY NAILS ✨💗🐈🤍🎀💖 Beginner Polygel Nail Tutorial | Testing an Amazon Nail Lamp",
    "views": 1600,
    "duration": 1342,
    "published": "3 years ago"
  },
  {
    "id": "lUv9McW5y-E",
    "title": "LONG ORANGE STILETTO NAILS✨🧡🍊POLYGEL NAILS | Testing an Amazon Nail drill",
    "views": 607,
    "duration": 924,
    "published": "3 years ago"
  },
  {
    "id": "IOojLMYaErY",
    "title": "GREEN SPRING POLYGEL NAILS ✨🌸💚🧚🏻‍♂️ How to French Ombre and Marble Polygel | Beginner friendly",
    "views": 1000,
    "duration": 1188,
    "published": "3 years ago"
  },
  {
    "id": "y7spi8K8wvc",
    "title": "ARIES NAILS🔥🍒✨ Q&A | Polygel application & shaping 101 + Astrology Chit Chat",
    "views": 1000,
    "duration": 2174,
    "published": "3 years ago"
  },
  {
    "id": "8FeP24FB5RM",
    "title": "PASTEL PINK POLYGEL NAILS 🌸 Spring nails | Testing Modelones Polygel Nail Kit!",
    "views": 10000,
    "duration": 906,
    "published": "3 years ago"
  },
  {
    "id": "-gGfHFbjdz0",
    "title": "HOW TO 3D CROC PRINT WITH POLYGEL💎 Polygel Nail Tutorial",
    "views": 7200,
    "duration": 1200,
    "published": "3 years ago"
  },
  {
    "id": "vf3ntFWdukQ",
    "title": "How to: Aura nails tutorial without airbrush",
    "views": 27000,
    "duration": 1111,
    "published": "3 years ago"
  },
  {
    "id": "mzDOFUlEI6M",
    "title": "ICY WHITE CHRISTMAS POLYGEL NAILS 🤍✨ 3D hearts, cracked ice + snowflake gel art | Nail Reserve LA",
    "views": 594,
    "duration": 1413,
    "published": "3 years ago"
  },
  {
    "id": "vev6P0iT3Ho",
    "title": "HOW TO OMBRÉ WITH POLYGEL | Purple Ombré Nails💜",
    "views": 8100,
    "duration": 1037,
    "published": "4 years ago"
  },
  {
    "id": "y0PYDDDap0Q",
    "title": "EVERYTHING YOU NEED TO DO POLYGEL FOR BEGINNERS | Easy White Polygel Nails Tutorial",
    "views": 55000,
    "duration": 913,
    "published": "4 years ago"
  },
  {
    "id": "fIDKEvCMrcM",
    "title": "Doing my Birthday Nails ✨ White Side French Tip Polygel | using MADAM GLAM GEL POLISH",
    "views": 1000,
    "duration": 954,
    "published": "4 years ago"
  },
  {
    "id": "HO_BYpBdrt4",
    "title": "How to Polygel overlay on short nails",
    "views": 38000,
    "duration": 566,
    "published": "4 years ago"
  },
  {
    "id": "_KfDdyYLqfg",
    "title": "DIY Barbie Pink Polygel Nails BEGINNER FRIENDLY",
    "views": 6200,
    "duration": 474,
    "published": "4 years ago"
  },
  {
    "id": "x4U3H5z4MNs",
    "title": "DIY Milky White Polygel Nails STEP-BY-STEP TUTORIAL",
    "views": 16000,
    "duration": 704,
    "published": "4 years ago"
  },
  {
    "id": "FY9PY8lDgxU",
    "title": "HOW TO PINK V FRENCH NAILS POLYGEL 2 BEAD METHOD",
    "views": 1900,
    "duration": 913,
    "published": "4 years ago"
  }
];

export function formatCompactNumber(num: number): string {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(num);
}

export function formatDuration(seconds: number): string {
  const totalMins = Math.floor(seconds / 60);
  const hours = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  const secs = String(seconds % 60).padStart(2, "0");
  return hours > 0 ? `${hours}:${String(mins).padStart(2, "0")}:${secs}` : `${totalMins}:${secs}`;
}

export function getThumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

export function getWatchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

export function computeChannelMetrics(videos: VideoItem[], subscribers: number) {
  const viewCounts = videos.map((v) => v.views).sort((a, b) => a - b);
  const sumViews = viewCounts.reduce((acc, v) => acc + v, 0);
  const avg = videos.length ? Math.round(sumViews / videos.length) : 0;
  const median = viewCounts.length ? viewCounts[Math.floor(viewCounts.length / 2)] ?? 0 : 0;
  const avgMinutes = videos.length
    ? Math.round(videos.reduce((acc, v) => acc + v.duration, 0) / videos.length / 60)
    : 0;
  const hits100k = videos.filter((v) => v.views >= 100000).length;
  const recent12 = videos.slice(0, 12);
  const recentAvg = recent12.length
    ? Math.round(recent12.reduce((acc, v) => acc + v.views, 0) / recent12.length)
    : 0;
  const viewsPerSub = subscribers ? Number(((avg / subscribers) * 100).toFixed(1)) : 0;
  const totalHoursWatchedApprox = Math.round((sumViews * (avgMinutes * 0.48)) / 60);

  return {
    sumViews,
    avg,
    median,
    avgMinutes,
    hits100k,
    recentAvg,
    viewsPerSub,
    totalHoursWatchedApprox,
  };
}

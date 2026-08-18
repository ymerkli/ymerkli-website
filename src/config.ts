export const SITE = {
  website: "https://ymerkli.com/",
  author: "Yannick Merkli",
  profile: "https://ymerkli.com/",
  desc: "Personal website of Yannick Merkli.",
  title: "Yannick Merkli",
  ogImage: "astropaper-og.jpg",
  lightAndDarkMode: true,
  postPerIndex: 4,
  postPerPage: 4,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showArchives: true,
  showBackButton: true, // show back button in post detail
  editPost: { enabled: false, url: "", text: "Edit page" },
  dynamicOgImage: true,
  dir: "ltr", // "rtl" | "auto"
  lang: "en", // html lang code. Set this empty and default will be "en"
  timezone: "Europe/Zurich", // Default global timezone (IANA format) https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
} as const;

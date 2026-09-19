import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://cc-caffeine.com",
    title: "cc-caffeine's blog",
    description: "cc-caffeine 的 blog, 专门写没用的文字",
    author: "cc-caffeine",
    profile: "https://cc-caffine.com",
    ogImage: "default-og.jpg",
    lang: "zh-cn",
    timezone: "Asia/Singapore",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
      url: "https://github.com/satnaing/astro-paper/edit/main/",
    },
    search: "pagefind",
  },
  socials: [
    { name: "github",   url: "https://github.com/cc-caffeine" },
    { name: "gitlab",   url: "https://gitlab.com/cc-Caffeine" },
    { name: "telegram", url: "https://t.me/casonzzz" },
    { name: "mail",     url: "mailto:summersay1@outlook.com" },
  ],
  // shareLinks: [
  //   { name: "whatsapp", url: "https://wa.me/?text=" },
  //   { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
  //   { name: "x",        url: "https://x.com/intent/post?url=" },
  //   { name: "telegram", url: "https://t.me/share/url?url=" },
  //   { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
  //   { name: "mail",     url: "mailto:?subject=See%20this%20post&body=" },
  // ],
});

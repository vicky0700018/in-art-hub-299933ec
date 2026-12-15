export const meta = (title: string, description: string) => ({
  meta: [
    { title: `${title} | IN ART HUB LLP` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | IN ART HUB LLP` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});

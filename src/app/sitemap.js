
export default function sitemap() {
  const baseUrl = "https://skcreativeevents.com";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}

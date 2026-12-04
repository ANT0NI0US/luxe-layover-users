const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://luxe-layover-users.vercel.app";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/account", "/login"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

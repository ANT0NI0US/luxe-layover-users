import { getCabins } from "./_lib/data-service";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://luxe-layover-users.vercel.app";

export default async function sitemap() {
  const cabins = await getCabins();

  const cabinRoutes = cabins.map((cabin) => ({
    url: `${siteUrl}/cabins/${cabin.id}`,
    lastModified: new Date(),
  }));

  return [
    { url: siteUrl, lastModified: new Date() },
    { url: `${siteUrl}/cabins`, lastModified: new Date() },
    { url: `${siteUrl}/about`, lastModified: new Date() },
    ...cabinRoutes,
  ];
}

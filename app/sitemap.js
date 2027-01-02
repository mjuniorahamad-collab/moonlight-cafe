const routes = ["", "/menu", "/celebrations", "/gallery", "/about", "/contact"];

export default function sitemap() {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://ajay-moonlit.vercel.app").replace(
    /\/$/,
    ""
  );
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${base}${route || "/"}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}

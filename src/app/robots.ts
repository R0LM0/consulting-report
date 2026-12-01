import type { MetadataRoute } from "next";

// Only the login page is meant to be found. Private areas stay out of search
// results (they are also behind authentication).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/login"],
      disallow: ["/actividades", "/perfil", "/reportes", "/api/"],
    },
  };
}

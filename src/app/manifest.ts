import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Köprü",
    short_name: "Köprü",
    description: "Turk tilini o'zbek tilida o'rganing: B2 darslari, takror tizimi va mashqlar.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7efe1",
    theme_color: "#1f4e9a",
    lang: "uz",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

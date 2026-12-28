import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sumaira Ghazal - Full Stack Developer",
    short_name: "Sumaira",
    description: "Portfolio of Sumaira Ghazal, Full Stack Developer (MERN & Django).",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0067b8",
    icons: [
      {
        src: "https://github.com/sumaira0320.png",
        sizes: "460x460",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}

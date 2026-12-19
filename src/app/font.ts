import { Jost, Space_Grotesk,Playfair_Display, Montserrat,Archivo_Narrow  } from "next/font/google";

export const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});
export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "700", "800", "900"],
  display: "swap",
});
export const archivoa = Archivo_Narrow({
  subsets: ["latin"],
  weight: [ "400", "500", "700"],
  display: "swap",
});

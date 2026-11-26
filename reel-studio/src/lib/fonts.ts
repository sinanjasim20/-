import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

for (const weight of ["500", "600", "700"]) {
  loadFont({
    family: "Poppins",
    url: staticFile(`fonts/poppins-latin-${weight}-normal.woff2`),
    weight,
  });
}

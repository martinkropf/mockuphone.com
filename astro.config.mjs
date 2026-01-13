import { defineConfig } from "astro/config";

import image from "@astrojs/image";
import react from "@astrojs/react";

export default defineConfig({
  integrations: [image(), react()],
  trailingSlash: "ignore",
});

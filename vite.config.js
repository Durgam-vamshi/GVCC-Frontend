
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss({
      config: {
        theme: {
          extend: {
            colors: {
              primary: "#360185",
              secondary: "#8F0177",
              accent: "#DE1A58",
              highlight: "#F4B342",
            },
          },
        },
      },
    }),
  ],
});
